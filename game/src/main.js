// Double Take — game engine: level flow, marking differences, combo scoring,
// hints, keyboard reticle, win stars, and screenshot staging (?shot=1..4).
import { DAY_LEVELS } from './scenes-day.js';
import { NIGHT_LEVELS } from './scenes-night.js';
import { sfx } from './audio.js';

const LEVELS = [DAY_LEVELS[0], NIGHT_LEVELS[0], DAY_LEVELS[1], NIGHT_LEVELS[1]];
const W = 600, H = 500;
const $ = (id) => document.getElementById(id);
const cvL = $('cvL'), cvR = $('cvR');
const ctxL = cvL.getContext('2d'), ctxR = cvR.getContext('2d');
const params = new URLSearchParams(location.search);
const SHOT = params.get('shot') ? Math.min(4, Math.max(1, +params.get('shot'))) : 0;

const state = {
  level: 0, found: new Set(), foundAt: new Map(), wrong: [],
  score: 0, combo: 0, misses: 0, hints: 3, hintId: null, hintUntil: 0,
  seconds: 0, started: false, finished: false, completed: new Set(),
  reticle: { side: 'R', x: 300, y: 250, show: false },
  particles: [], lastFindAt: 0,
};
let sceneL = null, sceneR = null;

function renderScene(level, alt) {
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  level.draw(cv.getContext('2d'), alt);
  return cv;
}
function loadLevel(i, keepScore = false) {
  state.level = i;
  const lv = LEVELS[i];
  state.found = new Set(); state.foundAt = new Map(); state.wrong = [];
  state.combo = 0; state.misses = 0; state.hints = 3; state.hintId = null;
  state.seconds = 0; state.started = false; state.finished = false;
  state.particles = []; state.lastFindAt = 0;
  if (!keepScore) state.score = 0;
  sceneL = renderScene(lv, new Set());
  sceneR = renderScene(lv, new Set(lv.diffs.map((d) => d.id)));
  $('place').textContent = lv.place;
  $('levelname').textContent = lv.name;
  document.querySelectorAll('#tabs button').forEach((b, j) =>
    b.classList.toggle('on', j === i));
  setMsg(`<b>${lv.name}</b> — ${lv.diffs.length} changes are hiding. Click one in either picture!`);
  $('overlay').classList.remove('show');
  syncHud();
}
function setMsg(html) { $('msg').innerHTML = html; }
function fmtTime(s) { return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; }
function syncHud() {
  const lv = LEVELS[state.level];
  $('remain').textContent = lv.diffs.length - state.found.size;
  $('found').textContent = `${state.found.size} / ${lv.diffs.length}`;
  $('time').textContent = fmtTime(state.seconds);
  $('score').textContent = state.score.toLocaleString('en-US');
  $('hearts').textContent = '♥'.repeat(Math.max(0, 3 - state.misses)) + '♡'.repeat(Math.min(3, state.misses));
  $('hearts').style.color = state.misses >= 3 ? '#ff9d9d' : '#f28bb4';
  $('hintsLeft').textContent = `(${state.hints})`;
  $('hintBtn').disabled = state.hints <= 0 || state.finished;
  $('pips').innerHTML = lv.diffs.map((d) =>
    `<div class="pip ${state.found.has(d.id) ? 'found' : ''}">✓</div>`).join('');
  document.querySelectorAll('#tabs button').forEach((b, j) => {
    b.textContent = `${j + 1}. ${['Harbour', 'Garden', 'Alpine', 'Library'][j]}${state.completed.has(j) ? ' ★' : ''}`;
  });
}

