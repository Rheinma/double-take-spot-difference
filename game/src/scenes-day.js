// Daytime scenes: a harbour market at sunrise and an alpine station in snow.
// Each painter receives `alt`, the set of difference ids changed in the
// right-hand picture; the left picture is always painted with an empty set.
import { grad, rr, circ, ell, poly, line, shadow, glow, cloud, bird, pine, lampPost, cat, bunting, text } from './paint.js';

function sparkle(c, y0, y1, n, col) {
  let s = 1234567;
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  c.strokeStyle = col; c.lineWidth = 2; c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = 20 + rnd() * 560, y = y0 + rnd() * (y1 - y0), w = 8 + rnd() * 16;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke();
  }
}

/* ---------------- Level 1 · Harbour Market Morning ---------------- */
function drawHarbour(c, alt) {
  c.fillStyle = grad(c, 0, 0, 0, 280, [[0, '#7ec8e8'], [0.55, '#bfe6f2'], [1, '#fdeecb']]);
  c.fillRect(0, 0, 600, 280);
  // sun (difference: a cloud swallows it)
  glow(c, 502, 72, 78, 'rgba(255,214,120,.75)');
  circ(c, 502, 72, 34, '#ffd65c'); circ(c, 502, 72, 27, '#ffe89a');
  if (alt.has('sun')) cloud(c, 502, 76, 1.25, 'rgba(255,255,255,.97)');
  cloud(c, 150, 62, 1.05); cloud(c, 330, 42, 0.8, 'rgba(255,255,255,.85)');
  cloud(c, 440, 128, 0.65, 'rgba(255,255,255,.8)');
  bird(c, 238, 96, 1); bird(c, 272, 78, 0.8);
  if (!alt.has('gull')) { bird(c, 408, 104, 1.15, '#274b6b'); bird(c, 436, 124, 0.85, '#274b6b'); }
  // distant headland + cottages
  poly(c, [[380, 262], [470, 196], [600, 232], [600, 280], [380, 280]], '#7fb08a');
  poly(c, [[430, 262], [520, 210], [600, 240], [600, 280], [430, 280]], '#679a76');
  for (const [hx, hy, col] of [[486, 228, '#fff3e0'], [522, 240, '#ffe3ec'], [556, 230, '#e3f2fd']]) {
    c.fillStyle = col; c.fillRect(hx, hy, 26, 20);
    poly(c, [[hx - 3, hy], [hx + 29, hy], [hx + 13, hy - 13]], '#c65b4e');
    c.fillStyle = '#ffe9a8'; c.fillRect(hx + 9, hy + 7, 8, 9);
  }
  // sea
  c.fillStyle = grad(c, 0, 262, 0, 392, [[0, '#4fb3c9'], [1, '#2a7fa8']]);
  c.fillRect(0, 262, 600, 132);
  sparkle(c, 276, 380, 46, 'rgba(255,255,255,.5)');
  ell(c, 502, 300, 46, 7, 'rgba(255,214,120,.45)');
  ell(c, 502, 326, 34, 6, 'rgba(255,214,120,.35)');
  // lighthouse on its rock (difference: stripe colour)
  poly(c, [[18, 392], [52, 330], [108, 330], [132, 392]], '#8d99ae');
  poly(c, [[40, 392], [66, 344], [104, 344], [122, 392]], '#75839c');
  const stripe = alt.has('lighthouse') ? '#1f9e8f' : '#e05252';
  poly(c, [[62, 336], [98, 336], [93, 196], [67, 196]], '#fdfbf5');
  poly(c, [[65, 300], [95, 300], [93, 262], [67, 262]], stripe);
  poly(c, [[66, 232], [94, 232], [93, 204], [67, 204]], stripe);
  c.fillStyle = '#33415e'; c.fillRect(63, 184, 34, 14);
  glow(c, 80, 172, 30, 'rgba(255,230,150,.8)');
  rr(c, 69, 158, 22, 26, 3); c.fillStyle = '#ffe9a8'; c.fill();
  c.strokeStyle = '#33415e'; c.lineWidth = 2.5; c.stroke();
  poly(c, [[64, 158], [96, 158], [80, 140]], '#e05252');
  c.fillStyle = '#5b4636'; rr(c, 73, 312, 14, 24, 6); c.fill();
  // fishing boat (difference: sail colour)
  shadow(c, 300, 356, 78, 10, 0.15);
  line(c, 300, 352, 300, 252, '#6b4632', 5);
  const sail = alt.has('sail') ? '#ff8c42' : '#fff7e8';
  poly(c, [[306, 258], [306, 338], [362, 338]], sail);
  poly(c, [[294, 268], [294, 338], [248, 338]], alt.has('sail') ? '#ffd166' : '#ffe3ec');
  poly(c, [[300, 252], [322, 258], [300, 266]], '#e05252');
  poly(c, [[232, 342], [372, 342], [348, 370], [256, 370]], '#b5542f');
  c.fillStyle = '#8f3f22'; c.fillRect(232, 342, 140, 8);
  circ(c, 282, 356, 6, '#ffe9a8'); circ(c, 312, 356, 6, '#ffe9a8'); circ(c, 336, 356, 6, '#ffe9a8');
  // little rowing boat
  poly(c, [[138, 352], [202, 352], [188, 370], [152, 370]], '#3e7cb1');
  line(c, 162, 350, 140, 334, '#6b4632', 3.5); line(c, 180, 350, 204, 336, '#6b4632', 3.5);
  circ(c, 170, 344, 7, '#f2c094'); ell(c, 170, 354, 9, 6, '#e0527a');
  // dock
  c.fillStyle = grad(c, 0, 388, 0, 500, [[0, '#c98d5e'], [1, '#a56c40']]);
  c.fillRect(0, 388, 600, 112);
  c.strokeStyle = 'rgba(90,55,30,.35)'; c.lineWidth = 2;
  for (let x = 24; x < 600; x += 48) { c.beginPath(); c.moveTo(x, 392); c.lineTo(x - 10, 500); c.stroke(); }
  c.fillStyle = 'rgba(90,55,30,.25)'; c.fillRect(0, 388, 600, 6);
  // bunting between the stalls (difference: one flag gone)
  line(c, 226, 470, 226, 318, '#5b4636', 5); line(c, 378, 470, 378, 318, '#5b4636', 5);
  bunting(c, 226, 322, 378, 322, 34, ['#e05252', '#ffd166', '#3e9e8f', '#5b8def', '#f28bb4'], alt.has('bunting') ? 4 : -1);
  // left stall — fruit (difference: awning colour)
  stall(c, 34, 356, 186, alt.has('awning') ? '#3e7cb1' : '#e05252', '#fff7e8');
  fruitCrates(c, 52, 428);
  // right stall — flowers & bread
  stall(c, 392, 356, 178, '#3e9e8f', '#fff7e8');
  flowerPots(c, 410, 432);
  // stacked crates (difference: top crate gone)
  crate(c, 452, 452, 44, '#d9a05b');
  if (!alt.has('crate')) crate(c, 458, 414, 38, '#c98d5e');
  barrel(c, 516, 446); barrel(c, 552, 452);
  // harbour cat (difference: coat colour)
  cat(c, 300, 466, 1.15, alt.has('cat') ? '#8d99ae' : '#f2994a');
  // gulls on posts
  line(c, 196, 470, 196, 424, '#5b4636', 6);
  ell(c, 196, 416, 13, 8, '#ffffff'); circ(c, 207, 409, 6, '#ffffff');
  poly(c, [[212, 409], [221, 412], [212, 414]], '#ffb703');
  circ(c, 208, 408, 1.6, '#223');
}
function stall(c, x, y, w, colA, colB) {
  shadow(c, x + w / 2, y + 118, w / 2, 10);
  c.fillStyle = '#7a5230'; c.fillRect(x + 6, y + 34, 8, 84); c.fillRect(x + w - 14, y + 34, 8, 84);
  c.fillStyle = '#96683c'; c.fillRect(x, y + 78, w, 40);
  c.fillStyle = '#7a5230'; c.fillRect(x, y + 78, w, 8);
  for (let i = 0; i < 7; i++) {                       // striped awning
    c.fillStyle = i % 2 ? colB : colA;
    const ax = x - 8 + i * (w + 16) / 7, aw = (w + 16) / 7;
    poly(c, [[ax, y + 38], [ax + aw, y + 38], [ax + aw - 4, y + 2], [ax + 4, y + 2]], c.fillStyle);
    ell(c, ax + aw / 2, y + 39, aw / 2, 7, c.fillStyle);
  }
  c.fillStyle = 'rgba(90,40,30,.35)'; c.fillRect(x - 8, y + 44, w + 16, 5);
}
function crate(c, x, y, s, col) {
  c.fillStyle = col; c.fillRect(x, y, s, s * 0.78);
  c.strokeStyle = 'rgba(90,55,30,.6)'; c.lineWidth = 2.5; c.strokeRect(x, y, s, s * 0.78);
  line(c, x, y, x + s, y + s * 0.78, 'rgba(90,55,30,.45)', 2);
  line(c, x + s, y, x, y + s * 0.78, 'rgba(90,55,30,.45)', 2);
}
function barrel(c, x, y) {
  ell(c, x, y + 34, 19, 6, 'rgba(20,16,40,.18)');
  c.fillStyle = '#9a6a42';
  c.beginPath(); c.moveTo(x - 16, y); c.quadraticCurveTo(x - 21, y + 18, x - 15, y + 36);
  c.lineTo(x + 15, y + 36); c.quadraticCurveTo(x + 21, y + 18, x + 16, y); c.closePath(); c.fill();
  ell(c, x, y, 16, 5, '#b98a5c');
  c.strokeStyle = '#5b4636'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(x - 18, y + 10); c.quadraticCurveTo(x, y + 15, x + 18, y + 10); c.stroke();
  c.beginPath(); c.moveTo(x - 17, y + 27); c.quadraticCurveTo(x, y + 32, x + 17, y + 27); c.stroke();
}
function fruitCrates(c, x, y) {
  const piles = [['#e05252', '#ff7b6b'], ['#ffb703', '#ffd166'], ['#7bc96f', '#a7e08f']];
  piles.forEach(([a, b], i) => {
    const cx = x + i * 56;
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4 - r; k++)
      circ(c, cx + 8 + k * 13 + r * 6, y - r * 11, 7.5, (k + r) % 2 ? a : b);
    crate(c, cx - 2, y + 4, 52, '#d9a05b');
  });
}
function flowerPots(c, x, y) {
  const cols = ['#f28bb4', '#ffd166', '#b388eb', '#ff7b6b'];
  cols.forEach((col, i) => {
    const cx = x + 16 + i * 40;
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + (k - 2) * 0.5;
      line(c, cx, y + 8, cx + Math.cos(a) * 20, y + 8 + Math.sin(a) * 20, '#2e7d5b', 2.5);
      circ(c, cx + Math.cos(a) * 22, y + 8 + Math.sin(a) * 22, 6.5, col);
      circ(c, cx + Math.cos(a) * 22, y + 8 + Math.sin(a) * 22, 2.6, '#fff3b0');
    }
    poly(c, [[cx - 12, y + 8], [cx + 12, y + 8], [cx + 8, y + 30], [cx - 8, y + 30]], '#c65b4e');
  });
}

