// Night-time scenes: a moonlit garden with a koi pond and a cosy library.
// Same contract as the day scenes — `alt` holds the changed difference ids.
import { grad, rr, circ, ell, poly, line, shadow, glow, star, lampPost, cat, text } from './paint.js';

function starfield(c, n, seed, ymax = 300) {
  let s = seed;
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < n; i++) {
    const x = rnd() * 600, y = rnd() * ymax, r = 0.8 + rnd() * 1.9;
    circ(c, x, y, r, `rgba(255,246,214,${0.45 + rnd() * 0.55})`);
  }
}
function roundTree(c, x, y, s, cols = ['#1d4d3a', '#27654c', '#2f7d5b']) {
  c.fillStyle = '#4a3428';
  poly(c, [[x - 7 * s, y], [x + 7 * s, y], [x + 3 * s, y - 62 * s], [x - 3 * s, y - 62 * s]], '#4a3428');
  line(c, x, y - 44 * s, x - 30 * s, y - 76 * s, '#4a3428', 6 * s);
  line(c, x, y - 50 * s, x + 32 * s, y - 82 * s, '#4a3428', 6 * s);
  circ(c, x, y - 104 * s, 46 * s, cols[0]);
  circ(c, x - 38 * s, y - 82 * s, 32 * s, cols[1]);
  circ(c, x + 40 * s, y - 84 * s, 34 * s, cols[1]);
  circ(c, x - 14 * s, y - 122 * s, 30 * s, cols[2]);
  circ(c, x + 22 * s, y - 118 * s, 27 * s, cols[2]);
}