/* ---------- marking differences ---------- */
function attempt(x, y, side) {
  if (state.finished) return;
  state.started = true;
  const lv = LEVELS[state.level];
  let best = null, bestDist = 1e9;
  for (const d of lv.diffs) {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best && state.found.has(best.id)) {
    setMsg(`Already ringed: <b>${best.label}</b>. ${lv.diffs.length - state.found.size} still hiding!`);
    return;
  }
  if (best) {
    const now = performance.now();
    state.combo = now - state.lastFindAt < 9000 && state.lastFindAt ? state.combo + 1 : 0;
    state.lastFindAt = now;
    const gained = 150 + state.combo * 50;
    state.score += gained;
    state.found.add(best.id);
    state.foundAt.set(best.id, now);
    if (state.hintId === best.id) state.hintId = null;
    burst(best.x, best.y);
    sfx.found(state.combo);
    const left = lv.diffs.length - state.found.size;
    setMsg(`<span class="good">✓ ${best.label}!</span> +${gained}${state.combo ? ` (combo ×${state.combo + 1})` : ''} — ${left ? `<b>${left} still hiding</b>` : 'that was the last one!'}`);
    syncHud();
    if (left === 0) winLevel();
  } else {
    state.misses++;
    state.combo = 0;
    state.score = Math.max(0, state.score - 50);
    state.wrong.push({ x, y, side, at: performance.now() });
    const board = side === 'L' ? $('boardL') : $('boardR');
    board.classList.remove('shake'); void board.offsetWidth; board.classList.add('shake');
    sfx.wrong();
    setMsg(state.misses >= 3
      ? `<span class="bad">✗ Not there.</span> Out of hearts — no more penalties, keep looking (or take a hint!).`
      : `<span class="bad">✗ Nothing changed there.</span> −50 · ${3 - state.misses} ${3 - state.misses === 1 ? 'heart' : 'hearts'} left.`);
    syncHud();
  }
}
function useHint() {
  if (state.finished || state.hints <= 0) return;
  const lv = LEVELS[state.level];
  const hiding = lv.diffs.filter((d) => !state.found.has(d.id));
  if (!hiding.length) return;
  const pick = hiding[Math.floor(Math.random() * hiding.length)];
  state.hints--;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 4200;
  state.score = Math.max(0, state.score - 75);
  state.started = true;
  sfx.hint();
  setMsg(`<span class="hintmsg">💡 Look inside the pulsing ring…</span> −75`);
  syncHud();
}
function winLevel() {
  state.finished = true;
  state.completed.add(state.level);
  const timeBonus = Math.max(0, 600 - Math.floor(state.seconds) * 4);
  state.score += timeBonus;
  const stars = state.misses === 0 && state.hints === 3 ? 3
    : state.misses <= 2 && state.hints >= 1 ? 2 : 1;
  sfx.win();
  for (let i = 0; i < 90; i++) burst(60 + Math.random() * 480, 60 + Math.random() * 200, true);
  syncHud();
  const all = state.completed.size === LEVELS.length;
  $('ovTitle').textContent = all ? '🏆 Sharpest eyes in town!' : '🎉 Scene complete!';
  $('ovStars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('ovText').innerHTML =
    `All ${LEVELS[state.level].diffs.length} differences found in <b>${fmtTime(state.seconds)}</b> ` +
    `with ${state.misses} ${state.misses === 1 ? 'miss' : 'misses'}. Time bonus +${timeBonus}. ` +
    `Score <b>${state.score.toLocaleString('en-US')}</b>.` +
    (all ? '<br>You cleared every scene — replay any of them to beat your score!' : '');
  $('ovNext').textContent = all ? 'Back to scene 1 →' : 'Next scene →';
  setTimeout(() => $('overlay').classList.add('show'), SHOT ? 0 : 950);
}
function burst(x, y, big = false) {
  const cols = ['#ffd166', '#f28bb4', '#8fe3a8', '#7fd4ff', '#fff7e8'];
  const n = big ? 7 : 22;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 0.6 + Math.random() * (big ? 1.6 : 2.4);
    state.particles.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.1,
      life: 1, col: cols[i % cols.length], r: 2 + Math.random() * 3.4,
    });
  }
}