/* ---------------- Level 3 · Alpine Station Snowfall ---------------- */
function drawAlpine(c, alt) {
  c.fillStyle = grad(c, 0, 0, 0, 300, [[0, '#a8d4f0'], [1, '#eaf6ff']]);
  c.fillRect(0, 0, 600, 300);
  glow(c, 84, 66, 62, 'rgba(255,230,160,.8)'); circ(c, 84, 66, 27, '#ffe9a8');
  cloud(c, 300, 54, 0.9); cloud(c, 520, 44, 0.75, 'rgba(255,255,255,.9)');
  // mountains
  poly(c, [[-20, 300], [120, 110], [260, 300]], '#8fb4d6');
  poly(c, [[86, 158], [120, 110], [156, 160], [136, 148], [120, 166], [104, 148]], '#ffffff');
  poly(c, [[150, 300], [330, 84], [500, 300]], '#7aa6cc');
  poly(c, [[282, 142], [330, 84], [382, 144], [356, 128], [330, 152], [304, 128]], '#ffffff');
  poly(c, [[400, 300], [520, 150], [620, 300]], '#8fb4d6');
  poly(c, [[492, 188], [520, 150], [550, 190], [534, 178], [520, 194], [506, 178]], '#ffffff');
  // cable car (difference: colour + it has slid along the wire)
  line(c, 30, 96, 330, 190, 'rgba(50,60,90,.7)', 2);
  const carX = alt.has('cablecar') ? 208 : 148, carY = alt.has('cablecar') ? 150 : 132;
  line(c, carX, carY - 26, carX, carY - 4, '#33415e', 3.5);
  rr(c, carX - 24, carY - 4, 48, 38, 8);
  c.fillStyle = alt.has('cablecar') ? '#e05252' : '#ffb703'; c.fill();
  c.strokeStyle = '#33415e'; c.lineWidth = 2.5; c.stroke();
  rr(c, carX - 17, carY + 3, 34, 17, 4); c.fillStyle = '#dff3ff'; c.fill();
  line(c, carX, carY + 3, carX, carY + 20, '#33415e', 2.5);
  // snowy ground
  c.fillStyle = grad(c, 0, 292, 0, 500, [[0, '#ffffff'], [1, '#dbeafe']]);
  c.fillRect(0, 292, 600, 208);
  ell(c, 120, 330, 170, 26, '#eef6ff'); ell(c, 500, 322, 160, 22, '#eef6ff');
  // pine forest (difference: one pine is missing)
  pine(c, 36, 348, 1.15); pine(c, 84, 330, 0.9, '#256b4e', '#35855f');
  if (!alt.has('pine')) pine(c, 58, 392, 1.35);
  else { c.fillStyle = '#8a6a4a'; c.fillRect(50, 380, 16, 12); ell(c, 58, 380, 12, 4, '#c9a87c'); }
  pine(c, 352, 336, 0.95); pine(c, 386, 352, 0.75, '#256b4e', '#35855f');
  // station house (differences: clock, lit window, roof flag)
  shadow(c, 482, 404, 96, 12);
  c.fillStyle = '#fdf3e3'; c.fillRect(404, 252, 156, 148);
  c.strokeStyle = '#d9c3a5'; c.lineWidth = 2; c.strokeRect(404, 252, 156, 148);
  poly(c, [[392, 256], [572, 256], [482, 196]], '#b5542f');
  poly(c, [[392, 256], [572, 256], [556, 242], [408, 242]], '#ffffff');
  line(c, 482, 196, 482, 158, '#5b4636', 3.5);
  poly(c, [[482, 158], [512, 166], [482, 176]], alt.has('flag') ? '#3e7cb1' : '#e05252');
  // clock
  circ(c, 482, 272, 20, '#ffffff');
  c.beginPath(); c.arc(482, 272, 20, 0, Math.PI * 2); c.strokeStyle = '#33415e'; c.lineWidth = 3.5; c.stroke();
  const [hh, mm] = alt.has('clock') ? [9, 5] : [4, 0];
  line(c, 482, 272, 482 + Math.sin(hh / 12 * Math.PI * 2) * 11, 272 - Math.cos(hh / 12 * Math.PI * 2) * 11, '#33415e', 3.5);
  line(c, 482, 272, 482 + Math.sin(mm / 60 * Math.PI * 2) * 15, 272 - Math.cos(mm / 60 * Math.PI * 2) * 16, '#e05252', 2.5);
  circ(c, 482, 272, 2.6, '#33415e');
  // door + windows
  rr(c, 466, 336, 34, 64, 14); c.fillStyle = '#7a4a2b'; c.fill();
  circ(c, 492, 370, 3, '#ffd166');
  for (const [wx, lit] of [[420, !alt.has('window')], [516, true]]) {
    rr(c, wx, 318, 32, 38, 4);
    c.fillStyle = lit ? '#ffe9a8' : '#39506e'; c.fill();
    c.strokeStyle = '#7a4a2b'; c.lineWidth = 3; c.stroke();
    line(c, wx + 16, 318, wx + 16, 356, '#7a4a2b', 2.5);
    line(c, wx, 337, wx + 32, 337, '#7a4a2b', 2.5);
    if (lit) glow(c, wx + 16, 337, 30, 'rgba(255,220,140,.5)');
  }
  rr(c, 430, 296, 104, 19, 5); c.fillStyle = '#33415e'; c.fill();
  text(c, 'STATION', 482, 306, 13, '#ffe9a8');
  // platform + track
  c.fillStyle = '#cbb59a'; c.fillRect(0, 404, 600, 26);
  c.fillStyle = '#8d99ae'; c.fillRect(0, 446, 600, 54);
  for (let x = 8; x < 600; x += 34) { c.fillStyle = '#6b5636'; c.fillRect(x, 458, 20, 7); }
  line(c, 0, 458, 600, 458, '#e8eef7', 3.5); line(c, 0, 470, 600, 470, '#c8d4e6', 3.5);
  // train (difference: carriage colour)
  trainCar(c, 24, 372, '#2a7f6f', true);
  trainCar(c, 176, 372, alt.has('train') ? '#3e9e5f' : '#d64550', false);
  // luggage (difference: the red suitcase is gone)
  if (!alt.has('luggage')) {
    rr(c, 318, 428, 44, 32, 6); c.fillStyle = '#e05252'; c.fill();
    c.strokeStyle = '#8f2f2f'; c.lineWidth = 2.5; c.stroke();
    line(c, 332, 428, 332, 460, '#ffd166', 4); line(c, 348, 428, 348, 460, '#ffd166', 4);
  }
  rr(c, 366, 438, 36, 24, 5); c.fillStyle = '#3e7cb1'; c.fill();
  line(c, 378, 438, 378, 462, '#ffd166', 3.5);
  // snowman (difference: hat swapped for earmuffs)
  shadow(c, 528, 472, 34, 8);
  circ(c, 528, 446, 27, '#ffffff'); circ(c, 528, 404, 19, '#ffffff');
  c.beginPath(); c.arc(528, 446, 27, 0, Math.PI * 2); c.strokeStyle = '#c8d8ee'; c.lineWidth = 2; c.stroke();
  circ(c, 521, 400, 2.4, '#223'); circ(c, 535, 400, 2.4, '#223');
  poly(c, [[528, 404], [546, 408], [528, 411]], '#ff8c42');
  circ(c, 528, 438, 3, '#33415e'); circ(c, 528, 452, 3, '#33415e');
  line(c, 504, 438, 478, 420, '#7a5230', 3.5); line(c, 552, 438, 576, 424, '#7a5230', 3.5);
  rr(c, 512, 416, 32, 9, 4); c.fillStyle = '#e05252'; c.fill();      // scarf
  if (alt.has('snowman')) {
    circ(c, 510, 402, 8, '#f28bb4'); circ(c, 546, 402, 8, '#f28bb4');
    c.beginPath(); c.arc(528, 404, 19, Math.PI * 1.05, Math.PI * 1.95);
    c.strokeStyle = '#f28bb4'; c.lineWidth = 5; c.stroke();
  } else {
    c.fillStyle = '#33415e'; c.fillRect(508, 384, 40, 7); c.fillRect(516, 362, 24, 24);
    c.fillStyle = '#e05252'; c.fillRect(516, 380, 24, 6);
  }
  lampPost(c, 128, 436, 0.9, true);
  // falling snow
  let s = 987654;
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 90; i++) circ(c, rnd() * 600, rnd() * 500, 1.4 + rnd() * 2.2, 'rgba(255,255,255,.85)');
}
function trainCar(c, x, y, col, loco) {
  shadow(c, x + 70, y + 88, 74, 9);
  rr(c, x, y, 142, 66, 10); c.fillStyle = col; c.fill();
  c.fillStyle = 'rgba(255,255,255,.92)'; c.fillRect(x, y, 142, 12);
  c.fillStyle = '#ffd166'; c.fillRect(x, y + 52, 142, 7);
  for (let i = 0; i < 3; i++) {
    rr(c, x + 14 + i * 42, y + 20, 30, 26, 5);
    c.fillStyle = '#ffeec2'; c.fill();
    c.strokeStyle = 'rgba(30,40,60,.5)'; c.lineWidth = 2; c.stroke();
    circ(c, x + 29 + i * 42, y + 36, 6, '#f2c094');            // passenger
    ell(c, x + 29 + i * 42, y + 46, 8, 5, ['#5b8def', '#e05252', '#3e9e8f'][i]);
  }
  if (loco) {
    c.fillStyle = '#33415e'; c.fillRect(x + 112, y - 22, 18, 24);
    ell(c, x + 121, y - 30, 13, 8, 'rgba(255,255,255,.9)');
    ell(c, x + 136, y - 42, 17, 10, 'rgba(255,255,255,.75)');
    glow(c, x + 140, y + 34, 20, 'rgba(255,230,150,.7)');
    circ(c, x + 140, y + 34, 7, '#ffe9a8');
  }
  for (const wx of [x + 26, x + 70, x + 114]) {
    circ(c, wx, y + 74, 13, '#2c3550'); circ(c, wx, y + 74, 6, '#8d99ae');
  }
}