/* ---------------- Level 2 · Moon Garden & Koi Pond ---------------- */
function drawGarden(c, alt) {
  c.fillStyle = grad(c, 0, 0, 0, 500, [[0, '#1b2450'], [0.55, '#2c3a6e'], [1, '#1e4d3f']]);
  c.fillRect(0, 0, 600, 500);
  starfield(c, 110, 424242, 270);
  if (alt.has('star')) { glow(c, 292, 84, 34, 'rgba(255,240,180,.65)'); star(c, 292, 84, 17, '#ffe89a'); }
  // moon (difference: full moon becomes a crescent)
  glow(c, 502, 78, 72, 'rgba(255,240,190,.55)');
  circ(c, 502, 78, 33, '#fdf3c9');
  circ(c, 490, 68, 6, 'rgba(220,200,150,.55)'); circ(c, 514, 90, 8, 'rgba(220,200,150,.45)');
  circ(c, 518, 62, 4.5, 'rgba(220,200,150,.5)');
  if (alt.has('moon')) circ(c, 520, 66, 29, '#232c5c');
  // far hills + garden ground
  ell(c, 90, 330, 240, 80, '#24486b'); ell(c, 520, 336, 250, 84, '#20425f');
  c.fillStyle = grad(c, 0, 330, 0, 500, [[0, '#2c6e52'], [1, '#1e4d3a']]);
  c.fillRect(0, 338, 600, 162);
  ell(c, 300, 352, 330, 30, '#35795c');
  // trees; the owl's branch tree on the left
  roundTree(c, 96, 368, 1.12);
  roundTree(c, 540, 356, 0.95, ['#1a4436', '#225a44', '#2a6e52']);
  roundTree(c, 452, 344, 0.62, ['#1d4d3a', '#27654c', '#2f7d5b']);
  // owl (difference: it has flown off)
  if (!alt.has('owl')) {
    const ox = 128, oy = 238;
    ell(c, ox, oy, 17, 21, '#8a6a4a');
    ell(c, ox, oy + 6, 11, 14, '#e8d5b5');
    circ(c, ox, oy - 16, 14, '#97754f');
    poly(c, [[ox - 13, oy - 24], [ox - 15, oy - 36], [ox - 4, oy - 28]], '#8a6a4a');
    poly(c, [[ox + 13, oy - 24], [ox + 15, oy - 36], [ox + 4, oy - 28]], '#8a6a4a');
    circ(c, ox - 6, oy - 17, 6.5, '#fff7e8'); circ(c, ox + 6, oy - 17, 6.5, '#fff7e8');
    circ(c, ox - 6, oy - 17, 3, '#223'); circ(c, ox + 6, oy - 17, 3, '#223');
    poly(c, [[ox - 3, oy - 11], [ox + 3, oy - 11], [ox, oy - 6]], '#ffb703');
    ell(c, ox - 16, oy + 2, 6, 14, '#7a5a3c', 0.3); ell(c, ox + 16, oy + 2, 6, 14, '#7a5a3c', -0.3);
  }
  // stone lanterns (difference: left lantern burns blue)
  stoneLantern(c, 74, 428, alt.has('lantern') ? '#7fd4ff' : '#ffb45e');
  stoneLantern(c, 528, 424, '#ffb45e');
  // bench with cushion (difference: cushion gone)
  shadow(c, 392, 402, 72, 9);
  c.fillStyle = '#6b4632';
  for (let i = 0; i < 3; i++) c.fillRect(330, 348 + i * 13, 124, 8);
  c.fillRect(330, 388, 124, 9);
  c.fillRect(338, 348, 8, 54); c.fillRect(438, 348, 8, 54);
  if (!alt.has('cushion')) { rr(c, 352, 376, 80, 14, 7); c.fillStyle = '#e0527a'; c.fill(); }
  // stepping-stone path
  for (const [px, py, pr] of [[238, 398, 26], [272, 428, 30], [252, 462, 34], [300, 486, 38]])
    ell(c, px, py, pr, pr * 0.36, '#9fb4a8');
  // koi pond (difference: a golden koi appears)
  ell(c, 392, 458, 158, 40, '#173f5e');
  ell(c, 392, 452, 150, 36, grad(c, 0, 416, 0, 492, [[0, '#2a7fa8'], [1, '#1b5e84']]));
  ell(c, 330, 440, 52, 8, 'rgba(255,240,190,.35)');
  koi(c, 330, 458, 1, '#ff8c42', 0.2);
  koi(c, 452, 446, 0.85, '#ffffff', Math.PI - 0.25);
  koi(c, 408, 472, 0.75, '#f28bb4', 0.5);
  if (alt.has('koi')) koi(c, 382, 440, 1.05, '#ffd166', -0.15);
  for (const [lx, ly] of [[292, 446], [492, 466], [430, 434]]) {   // lily pads
    ell(c, lx, ly, 17, 7, '#2e9e6b');
    circ(c, lx + 6, ly - 5, 5, '#f8bbd0'); circ(c, lx + 6, ly - 5, 2.2, '#ffd166');
  }
  // flower bed (difference: blooms turn gold)
  flowerBed(c, 150, 456, alt.has('flowers') ? '#ffd166' : '#f28bb4');
  flowerBed(c, 96, 478, '#b388eb');
  // mushrooms (difference: spots gone)
  mushroom(c, 196, 416, 1, !alt.has('mushroom'));
  mushroom(c, 222, 428, 0.7, !alt.has('mushroom'));
  // fireflies
  let s = 13579;
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 26; i++) {
    const x = 30 + rnd() * 540, y = 250 + rnd() * 190;
    glow(c, x, y, 9, 'rgba(255,240,160,.5)');
    circ(c, x, y, 1.9, '#fff3b0');
  }
  lampPost(c, 300, 392, 0.8, true);
}
function stoneLantern(c, x, y, flame) {
  shadow(c, x, y + 34, 26, 7);
  c.fillStyle = '#8d99ae'; c.fillRect(x - 5, y - 6, 10, 40);
  rr(c, x - 17, y + 30, 34, 9, 3); c.fill();
  glow(c, x, y - 24, 40, flame === '#7fd4ff' ? 'rgba(140,210,255,.55)' : 'rgba(255,190,110,.55)');
  rr(c, x - 15, y - 40, 30, 32, 5); c.fillStyle = '#a8b6c9'; c.fill();
  rr(c, x - 9, y - 34, 18, 20, 4); c.fillStyle = flame; c.fill();
  poly(c, [[x - 22, y - 40], [x + 22, y - 40], [x, y - 60]], '#75839c');
  circ(c, x, y - 63, 5, '#a8b6c9');
}
function koi(c, x, y, s, col, rot) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  ell(c, 0, 0, 21, 8, col);
  poly(c, [[-19, 0], [-32, -9], [-30, 0], [-32, 9]], col);
  circ(c, 8, -2, 4.5, 'rgba(255,255,255,.55)');
  circ(c, 15, 1, 1.8, '#223');
  c.restore();
}
function flowerBed(c, x, y, col) {
  ell(c, x, y + 16, 58, 15, '#1a4436');
  let s = x * 7 + 11;
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 17; i++) {
    const fx = x - 48 + rnd() * 96, fy = y - 8 + rnd() * 22;
    line(c, fx, fy + 12, fx, fy + 3, '#2e7d5b', 2);
    for (let p = 0; p < 5; p++) {
      const a = p / 5 * Math.PI * 2;
      circ(c, fx + Math.cos(a) * 4.4, fy + Math.sin(a) * 4.4, 3.6, col);
    }
    circ(c, fx, fy, 2.6, '#fff3b0');
  }
}
function mushroom(c, x, y, s, spots) {
  shadow(c, x, y + 2, 18 * s, 5 * s);
  c.fillStyle = '#fdf3e3';
  poly(c, [[x - 6 * s, y], [x + 6 * s, y], [x + 4 * s, y - 20 * s], [x - 4 * s, y - 20 * s]], '#fdf3e3');
  c.beginPath(); c.arc(x, y - 18 * s, 19 * s, Math.PI, 0); c.closePath();
  c.fillStyle = '#e05252'; c.fill();
  if (spots) {
    circ(c, x - 9 * s, y - 28 * s, 3.6 * s, '#fff7e8');
    circ(c, x + 4 * s, y - 34 * s, 4.4 * s, '#fff7e8');
    circ(c, x + 12 * s, y - 24 * s, 3 * s, '#fff7e8');
  }
}