/* ---------- drawing markers over the painted scenes ---------- */
function drawBoard(ctx, scene, side, now) {
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(scene, 0, 0);
  const lv = LEVELS[state.level];
  for (const d of lv.diffs) {
    if (!state.found.has(d.id)) continue;
    const age = SHOT ? 9999 : now - (state.foundAt.get(d.id) || 0);
    const pop = age < 380 ? 1 + Math.sin(age / 380 * Math.PI) * 0.35 : 1;
    const r = Math.max(24, d.r * 0.82) * pop;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20,14,44,.75)'; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4; ctx.stroke();
    // star badge
    const bx = d.x + r * 0.72, by = d.y - r * 0.72;
    ctx.beginPath(); ctx.arc(bx, by, 12, 0, Math.PI * 2);
    ctx.fillStyle = '#f5a623'; ctx.fill();
    ctx.strokeStyle = '#fff7e8'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#fff7e8'; ctx.font = '900 13px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('✓', bx, by + 1);
  }
  if (state.hintId && (SHOT || now < state.hintUntil)) {
    const d = lv.diffs.find((v) => v.id === state.hintId);
    if (d) {
      const phase = SHOT ? 0.45 : (now % 1100) / 1100;
      for (const [rr2, alpha] of [[d.r + 14 + phase * 22, 0.95 - phase * 0.6], [d.r + 6, 0.9]]) {
        ctx.beginPath(); ctx.arc(d.x, d.y, rr2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,209,102,${alpha})`; ctx.lineWidth = 4.5;
        ctx.setLineDash([10, 8]); ctx.stroke(); ctx.setLineDash([]);
      }
    }
  }
  state.wrong = state.wrong.filter((w) => now - w.at < 900);
  for (const w of state.wrong) {
    if (w.side !== side) continue;
    const a = 1 - (now - w.at) / 900;
    ctx.strokeStyle = `rgba(255,90,90,${a})`; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w.x - 13, w.y - 13); ctx.lineTo(w.x + 13, w.y + 13);
    ctx.moveTo(w.x + 13, w.y - 13); ctx.lineTo(w.x - 13, w.y + 13);
    ctx.stroke();
  }
  if (state.reticle.show && state.reticle.side === side && !state.finished) {
    const { x, y } = state.reticle;
    ctx.strokeStyle = 'rgba(20,14,44,.8)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#7fd4ff'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 30, y); ctx.lineTo(x - 12, y); ctx.moveTo(x + 12, y); ctx.lineTo(x + 30, y);
    ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 12); ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 30);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fillStyle = '#7fd4ff'; ctx.fill();
  }
  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.col; ctx.fill();
  }
  ctx.globalAlpha = 1;
}
let lastTick = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastTick) / 1000);
  lastTick = now;
  if (state.started && !state.finished && !SHOT) {
    state.seconds += dt;
    $('time').textContent = fmtTime(state.seconds);
  }
  for (const p of state.particles) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.045; p.life -= dt * 0.85;
  }
  state.particles = state.particles.filter((p) => p.life > 0 && p.y < H + 12);
  drawBoard(ctxL, sceneL, 'L', now);
  drawBoard(ctxR, sceneR, 'R', now);
  requestAnimationFrame(frame);
}

/* ---------- input ---------- */
function canvasPos(cv, ev) {
  const r = cv.getBoundingClientRect();
  return {
    x: (ev.clientX - r.left) / r.width * W,
    y: (ev.clientY - r.top) / r.height * H,
  };
}
for (const [cv, side] of [[cvL, 'L'], [cvR, 'R']]) {
  cv.addEventListener('pointerdown', (ev) => {
    const p = canvasPos(cv, ev);
    state.reticle = { side, x: p.x, y: p.y, show: false };
    attempt(p.x, p.y, side);
  });
}
const tabs = $('tabs');
LEVELS.forEach((lv, i) => {
  const b = document.createElement('button');
  b.setAttribute('role', 'tab');
  b.title = lv.name;
  b.addEventListener('click', () => { sfx.click(); loadLevel(i, true); });
  tabs.appendChild(b);
});
$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => { sfx.click(); loadLevel(state.level, true); });
$('muteBtn').addEventListener('click', () => {
  $('muteBtn').textContent = sfx.toggleMute() ? '🔇' : '🔊';
});
$('helpBtn').addEventListener('click', () => $('help').classList.add('show'));
$('helpClose').addEventListener('click', () => $('help').classList.remove('show'));
$('ovReplay').addEventListener('click', () => loadLevel(state.level, true));
$('ovNext').addEventListener('click', () => loadLevel((state.level + 1) % LEVELS.length, true));

document.addEventListener('keydown', (ev) => {
  const k = ev.key;
  const step = ev.shiftKey ? 6 : 18;
  const r = state.reticle;
  if (k.startsWith('Arrow')) {
    r.show = true;
    if (k === 'ArrowLeft') r.x = Math.max(8, r.x - step);
    if (k === 'ArrowRight') r.x = Math.min(W - 8, r.x + step);
    if (k === 'ArrowUp') r.y = Math.max(8, r.y - step);
    if (k === 'ArrowDown') r.y = Math.min(H - 8, r.y + step);
    ev.preventDefault();
  } else if (k === 'Tab') {
    r.side = r.side === 'L' ? 'R' : 'L'; r.show = true;
    $('boardL').classList.toggle('focused', r.side === 'L');
    $('boardR').classList.toggle('focused', r.side === 'R');
    ev.preventDefault();
  } else if (k === 'Enter' || k === ' ') {
    if (r.show) { attempt(r.x, r.y, r.side); ev.preventDefault(); }
  } else if (k === 'h' || k === 'H') useHint();
  else if (k === 'm' || k === 'M') $('muteBtn').click();
  else if (k === '?') $('help').classList.toggle('show');
  else if (k >= '1' && k <= '4') loadLevel(+k - 1, true);
  else if (k === 'Escape') { $('help').classList.remove('show'); }
});

/* ---------- screenshot staging: mid-game, markers on, several hiding ---------- */
function stageShot(n) {
  const plan = [
    { level: 0, found: ['lighthouse', 'sail', 'awning'], score: 500, seconds: 74, msg: '<span class="good">✓ The fruit stall awning turned blue!</span> +200 (combo ×2) — <b>5 still hiding</b>' },
    { level: 1, found: ['moon', 'lantern', 'flowers', 'koi'], score: 800, seconds: 96, msg: '<span class="good">✓ A golden koi joined the pond!</span> +250 (combo ×3) — <b>4 still hiding</b>' },
    { level: 2, found: ['clock', 'train', 'snowman'], score: 650, seconds: 61, hint: 'cablecar', msg: '<span class="hintmsg">💡 Look inside the pulsing ring…</span> −75 — <b>5 still hiding</b>' },
    { level: 3, found: ['painting', 'fire', 'globe', 'cat'], score: 950, seconds: 118, msg: '<span class="good">✓ The library cat changed its coat!</span> +200 (combo ×2) — <b>4 still hiding</b>' },
  ][n - 1];
  loadLevel(plan.level);
  state.found = new Set(plan.found);
  state.score = plan.score;
  state.seconds = plan.seconds;
  state.started = true;
  if (plan.hint) { state.hintId = plan.hint; state.hints = 2; }
  setMsg(plan.msg);
  syncHud();
}
if (SHOT) stageShot(SHOT);
else loadLevel(Math.min(3, Math.max(0, (+params.get('level') || 1) - 1)));
requestAnimationFrame(frame);
// exposed for automated play-tests
window.__doubleTake = { state, LEVELS, attempt, loadLevel, useHint };
