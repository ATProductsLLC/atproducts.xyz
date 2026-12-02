// Shared drawing kit for the icon scripts: SVG helpers and reusable objects.
// Everything is plain strings; no fonts, so output is identical on every machine.
// ---------- tiny SVG helpers ----------
export const n = (v) => Math.round(v * 100) / 100;
export const circle = (cx, cy, r, fill, x = '') => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}" ${x}/>`;
export const ellipse = (cx, cy, rx, ry, fill, x = '') => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" ${x}/>`;
export const rect = (x, y, w, h, fill, rx = 0, e = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(rx)}" fill="${fill}" ${e}/>`;
export const path = (d, fill, e = '') => `<path d="${d}" fill="${fill}" ${e}/>`;
export const poly = (pts, fill, e = '') => `<polygon points="${pts.map((p) => p.map(n).join(',')).join(' ')}" fill="${fill}" ${e}/>`;
export const line = (x1, y1, x2, y2, stroke, w, e = '') => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${n(w)}" stroke-linecap="round" ${e}/>`;
export const stroke = (d, color, w, e = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${n(w)}"${e.includes('stroke-linecap') ? '' : ' stroke-linecap="round"'}${e.includes('stroke-linejoin') ? '' : ' stroke-linejoin="round"'} ${e}/>`;
export const g = (t, body, e = '') => `<g transform="${t}" ${e}>${body}</g>`;
let uid = 0;
/** Restart clip/gradient ids so each icon's SVG is the same however many were drawn before it. */
export const resetIds = () => { uid = 0; };
export const clip = (shape, body) => {
  const id = `c${++uid}`;
  return `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${body}</g>`;
};
export const radial = (id, stops, cx = 0.35, cy = 0.3, r = 0.8) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
export const pt = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
export const star = (cx, cy, R, fill) =>
  poly(Array.from({ length: 10 }, (_, i) => pt(cx, cy, i % 2 ? R * 0.42 : R, -90 + i * 36)), fill);
export const pentagon = (cx, cy, R, fill, rot = -90) => poly(Array.from({ length: 5 }, (_, i) => pt(cx, cy, R, rot + i * 72)), fill);

// ---------- suits (unit size 1 around origin; scaled by s) ----------
export const heart = (cx, cy, s, fill) =>
  g(`translate(${cx} ${cy}) scale(${s})`, path('M0,0.95 C-1.55,-0.1 -0.85,-1.05 0,-0.35 C0.85,-1.05 1.55,-0.1 0,0.95Z', fill));
export const spade = (cx, cy, s, fill) =>
  g(`translate(${cx} ${cy}) scale(${s})`,
    path('M0,-0.95 C-1.55,0.1 -0.85,1.05 0,0.35 C0.85,1.05 1.55,0.1 0,-0.95Z', fill) +
    path('M-0.38,1.1 Q-0.06,0.7 -0.12,0.3 L0.12,0.3 Q0.06,0.7 0.38,1.1Z', fill));
export const diamondPip = (cx, cy, s, fill) => g(`translate(${cx} ${cy}) scale(${s})`, poly([[0, -1], [0.72, 0], [0, 1], [-0.72, 0]], fill));
export const club = (cx, cy, s, fill) =>
  g(`translate(${cx} ${cy}) scale(${s})`,
    circle(0, -0.5, 0.46, fill) + circle(-0.52, 0.22, 0.46, fill) + circle(0.52, 0.22, 0.46, fill) +
    path('M-0.3,1.05 Q-0.04,0.6 -0.1,0.1 L0.1,0.1 Q0.04,0.6 0.3,1.05Z', fill));
export const PIPS = { heart, spade, diamond: diamondPip, club };
export const RED = '#d62839';
export const INK = '#1b1b24';

/** A playing card centered on (0,0); pip drawn in the middle. */
export function card(w, h, suit, pipScale = 0.3, extra = '') {
  const red = suit === 'heart' || suit === 'diamond';
  return (
    rect(-w / 2, -h / 2, w, h, '#fdfdfb', w * 0.09, 'stroke="#c9c9c4" stroke-width="5"') +
    PIPS[suit](0, 0, w * pipScale, red ? RED : INK) +
    extra
  );
}

// ---------- seven-segment digits (so numbers need no font) ----------
export const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
export function digit(d, x, y, w, h, t, fill) {
  const s = SEG[d];
  const o = [];
  const hz = (yy) => rect(x + t * 0.3, yy, w - t * 0.6, t, fill, t / 2);
  const up = (xx) => rect(xx, y + t * 0.5, t, h / 2 - t * 0.5, fill, t / 2);
  const lo = (xx) => rect(xx, y + h / 2, t, h / 2 - t * 0.5, fill, t / 2);
  if (s.includes('a')) o.push(hz(y));
  if (s.includes('g')) o.push(hz(y + h / 2 - t / 2));
  if (s.includes('d')) o.push(hz(y + h - t));
  if (s.includes('f')) o.push(up(x));
  if (s.includes('b')) o.push(up(x + w - t));
  if (s.includes('e')) o.push(lo(x));
  if (s.includes('c')) o.push(lo(x + w - t));
  return o.join('');
}
export const number = (str, cx, cy, w, h, t, gap, fill) => {
  const total = str.length * w + (str.length - 1) * gap;
  return [...str].map((c, i) => digit(+c, cx - total / 2 + i * (w + gap), cy - h / 2, w, h, t, fill)).join('');
};

// ---------- shared objects ----------
export function basketball(cx, cy, r, base = '#f08a24', seam = '#7a3508') {
  const w = r * 0.07;
  return (
    circle(cx, cy, r, base) +
    stroke(`M${cx},${cy - r} V${cy + r} M${cx - r},${cy} H${cx + r}`, seam, w) +
    stroke(`M${cx - 0.72 * r},${cy - 0.69 * r} Q${cx - 0.28 * r},${cy} ${cx - 0.72 * r},${cy + 0.69 * r}`, seam, w) +
    stroke(`M${cx + 0.72 * r},${cy - 0.69 * r} Q${cx + 0.28 * r},${cy} ${cx + 0.72 * r},${cy + 0.69 * r}`, seam, w) +
    circle(cx, cy, r, 'none', `stroke="${seam}" stroke-width="${w}"`)
  );
}
export function soccerBall(cx, cy, r) {
  const parts = [];
  for (let k = 0; k < 5; k++) {
    const a = -90 + k * 72;
    const [px, py] = pt(cx, cy, r * 0.88, a);
    const [sx, sy] = pt(cx, cy, r * 0.27, a);
    const [ex, ey] = pt(cx, cy, r * 0.66, a);
    parts.push(line(sx, sy, ex, ey, '#222', r * 0.05));
    parts.push(pentagon(px, py, r * 0.3, '#222', a + 180 + 36 - 36));
  }
  return circle(cx, cy, r, '#fff') + clip(circle(cx, cy, r, '#000'), parts.join('') + pentagon(cx, cy, r * 0.27, '#222')) +
    circle(cx, cy, r, 'none', 'stroke="#222" stroke-width="7"');
}
export function chip(cx, cy, r, color, ring = '#fff') {
  const notches = Array.from({ length: 8 }, (_, i) => {
    const [x1, y1] = pt(cx, cy, r * 0.8, i * 45);
    const [x2, y2] = pt(cx, cy, r * 0.99, i * 45);
    return `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${ring}" stroke-width="${n(r * 0.2)}"/>`;
  }).join('');
  return circle(cx, cy, r, color) + notches + circle(cx, cy, r * 0.6, 'none', `stroke="${ring}" stroke-width="${n(r * 0.05)}"`) +
    circle(cx, cy, r * 0.5, 'rgba(0,0,0,0.12)');
}
export function football(cx, cy, rot, body = '#8a4b24') {
  const inner =
    ellipse(0, 0, 270, 160, body) +
    clip(ellipse(0, 0, 270, 160, '#000'),
      rect(-205, -170, 26, 340, '#fff') + rect(-165, -170, 14, 340, '#fff') +
      rect(179, -170, 26, 340, '#fff') + rect(151, -170, 14, 340, '#fff')) +
    line(-85, 0, 85, 0, '#fff', 16) +
    [-60, -20, 20, 60].map((x) => line(x, -30, x, 30, '#fff', 14)).join('') +
    ellipse(0, 0, 270, 160, 'none', 'stroke="#4d2710" stroke-width="10"');
  return g(`translate(${cx} ${cy}) rotate(${rot})`, inner);
}
/** Top-down car, nose up, centered on (0,0), about 160 x 380. */
export function carTop(body, accent, win = '#1b2a3a') {
  return (
    [[-88, -112], [88, -112], [-88, 112], [88, 112]].map(([x, y]) => rect(x - 20, y - 42, 40, 84, '#101114', 13)).join('') +
    rect(-80, -190, 160, 380, body, 70) +
    rect(-20, -190, 40, 380, accent, 6, 'opacity="0.9"') +
    poly([[-62, -78], [62, -78], [52, -12], [-52, -12]], win) +
    rect(-58, -12, 116, 84, body, 10, 'stroke="rgba(0,0,0,0.18)" stroke-width="6"') +
    poly([[-52, 72], [52, 72], [60, 124], [-60, 124]], win) +
    rect(-62, -186, 34, 15, '#ffe66d', 6) + rect(28, -186, 34, 15, '#ffe66d', 6) +
    rect(-62, 172, 34, 12, '#ff3b3b', 5) + rect(28, 172, 34, 12, '#ff3b3b', 5)
  );
}
export const car = (cx, cy, rot, s, body, accent) => g(`translate(${cx} ${cy}) rotate(${rot}) scale(${s})`, carTop(body, accent));
export const wheel = (cx, cy, r, tire = '#16181d', hub = '#c8ccd2') => circle(cx, cy, r, tire) + circle(cx, cy, r * 0.5, hub) + circle(cx, cy, r * 0.18, '#7d838c');
export function hazard(x, y, w, h, a = '#ffd60a', b = '#1b1b1b') {
  const stripes = [];
  for (let i = -h; i < w + h; i += h * 1.2) stripes.push(poly([[x + i, y + h], [x + i + h * 0.6, y + h], [x + i + h * 1.2, y], [x + i + h * 0.6, y]], b));
  return rect(x, y, w, h, a) + clip(rect(x, y, w, h, '#000'), stripes.join(''));
}
export function isoMaker(ox, oy, tw, th, tz) {
  const P = (i, j, z = 0) => [ox + (i - j) * tw, oy + (i + j) * th - z * tz];
  const top = (i0, j0, i1, j1, z, fill, e = '') => poly([P(i0, j0, z), P(i1, j0, z), P(i1, j1, z), P(i0, j1, z)], fill, e);
  const box = (i0, j0, i1, j1, h, cTop, cLeft, cRight) =>
    poly([P(i0, j1, h), P(i1, j1, h), P(i1, j1, 0), P(i0, j1, 0)], cLeft) +
    poly([P(i1, j0, h), P(i1, j1, h), P(i1, j1, 0), P(i1, j0, 0)], cRight) +
    top(i0, j0, i1, j1, h, cTop);
  return { P, top, box };
}

export const skid = (d, c = '#555b66') => stroke(d, c, 34, 'stroke-opacity="0.85"');
export const snowflake = (cx, cy, r) =>
  [0, 60, 120].map((a) => line(...pt(cx, cy, r, a), ...pt(cx, cy, r, a + 180), '#ffffff', 14)).join('');
export const tree = (x, y, sc) =>
  g(`translate(${x} ${y}) scale(${sc})`,
    rect(-14, 60, 28, 40, '#6b4226') + poly([[0, -120], [80, -20], [-80, -20]], '#1b6b3a') + poly([[0, -60], [100, 70], [-100, 70]], '#22874a'));

export function arrow(tx, ty, hx, hy) {
  const dx = hx - tx, dy = hy - ty, L = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) * 180) / Math.PI;
  return g(`translate(${tx} ${ty}) rotate(${n(a)})`,
    line(0, 0, L, 0, '#c68b59', 16) + poly([[L + 8, 0], [L - 46, -28], [L - 46, 28]], '#d9dde3') +
    poly([[8, 0], [74, -38], [104, -38], [58, 0]], '#e5383b') + poly([[8, 0], [74, 38], [104, 38], [58, 0]], '#e5383b'));
}

export function balloon(cx, cy, r, color, shade) {
  const kn = cy + r * 1.2;
  return (
    stroke(`M${cx},${kn + 14} Q${cx + (512 - cx) * 0.2},${kn + 150} 512,880`, '#8d99ae', 7) +
    poly([[cx, kn - 6], [cx - 20, kn + 22], [cx + 20, kn + 22]], shade) +
    ellipse(cx, cy, r, r * 1.2, color) +
    ellipse(cx - r * 0.38, cy - r * 0.5, r * 0.2, r * 0.34, 'rgba(255,255,255,0.45)', `transform="rotate(25 ${cx - r * 0.38} ${cy - r * 0.5})"`)
  );
}