/* ---------------- Level 4 · The Cosy Library ---------------- */
function drawLibrary(c, alt) {
  c.fillStyle = grad(c, 0, 0, 0, 500, [[0, '#4a3560'], [0.7, '#5d4370'], [1, '#3d2c50']]);
  c.fillRect(0, 0, 600, 500);
  // wallpaper diamonds
  c.fillStyle = 'rgba(255,220,170,.07)';
  for (let x = 24; x < 600; x += 48) for (let y = 24; y < 380; y += 48) {
    poly(c, [[x, y - 9], [x + 9, y], [x, y + 9], [x - 9, y]], 'rgba(255,220,170,.07)');
  }
  // floor + rug
  c.fillStyle = grad(c, 0, 392, 0, 500, [[0, '#8a5a38'], [1, '#6e452a']]);
  c.fillRect(0, 392, 600, 108);
  c.strokeStyle = 'rgba(60,36,18,.4)'; c.lineWidth = 2;
  for (let x = 0; x < 600; x += 62) { c.beginPath(); c.moveTo(x, 392); c.lineTo(x - 22, 500); c.stroke(); }
  ell(c, 306, 456, 196, 42, '#93355a');
  ell(c, 306, 456, 172, 35, '#b5446e');
  ell(c, 306, 456, 120, 24, '#93355a');
  // arched window with rain and moon
  rr(c, 36, 44, 128, 218, 58); c.fillStyle = '#5b4636'; c.fill();
  rr(c, 46, 54, 108, 198, 50);
  c.fillStyle = grad(c, 0, 54, 0, 252, [[0, '#1b2450'], [1, '#2c4a7c']]); c.fill();
  c.save(); rr(c, 46, 54, 108, 198, 50); c.clip();
  starfield(c, 40, 777, 240);
  glow(c, 122, 96, 40, 'rgba(255,240,190,.6)'); circ(c, 122, 96, 19, '#fdf3c9');
  poly(c, [[40, 252], [84, 196], [128, 228], [160, 202], [160, 252]], '#16264a');
  let s = 24680;
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  c.strokeStyle = 'rgba(190,220,255,.5)'; c.lineWidth = 1.6; c.lineCap = 'round';
  for (let i = 0; i < 42; i++) {
    const x = 48 + rnd() * 104, y = 58 + rnd() * 190;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4, y + 13); c.stroke();
  }
  c.restore();
  line(c, 100, 56, 100, 250, '#5b4636', 6); line(c, 48, 152, 152, 152, '#5b4636', 6);
  // curtains
  for (const cx of [40, 142]) {
    c.fillStyle = '#b5446e';
    c.beginPath(); c.moveTo(cx, 40); c.quadraticCurveTo(cx + (cx < 100 ? 34 : -34), 150, cx + (cx < 100 ? 14 : -14), 268);
    c.lineTo(cx + (cx < 100 ? -8 : 8), 268); c.closePath(); c.fill();
  }
  line(c, 30, 38, 172, 38, '#c9a227', 5);
  circ(c, 30, 38, 6, '#ffd166'); circ(c, 172, 38, 6, '#ffd166');
  // painting (difference: the ship becomes mountains)
  rr(c, 238, 40, 132, 92, 6); c.fillStyle = '#c9a227'; c.fill();
  rr(c, 246, 48, 116, 76, 3);
  c.fillStyle = grad(c, 0, 48, 0, 124, [[0, '#a8d8f0'], [1, '#fdeecb']]); c.fill();
  circ(c, 338, 68, 11, '#ffd65c');
  if (alt.has('painting')) {
    poly(c, [[246, 124], [286, 74], [322, 124]], '#7aa6cc');
    poly(c, [[300, 124], [334, 86], [362, 124]], '#5d8ab5');
    poly(c, [[276, 88], [286, 74], [297, 89], [286, 82]], '#ffffff');
  } else {
    c.fillStyle = '#2a7fa8'; c.fillRect(246, 100, 116, 24);
    poly(c, [[282, 102], [330, 102], [320, 114], [290, 114]], '#8a5a38');
    line(c, 306, 102, 306, 66, '#5b4636', 3);
    poly(c, [[309, 68], [309, 98], [330, 98]], '#fff7e8');
    poly(c, [[303, 72], [303, 98], [286, 98]], '#ffe3ec');
  }
  // wall clock (difference: the time)
  circ(c, 508, 84, 30, '#fdf3e3');
  c.beginPath(); c.arc(508, 84, 30, 0, Math.PI * 2); c.strokeStyle = '#7a4a2b'; c.lineWidth = 6; c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    circ(c, 508 + Math.sin(a) * 23, 84 - Math.cos(a) * 23, 1.8, '#7a4a2b');
  }
  const [hh, mm] = alt.has('clock') ? [11, 20] : [7, 35];
  line(c, 508, 84, 508 + Math.sin((hh % 12) / 12 * Math.PI * 2) * 15, 84 - Math.cos((hh % 12) / 12 * Math.PI * 2) * 15, '#33415e', 4.5);
  line(c, 508, 84, 508 + Math.sin(mm / 60 * Math.PI * 2) * 21, 84 - Math.cos(mm / 60 * Math.PI * 2) * 21, '#e05252', 3);
  circ(c, 508, 84, 3.4, '#33415e');
  // bookshelf (difference: one bright book missing)
  bookshelf(c, 196, 150, 216, 242, alt.has('book'));
  // fireplace (difference: the fire is out)
  shadow(c, 508, 398, 76, 10);
  c.fillStyle = '#9a5a4a'; c.fillRect(440, 196, 136, 200);
  c.strokeStyle = 'rgba(90,40,30,.45)'; c.lineWidth = 2;
  for (let y = 216; y < 396; y += 22) { c.beginPath(); c.moveTo(440, y); c.lineTo(576, y); c.stroke(); }
  for (let y = 196, r = 0; y < 396; y += 22, r++)
    for (let x = 440 + (r % 2) * 22; x < 576; x += 44) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 22); c.stroke(); }
  c.fillStyle = '#7a4a2b'; c.fillRect(430, 184, 156, 16);
  rr(c, 466, 262, 84, 134, 38); c.fillStyle = '#2b1c20'; c.fill();
  if (!alt.has('fire')) {
    glow(c, 508, 344, 66, 'rgba(255,150,70,.55)');
    flame(c, 508, 388, 1.15, '#ff7b3c'); flame(c, 490, 390, 0.8, '#ffa53c');
    flame(c, 526, 390, 0.85, '#ffa53c'); flame(c, 508, 390, 0.62, '#ffd166');
  }
  line(c, 478, 392, 538, 384, '#5b3423', 9); line(c, 482, 384, 534, 394, '#6e452a', 8);
  // mantel treasures: candles + tiny plant
  for (const cx of [456, 560]) {
    c.fillStyle = '#fdf3e3'; c.fillRect(cx - 4, 160, 8, 24);
    glow(c, cx, 152, 16, 'rgba(255,210,130,.65)');
    ell(c, cx, 152, 3.4, 6, '#ffd166');
  }
  poly(c, [[498, 184], [518, 184], [514, 166], [502, 166]], '#c65b4e');
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.42;
    ell(c, 508 + Math.cos(a) * 13, 162 + Math.sin(a) * 11, 8, 3.6, '#2e9e6b', a);
  }
  // globe (difference: oceans turn violet)
  shadow(c, 104, 452, 40, 8);
  line(c, 104, 448, 104, 414, '#7a4a2b', 7);
  ell(c, 104, 452, 30, 7, '#5b3423');
  circ(c, 104, 378, 37, alt.has('globe') ? '#8b6fd8' : '#4fa8c9');
  c.save(); c.beginPath(); c.arc(104, 378, 37, 0, Math.PI * 2); c.clip();
  ell(c, 88, 362, 17, 11, '#7bc96f', -0.4); ell(c, 120, 392, 15, 10, '#8fd07f', 0.4);
  ell(c, 96, 398, 11, 7, '#6ab85e'); ell(c, 128, 360, 9, 6, '#7bc96f');
  c.restore();
  c.beginPath(); c.arc(104, 378, 42, Math.PI * 0.62, Math.PI * 1.72);
  c.strokeStyle = '#c9a227'; c.lineWidth = 3.5; c.stroke();
  // armchair + floor lamp (difference: shade colour)
  armchair(c, 268, 352);
  line(c, 196, 452, 196, 330, '#33415e', 4.5);
  ell(c, 196, 456, 20, 6, '#33415e');
  glow(c, 196, 312, 46, 'rgba(255,220,150,.55)');
  poly(c, [[172, 330], [220, 330], [208, 292], [184, 292]], alt.has('lamp') ? '#3e9e8f' : '#ffb45e');
  // side table with teapot (difference: teapot colour)
  ell(c, 448, 440, 34, 9, '#7a4a2b'); c.fillStyle = '#5b3423'; c.fillRect(444, 440, 8, 34);
  ell(c, 448, 476, 22, 6, '#5b3423');
  teapot(c, 448, 432, alt.has('teapot') ? '#5b8def' : '#e0527a');
  // library cat on the rug (difference: coat colour)
  cat(c, 356, 466, 1.05, alt.has('cat') ? '#f2e3c9' : '#7a7aa8', 'rgba(255,255,255,.14)');
  // stack of books by the chair
  const stackCols = ['#3e7cb1', '#e05252', '#3e9e8f'];
  stackCols.forEach((col, i) => {
    rr(c, 160 - i * 3, 462 - i * 15, 52, 14, 3); c.fillStyle = col; c.fill();
    c.fillStyle = 'rgba(255,247,232,.85)'; c.fillRect(164 - i * 3, 466 - i * 15, 40, 3);
  });
}
function flame(c, x, y, s, col) {
  c.beginPath();
  c.moveTo(x - 15 * s, y);
  c.quadraticCurveTo(x - 17 * s, y - 30 * s, x - 4 * s, y - 44 * s);
  c.quadraticCurveTo(x, y - 62 * s, x + 7 * s, y - 46 * s);
  c.quadraticCurveTo(x + 18 * s, y - 28 * s, x + 15 * s, y);
  c.closePath(); c.fillStyle = col; c.fill();
}
function bookshelf(c, x, y, w, h, missingBook) {
  shadow(c, x + w / 2, y + h + 4, w / 2, 9);
  c.fillStyle = '#6e452a'; c.fillRect(x, y, w, h);
  c.fillStyle = '#54341f'; c.fillRect(x + 10, y + 10, w - 20, h - 20);
  const cols = ['#e05252', '#ffb703', '#3e9e8f', '#5b8def', '#f28bb4', '#b388eb', '#ff8c42', '#7bc96f'];
  let s = 112233;
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let shelf = 0; shelf < 3; shelf++) {
    const sy = y + 22 + shelf * 74;
    let bx = x + 18;
    let idx = 0;
    while (bx < x + w - 34) {
      const bw = 13 + rnd() * 9, bh = 46 + rnd() * 14;
      const isTarget = shelf === 1 && idx === 6;
      if (!(missingBook && isTarget)) {
        c.fillStyle = isTarget ? '#ff3355' : cols[Math.floor(rnd() * cols.length)];
        rr(c, bx, sy + 58 - bh, bw, bh, 2); c.fill();
        c.fillStyle = 'rgba(255,240,200,.75)';
        c.fillRect(bx + 2.5, sy + 64 - bh, bw - 5, 3);
        c.fillRect(bx + 2.5, sy + 50, bw - 5, 3);
      } else {
        rnd(); // keep the sequence identical so only the one book changes
      }
      bx += bw + 3.5; idx++;
    }
    c.fillStyle = '#7a4a2b'; c.fillRect(x + 10, sy + 58, w - 20, 9);
  }
}
function armchair(c, x, y) {
  shadow(c, x, y + 104, 62, 10);
  rr(c, x - 52, y - 42, 104, 96, 26); c.fillStyle = '#2e7d6b'; c.fill();
  rr(c, x - 40, y - 30, 80, 70, 20); c.fillStyle = '#35917c'; c.fill();
  rr(c, x - 62, y + 18, 30, 62, 14); c.fillStyle = '#276b5b'; c.fill();
  rr(c, x + 32, y + 18, 30, 62, 14); c.fillStyle = '#276b5b'; c.fill();
  rr(c, x - 40, y + 44, 80, 34, 12); c.fillStyle = '#3fa38a'; c.fill();
  rr(c, x - 26, y + 6, 52, 44, 10); c.fillStyle = '#ffd166'; c.fill();   // cushion
  star(c, x, y + 28, 11, '#e0527a');
  c.fillStyle = '#5b3423'; c.fillRect(x - 46, y + 80, 9, 22); c.fillRect(x + 37, y + 80, 9, 22);
}
function teapot(c, x, y, col) {
  ell(c, x, y, 21, 16, col);
  poly(c, [[x - 18, y - 4], [x - 32, y - 14], [x - 16, y + 4]], col);
  c.beginPath(); c.arc(x + 23, y - 2, 10, -1.2, 1.2);
  c.strokeStyle = col; c.lineWidth = 5; c.stroke();
  ell(c, x, y - 15, 10, 5, col);
  circ(c, x, y - 20, 4, '#ffd166');
  circ(c, x - 6, y - 2, 3.4, 'rgba(255,255,255,.8)');
  circ(c, x + 6, y + 4, 3.4, 'rgba(255,255,255,.8)');
  // steam curls
  c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 2.4; c.lineCap = 'round';
  for (const dx of [-8, 4]) {
    c.beginPath(); c.moveTo(x + dx, y - 28);
    c.quadraticCurveTo(x + dx - 5, y - 38, x + dx + 2, y - 47); c.stroke();
  }
}

