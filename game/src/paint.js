// Tiny painter's toolkit: every scene in Double Take is drawn with these
// primitives — gradients, soft shadows, rounded shapes — no image assets.
export const TAU = Math.PI * 2;
export function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [o, col] of stops) g.addColorStop(o, col);
  return g;
}
export function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function line(c, x1, y1, x2, y2, col, w = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function shadow(c, x, y, rx, ry, a = 0.18) {
  ell(c, x, y, rx, ry, `rgba(20,16,40,${a})`);
}
export function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,220,150,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
}
export function cloud(c, x, y, s, col = 'rgba(255,255,255,.92)') {
  c.fillStyle = col;
  ell(c, x, y, 34 * s, 15 * s, col);
  ell(c, x - 24 * s, y + 5 * s, 22 * s, 11 * s, col);
  ell(c, x + 26 * s, y + 5 * s, 24 * s, 12 * s, col);
  ell(c, x + 2 * s, y - 9 * s, 22 * s, 13 * s, col);
}
export function bird(c, x, y, s, col = '#33506e') {
  c.beginPath();
  c.moveTo(x - 9 * s, y); c.quadraticCurveTo(x - 3 * s, y - 6 * s, x, y);
  c.quadraticCurveTo(x + 3 * s, y - 6 * s, x + 9 * s, y);
  c.strokeStyle = col; c.lineWidth = 2 * s; c.lineCap = 'round'; c.stroke();
}
export function star(c, x, y, r, col) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = col; c.fill();
}
export function pine(c, x, y, s, dark = '#1e5c46', light = '#2e7d5b') {
  c.fillStyle = '#6b4632'; c.fillRect(x - 3 * s, y - 14 * s, 6 * s, 14 * s);
  for (let i = 0; i < 3; i++) {
    const w = (30 - i * 7) * s, ty = y - 12 * s - i * 20 * s;
    poly(c, [[x - w / 2, ty], [x + w / 2, ty], [x, ty - 30 * s]], i % 2 ? light : dark);
  }
}
export function lampPost(c, x, y, s, lit, col = '#ffd98a') {
  line(c, x, y, x, y - 62 * s, '#2c3550', 4 * s);
  if (lit) glow(c, x, y - 70 * s, 34 * s, 'rgba(255,214,130,.55)');
  rr(c, x - 8 * s, y - 82 * s, 16 * s, 20 * s, 4 * s);
  c.fillStyle = lit ? col : '#5a6a86'; c.fill();
  c.strokeStyle = '#2c3550'; c.lineWidth = 2 * s; c.stroke();
  poly(c, [[x - 11 * s, y - 82 * s], [x + 11 * s, y - 82 * s], [x, y - 92 * s]], '#2c3550');
}
export function cat(c, x, y, s, body, stripe = 'rgba(0,0,0,.18)') {
  shadow(c, x, y + 2 * s, 20 * s, 5 * s);
  ell(c, x, y - 10 * s, 17 * s, 12 * s, body);                    // body
  circ(c, x + 13 * s, y - 22 * s, 10 * s, body);                  // head
  poly(c, [[x + 6 * s, y - 29 * s], [x + 9 * s, y - 38 * s], [x + 13 * s, y - 30 * s]], body);
  poly(c, [[x + 15 * s, y - 30 * s], [x + 20 * s, y - 38 * s], [x + 21 * s, y - 28 * s]], body);
  c.beginPath();                                                 // tail
  c.moveTo(x - 15 * s, y - 12 * s);
  c.quadraticCurveTo(x - 30 * s, y - 16 * s, x - 27 * s, y - 32 * s);
  c.strokeStyle = body; c.lineWidth = 5 * s; c.lineCap = 'round'; c.stroke();
  for (let i = 0; i < 3; i++) line(c, x - 6 * s + i * 7 * s, y - 20 * s, x - 8 * s + i * 7 * s, y - 12 * s, stripe, 2.4 * s);
  circ(c, x + 16 * s, y - 23 * s, 1.6 * s, '#223');               // eye
  circ(c, x + 22 * s, y - 19 * s, 1.5 * s, '#e88ca0');            // nose
  ell(c, x + 8 * s, y - 1 * s, 7 * s, 3 * s, body);               // paw
}
export function bunting(c, x1, y1, x2, y2, sag, cols, skip = -1) {
  const n = 9;
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.strokeStyle = 'rgba(40,36,60,.55)'; c.lineWidth = 1.6; c.stroke();
  for (let i = 0; i < n; i++) {
    if (i === skip) continue;
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(c, [[px - 8, py], [px + 8, py], [px, py + 17]], cols[i % cols.length]);
  }
}
export function text(c, str, x, y, size, col, align = 'center', weight = 800) {
  c.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillStyle = col; c.fillText(str, x, y);
}