export const DAY_LEVELS = [
  {
    id: 'harbour', name: 'Harbour Market Morning', place: 'Level 1 · Sunrise Cove',
    draw: drawHarbour,
    diffs: [
      { id: 'sun', x: 502, y: 72, r: 44, label: 'A cloud swallowed the sun' },
      { id: 'gull', x: 420, y: 112, r: 36, label: 'The two gulls flew away' },
      { id: 'lighthouse', x: 80, y: 262, r: 40, label: 'The lighthouse stripes turned teal' },
      { id: 'sail', x: 304, y: 300, r: 46, label: 'The sails changed colour' },
      { id: 'awning', x: 127, y: 374, r: 48, label: 'The fruit stall awning turned blue' },
      { id: 'bunting', x: 302, y: 340, r: 34, label: 'A bunting flag is missing' },
      { id: 'crate', x: 477, y: 430, r: 38, label: 'The top crate vanished' },
      { id: 'cat', x: 300, y: 452, r: 38, label: 'The harbour cat changed its coat' },
    ],
  },
  {
    id: 'alpine', name: 'Alpine Station Snowfall', place: 'Level 3 · Pinewood Halt',
    draw: drawAlpine,
    diffs: [
      { id: 'cablecar', x: 178, y: 146, r: 52, label: 'The cable car slid along its wire' },
      { id: 'flag', x: 496, y: 166, r: 32, label: 'The station flag turned blue' },
      { id: 'clock', x: 482, y: 272, r: 32, label: 'The station clock tells a new time' },
      { id: 'window', x: 436, y: 337, r: 34, label: 'A station window went dark' },
      { id: 'pine', x: 58, y: 362, r: 44, label: 'A pine tree was felled' },
      { id: 'train', x: 247, y: 404, r: 52, label: 'The carriage turned green' },
      { id: 'luggage', x: 340, y: 444, r: 38, label: 'The red suitcase is gone' },
      { id: 'snowman', x: 528, y: 386, r: 40, label: 'The snowman swapped hat for earmuffs' },
    ],
  },
];