export const NIGHT_LEVELS = [
  {
    id: 'garden', name: 'Moon Garden & Koi Pond', place: 'Level 2 · Lantern Hollow',
    draw: drawGarden,
    diffs: [
      { id: 'moon', x: 502, y: 78, r: 42, label: 'The full moon became a crescent' },
      { id: 'star', x: 292, y: 84, r: 34, label: 'A bright new star appeared' },
      { id: 'owl', x: 128, y: 232, r: 40, label: 'The owl flew away' },
      { id: 'lantern', x: 74, y: 404, r: 40, label: 'The stone lantern burns blue' },
      { id: 'cushion', x: 392, y: 380, r: 46, label: 'The bench cushion is gone' },
      { id: 'mushroom', x: 206, y: 398, r: 38, label: 'The toadstools lost their spots' },
      { id: 'flowers', x: 150, y: 452, r: 46, label: 'The pink blooms turned gold' },
      { id: 'koi', x: 382, y: 442, r: 42, label: 'A golden koi joined the pond' },
    ],
  },
  {
    id: 'library', name: 'The Cosy Library', place: 'Level 4 · Rainy Evening',
    draw: drawLibrary,
    diffs: [
      { id: 'painting', x: 304, y: 86, r: 52, label: 'The painting swapped ship for mountains' },
      { id: 'clock', x: 508, y: 84, r: 40, label: 'The library clock tells a new time' },
      { id: 'book', x: 343, y: 275, r: 34, label: 'A bright red book is missing' },
      { id: 'lamp', x: 196, y: 312, r: 38, label: 'The lampshade turned teal' },
      { id: 'fire', x: 508, y: 350, r: 48, label: 'The fireplace went out' },
      { id: 'globe', x: 104, y: 378, r: 46, label: 'The globe\u2019s oceans turned violet' },
      { id: 'teapot', x: 448, y: 424, r: 40, label: 'The teapot turned blue' },
      { id: 'cat', x: 356, y: 452, r: 38, label: 'The library cat changed its coat' },
    ],
  },
];
