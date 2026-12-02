// Designs for games that don't depict a generic subject themselves.
//
// For branded games these are ORIGINAL symbolic icons built from generic objects
// tied to the title or theme (a gem for "Ruby", a pizza for a pizzeria). They never
// copy a game's characters, logos or trade dress, so they won't look like official art.
// Same rules as draw-icons.mjs: flat background, no text or fonts, art well inside the edges.
import * as K from './icon-kit.mjs';

const {
  circle, ellipse, rect, path, poly, line, stroke, g, clip, radial, pt, star, number, digit,
  heart, club, spade, diamondPip, basketball, soccerBall, chip, wheel, hazard, isoMaker,
  balloon, arrow, snowflake, tree, skid, carTop, car, RED, INK,
} = K;

export const designs = {};
export const sparkle = (cx, cy, r, fill = '#ffffff') =>
  poly([[cx, cy - r], [cx + r * 0.22, cy - r * 0.22], [cx + r, cy], [cx + r * 0.22, cy + r * 0.22], [cx, cy + r], [cx - r * 0.22, cy + r * 0.22], [cx - r, cy], [cx - r * 0.22, cy - r * 0.22]], fill);
const shadow = (cx, cy, rx) => ellipse(cx, cy, rx, rx * 0.12, 'rgba(0,0,0,0.25)');

// ---------- Papa's restaurants: generic foods ----------
Object.assign(designs, {
  'papa/burgeria': () => ({
    bg: '#8b2635',
    body:
      shadow(512, 790, 300) +
      path('M232,470 Q232,260 512,260 Q792,260 792,470 Z', '#e8a84a') +
      [[400, 340], [520, 318], [630, 345], [460, 405], [590, 410], [340, 420], [690, 420]].map(([x, y], i) => ellipse(x, y, 20, 10, '#fff1cf', `transform="rotate(${i * 37} ${x} ${y})"`)).join('') +
      path('M222,470 Q262,520 312,484 Q362,530 412,486 Q462,534 512,488 Q562,532 612,486 Q662,530 712,484 Q762,520 802,470 L802,456 L222,456 Z', '#6fcf5a') +
      rect(252, 488, 520, 46, '#e63946', 22) +
      poly([[242, 534], [782, 534], [782, 572], [700, 572], [672, 640], [644, 572], [242, 572]], '#ffd23f') +
      rect(232, 568, 560, 86, '#5c3317', 40) +
      rect(252, 650, 520, 96, '#d99a3d', 46),
  }),
  'papa/pizzeria': () => ({
    bg: '#1f6f5c',
    body:
      shadow(512, 850, 260) +
      poly([[270, 340], [754, 340], [512, 830]], '#e0a458', 'stroke="#e0a458" stroke-width="60" stroke-linejoin="round"') +
      poly([[312, 384], [712, 384], [512, 780]], '#ffd166', 'stroke="#ffd166" stroke-width="30" stroke-linejoin="round"') +
      rect(252, 290, 520, 96, '#e0a458', 48) +
      [[430, 480, 52], [600, 505, 52], [510, 625, 52], [545, 400, 34]].map(([x, y, r]) => circle(x, y, r, '#c1272d') + circle(x - r * 0.25, y - r * 0.25, r * 0.4, 'rgba(255,255,255,0.18)')).join('') +
      [[470, 560], [388, 430], [650, 430]].map(([x, y]) => circle(x, y, 14, '#2d936c')).join(''),
  }),
  'papa/cupcakeria': () => ({
    bg: '#3d5a80',
    body:
      shadow(512, 850, 230) +
      path('M300,560 L724,560 L664,830 L360,830 Z', '#ef476f') +
      [0, 1, 2, 3, 4].map((i) => line(350 + i * 80, 575, 380 + i * 66, 815, '#ff8fa7', 18)).join('') +
      ellipse(512, 540, 250, 70, '#ffe5ec') + ellipse(512, 450, 200, 62, '#ffd1dc') + ellipse(512, 372, 150, 52, '#ffe5ec') + ellipse(512, 306, 96, 42, '#ffd1dc') +
      circle(512, 240, 52, '#d90429') + circle(496, 224, 14, 'rgba(255,255,255,0.5)') + stroke('M514,190 Q540,140 590,134', '#5a3a1a', 12) +
      [[400, 470], [610, 455], [470, 380], [570, 360]].map(([x, y], i) => rect(x, y, 34, 12, ['#ffd23f', '#4cc9f0', '#80ed99', '#ff9f1c'][i], 6, `transform="rotate(${i * 50} ${x} ${y})"`)).join(''),
  }),
  'papa/donuteria': () => ({
    bg: '#2a9d8f',
    body:
      circle(512, 512, 330, '#d98f50') +
      Array.from({ length: 16 }, (_, i) => circle(...pt(512, 512, 270, i * 22.5), 62, '#ff7aa2')).join('') +
      circle(512, 512, 275, '#ff7aa2') +
      circle(512, 512, 105, '#2a9d8f') + circle(512, 512, 118, 'none', 'stroke="#d98f50" stroke-width="26"') +
      [[360, 330], [650, 360], [410, 650], [680, 600], [520, 270], [300, 520], [740, 480], [560, 740], [330, 440], [620, 220]].map(([x, y], i) =>
        rect(x - 24, y - 8, 48, 16, ['#ffd23f', '#4cc9f0', '#ffffff', '#80ed99', '#9b5de5'][i % 5], 8, `transform="rotate(${i * 43} ${x} ${y})"`)).join(''),
  }),
  'papa/freezeria': () => ({
    bg: '#3a86ff',
    body:
      shadow(512, 860, 250) +
      line(640, 160, 560, 330, '#e0a458', 30) +
      circle(512, 380, 150, '#fff1f5') + circle(380, 450, 130, '#ff8fb1') + circle(644, 450, 130, '#8b5a3c') +
      ellipse(512, 330, 120, 70, '#ffffff') + circle(512, 270, 40, '#d90429') +
      path('M290,500 L734,500 Q734,720 600,740 L600,800 L690,830 L334,830 L424,800 L424,740 Q290,720 290,500 Z', 'rgba(255,255,255,0.92)') +
      path('M330,520 L694,520 Q690,690 580,715 L444,715 Q334,690 330,520Z', '#ffc2d6'),
  }),
  'papa/pancakeria': () => ({
    bg: '#5c3d2e',
    body:
      shadow(512, 800, 320) +
      [[640, 94], [540, 86], [440, 80]].map(([y, h, ], i) => '').join('') +
      [0, 1, 2].map((i) => {
        const y = 650 - i * 130;
        return rect(222, y - 20, 580, 110, '#d9972f', 55) + ellipse(512, y - 20, 290, 70, '#f2c14e') + ellipse(512, y - 24, 250, 52, '#f6d37b');
      }).join('') +
      rect(432, 330, 160, 70, '#fff0a8', 12, 'transform="rotate(-6 512 365)"') +
      path('M300,330 Q512,250 724,330 Q760,400 700,430 Q690,500 650,500 Q640,430 590,440 Q560,520 510,520 Q500,450 440,450 Q420,500 380,500 Q370,430 320,420 Q270,390 300,330Z', '#9a3b12', 'opacity="0.95"'),
  }),
  'papa/pastaria': () => ({
    bg: '#b23a48',
    body:
      shadow(512, 840, 300) +
      [[420, 300, -10], [520, 250, 8], [610, 300, 15], [470, 340, -4]].map(([x, y, r]) => stroke(`M${x - 90},${y + 120} Q${x},${y - 40} ${x + 90},${y + 120}`, '#f4d35e', 26, `transform="rotate(${r} ${x} ${y})"`)).join('') +
      ellipse(512, 470, 270, 130, '#f4d35e') + stroke('M300,450 Q512,360 724,450 M330,500 Q512,410 700,500', '#e8b923', 18) +
      path('M400,420 Q512,340 640,430 Q600,500 512,500 Q430,500 400,420Z', '#c1272d') +
      ellipse(560, 400, 44, 26, '#52b788', 'transform="rotate(-25 560 400)"') +
      path('M222,500 Q222,800 512,800 Q802,800 802,500 Z', '#f1f5f9') +
      path('M236,540 Q236,590 262,640 L762,640 Q788,590 788,540 Z', '#3a86ff') +
      line(790, 220, 700, 420, '#c9d1d9', 20) + path('M792,200 L832,196 L836,250 L796,254Z', '#c9d1d9'),
  }),
  'papa/cheeseria': () => ({
    bg: '#6d597a',
    body:
      shadow(512, 810, 360) +
      poly([[160, 740], [870, 740], [870, 350]], '#ffd23f', 'stroke="#ffd23f" stroke-width="28" stroke-linejoin="round"') +
      poly([[160, 740], [870, 740], [870, 800], [160, 800]], '#e6b800', 'stroke="#e6b800" stroke-width="28" stroke-linejoin="round"') +
      poly([[870, 350], [920, 400], [920, 700], [870, 740]], '#c99a00') +
      [[700, 640, 44], [560, 700, 28], [780, 520, 34], [420, 706, 22]].map(([x, y, r]) => circle(x, y, r, '#e6b800')).join('') +
      circle(690, 628, 14, 'rgba(255,255,255,0.35)'),
  }),
  'papa/scooperia': () => ({
    bg: '#00a6a6',
    body:
      shadow(512, 880, 170) +
      poly([[352, 560], [672, 560], [512, 880]], '#d9a05b') +
      [0, 1, 2].map((i) => line(380 + i * 70, 570 + i * 4, 512, 860 - i * 8, '#b97d3a', 10)).join('') +
      [0, 1, 2].map((i) => line(660 - i * 70, 570 + i * 4, 512, 860 - i * 8, '#b97d3a', 10)).join('') +
      circle(512, 530, 170, '#ffb3c7') + circle(512, 380, 150, '#c7f9cc') + circle(512, 250, 120, '#8b5a3c') +
      path('M342,540 Q362,620 392,560 Q420,640 450,570 Q470,540 342,540Z', '#ff8fb1') +
      circle(512, 140, 40, '#d90429'),
  }),
  'papa/sushiria': () => ({
    bg: '#1d3557',
    body:
      [[370, 380], [654, 380]].map(([x, y]) => circle(x, y, 150, '#14213d') + circle(x, y, 120, '#f1faee') + circle(x, y, 60, '#ff7b54') + circle(x, y, 28, '#ffd166')).join('') +
      rect(260, 600, 504, 170, '#f1faee', 80) + rect(240, 560, 544, 100, '#ff7b54', 50) + rect(380, 560, 40, 100, '#ffb59c', 12) + rect(520, 560, 40, 100, '#ffb59c', 12) + rect(660, 560, 40, 100, '#ffb59c', 12) +
      line(180, 840, 840, 790, '#d9a05b', 18) + line(180, 880, 840, 830, '#d9a05b', 18),
  }),
  'papa/tacomia': () => ({
    bg: '#7a3e9d',
    body:
      shadow(512, 850, 330) +
      g('rotate(-12 512 540)',
      path('M176,470 Q216,330 292,356 Q332,290 392,344 Q452,270 512,334 Q572,270 632,344 Q692,290 732,356 Q808,330 848,470 Z', '#6fcf5a') +
      [[400, 400], [600, 392], [512, 440]].map(([x, y]) => circle(x, y, 46, '#e63946') + circle(x - 12, y - 12, 12, 'rgba(255,255,255,0.35)')).join('') +
      path('M236,440 Q512,330 788,440 L788,470 L236,470 Z', '#ffd23f') +
      path('M162,450 L862,450 A350,350 0 0 1 162,450 Z', '#f0b84f') +
      path('M212,450 L812,450 A300,300 0 0 1 212,450 Z', '#e09f2c')),
  }),
  'papa/wingeria': () => ({
    bg: '#1d4e89',
    body:
      shadow(512, 860, 300) +
      g('translate(512 500) rotate(-35)',
        rect(60, -34, 330, 68, '#f1f1ee', 34) + circle(402, -34, 42, '#f1f1ee') + circle(402, 34, 42, '#f1f1ee') +
        path('M-300,0 C-300,-190 0,-230 120,-110 C170,-50 170,50 120,110 C0,230 -300,190 -300,0Z', '#c1581f') +
        path('M-250,-40 C-230,-130 -60,-150 20,-90 C-80,-90 -180,-40 -250,-40Z', '#e07a35', 'opacity="0.9"') +
        path('M-190,150 Q-170,230 -130,170 Q-110,240 -70,170Z', '#9a3b12')) +
      [[690, 300, 34], [760, 380, 24]].map(([x, y, r]) => circle(x, y, r, '#80ed99')).join(''),
  }),
  'papa/bakeria': () => ({
    bg: '#7d4e57',
    body:
      shadow(512, 850, 330) +
      circle(512, 512, 330, '#c8ccd2') + circle(512, 512, 290, '#d99a3d') +
      clip(circle(512, 512, 270, '#000'),
        Array.from({ length: 9 }, (_, i) => line(150 + i * 80, 150, 150 + i * 80 + 700, 850, '#b8782a', 30)).join('') +
        Array.from({ length: 9 }, (_, i) => line(150 + i * 80 + 700, 150, 150 + i * 80, 850, '#e8b068', 30)).join('')) +
      circle(512, 512, 270, 'none', 'stroke="#b8782a" stroke-width="26"') +
      circle(512, 512, 70, '#c1272d') + circle(490, 490, 18, 'rgba(255,255,255,0.4)'),
  }),
});

// ---------- Pokemon: gems and elements from the subtitles ----------
const gem = (cx, cy, R, [hi, mid, lo, dk]) => {
  const A = [cx - 0.55 * R, cy - 0.6 * R], B = [cx + 0.55 * R, cy - 0.6 * R], C = [cx + R, cy - 0.1 * R], D = [cx, cy + R], E = [cx - R, cy - 0.1 * R];
  const L = [cx - 0.3 * R, cy - 0.1 * R], Rr = [cx + 0.3 * R, cy - 0.1 * R];
  return (
    poly([E, A, B, C, D], dk, 'stroke-linejoin="round" stroke-width="14" stroke="' + dk + '"') +
    poly([A, B, Rr, L], hi) + poly([E, A, L], mid) + poly([B, C, Rr], mid) +
    poly([E, L, D], lo) + poly([L, Rr, D], mid) + poly([Rr, C, D], lo)
  );
};
const flameShape = (cx, cy, s, outer, inner) =>
  g(`translate(${cx} ${cy}) scale(${s})`,
    path('M0.05,-1 C0.3,-0.55 0.95,-0.15 0.8,0.45 C0.7,0.9 0.3,1.05 0,1.05 C-0.3,1.05 -0.75,0.9 -0.8,0.45 C-0.85,0 -0.5,-0.2 -0.35,-0.55 C-0.2,-0.3 -0.12,-0.25 -0.05,-0.25 C0.2,-0.5 0.2,-0.8 0.05,-1Z', outer) +
    path('M0,0 C0.25,0.2 0.5,0.4 0.4,0.7 C0.32,0.95 0.1,1 0,1 C-0.1,1 -0.34,0.95 -0.4,0.7 C-0.46,0.45 -0.2,0.3 0,0Z', inner));
const leafShape = (cx, cy, s, rot, body, vein) =>
  g(`translate(${cx} ${cy}) rotate(${rot}) scale(${s})`,
    path('M0,-1 C0.85,-0.55 0.95,0.5 0,1 C-0.95,0.5 -0.85,-0.55 0,-1Z', body) +
    stroke('M0,-0.9 L0,1.25', vein, 0.05) + stroke('M0,-0.3 L0.45,-0.55 M0,0.1 L0.55,-0.15 M0,0.5 L0.4,0.3 M0,-0.3 L-0.45,-0.55 M0,0.1 L-0.55,-0.15 M0,0.5 L-0.4,0.3', vein, 0.04));

Object.assign(designs, {
  pokemonruby: () => ({
    bg: '#3b1c32',
    body: shadow(512, 840, 250) + gem(512, 500, 300, ['#ff6b9a', '#e0115f', '#a60b45', '#6e0630']) + sparkle(250, 270, 56) + sparkle(790, 210, 40) + sparkle(800, 640, 30),
  }),
  pokemonsapphire: () => ({
    bg: '#10244a',
    body: shadow(512, 840, 250) + gem(512, 500, 300, ['#7cc7ff', '#2d7fe0', '#1a54a8', '#0f336b']) + sparkle(250, 270, 56) + sparkle(790, 210, 40) + sparkle(800, 640, 30),
  }),
  pokemonemerald: () => ({
    bg: '#0f3d2e',
    body: shadow(512, 840, 250) + gem(512, 500, 300, ['#8ef0b4', '#2ebd6b', '#1c8a4c', '#0e5a30']) + sparkle(250, 270, 56) + sparkle(790, 210, 40) + sparkle(800, 640, 30),
  }),
  pokemonfirered: () => ({
    bg: '#2b1b17',
    body: shadow(512, 850, 230) + flameShape(512, 480, 340, '#e8412c', '#ffc93c') + circle(512, 560, 60, 'rgba(255,255,255,0.0)') + sparkle(250, 300, 40, '#ffb347') + sparkle(790, 260, 32, '#ffb347'),
  }),
  pokemonleafgreen: () => ({
    bg: '#12372a',
    body: shadow(512, 860, 230) + leafShape(512, 480, 330, 28, '#4cc26a', '#1b6b3a') + leafShape(330, 640, 130, -50, '#2e9d52', '#1b6b3a') + sparkle(800, 260, 36, '#b7f5c8'),
  }),
});

// ---------- shared pieces for the platformer / physics-puzzle families ----------
const cloud = (cx, cy, s, fill = '#ffffff') =>
  g(`translate(${cx} ${cy}) scale(${s})`, circle(-60, 10, 50, fill) + circle(0, -14, 66, fill) + circle(64, 10, 50, fill) + rect(-110, 10, 220, 50, fill, 25));
const coin = (cx, cy, r) =>
  circle(cx, cy, r, '#e0a800') + circle(cx, cy, r * 0.84, '#ffd23f') + rect(cx - r * 0.12, cy - r * 0.5, r * 0.24, r, '#e0a800', r * 0.12);
function brickWall(x, y, cols, rows, s, base = '#c8502a', mortar = '#7a2d12') {
  let out = '';
  for (let r = 0; r < rows; r++) {
    const off = r % 2 ? s / 2 : 0;
    for (let c = -1; c < cols + 1; c++) {
      const bx = x + c * s + off;
      if (bx < x - 0.1 || bx + s > x + cols * s + 0.1) continue;
      out += rect(bx, y + r * s * 0.5, s, s * 0.5, base, 0, `stroke="${mortar}" stroke-width="${s * 0.05}"`);
    }
  }
  return out;
}
const sneaker = (cx, cy, s, upper, accent) =>
  g(`translate(${cx} ${cy}) scale(${s})`,
    rect(-310, 120, 640, 74, '#f4f4f0', 37) + rect(-290, 150, 600, 20, 'rgba(0,0,0,0.15)', 10) +
    path('M-290,130 L-290,-40 Q-290,-100 -230,-100 L-90,-100 Q-40,10 110,10 Q330,10 330,130 Z', upper) +
    path('M-10,-60 Q30,40 150,40 L330,60 L330,90 L-290,90 L-290,40 Z', accent, 'opacity="0.55"') +
    [0, 1, 2].map((i) => line(-190 + i * 58, -86 + i * 18, -118 + i * 58, -56 + i * 18, '#ffffff', 14)).join(''));
const slingshot = (cx, cy, s) =>
  g(`translate(${cx} ${cy}) scale(${s})`,
    path('M-14,320 L-14,60 Q-14,10 -70,-50 L-110,-150 L-60,-160 L-20,-80 L0,-60 L20,-80 L60,-160 L110,-150 L70,-50 Q14,10 14,60 L14,320 Z', '#8b5a2b') +
    stroke('M-84,-150 L84,-150', '#2a1a10', 14) + circle(0, -150, 36, '#e5383b'));
const plank = (x, y, w, h) =>
  rect(x, y, w, h, '#c68b59', 8, 'stroke="#8b5a2b" stroke-width="8"') +
  [0.3, 0.6].map((f) => line(x + w * 0.1, y + h * f, x + w * 0.9, y + h * f, '#a86f3d', 6)).join('');
const duck = (cx, cy, s, body = '#ffd23f', beak = '#ff8c1a') =>
  g(`translate(${cx} ${cy}) scale(${s})`,
    ellipse(0, 90, 200, 140, body) + ellipse(60, 120, 90, 70, 'rgba(0,0,0,0.12)') +
    circle(-70, -90, 100, body) + poly([[-150, -90], [-250, -60], [-150, -20]], beak) + circle(-96, -112, 14, '#1b1b24') +
    path('M60,40 Q180,10 200,100 Q120,130 60,40Z', 'rgba(0,0,0,0.14)'));
const roundBird = (cx, cy, s, body, belly, beak = '#ffb703') =>
  g(`translate(${cx} ${cy}) scale(${s})`,
    circle(0, 0, 150, body) + ellipse(20, 60, 100, 70, belly) + circle(60, -50, 44, '#ffffff') + circle(72, -50, 20, '#1b1b24') +
    poly([[120, -10], [220, 10], [120, 50]], beak) + path('M-130,10 Q-60,-70 20,10 Q-60,60 -130,10Z', 'rgba(0,0,0,0.2)'));
const pillar = (x, y, w, h, c = '#7a8794') => rect(x, y, w, h, c, 14) + rect(x - 14, y, w + 28, 50, c, 12) + rect(x + 10, y + 60, 14, h - 80, 'rgba(255,255,255,0.18)', 6);
const num = (str, cx, cy, h, fill) => number(str, cx, cy, h * 0.55, h, h * 0.15, h * 0.17, fill);

// ---------- Sonic ----------
const sonic = (n, bg, upper, accent) => () => ({
  bg,
  body:
    [[170, 400, 240], [120, 470, 300], [190, 540, 230]].map(([x, y, l]) => line(x, y, x + l, y, '#ffffff', 16, 'stroke-opacity="0.55"')).join('') +
    shadow(560, 810, 330) + sneaker(580, 560, 0.95, upper, accent) +
    num(n, 760, 240, 190, '#ffd23f'),
});
Object.assign(designs, {
  'sonic/advance1': sonic('1', '#0b3a8c', '#22b8cf', '#ffffff'),
  'sonic/advance2': sonic('2', '#14532d', '#2d6cdf', '#ffffff'),
  'sonic/advance3': sonic('3', '#5a189a', '#22b8cf', '#ffffff'),
  'sonic/genesis': sonic('16', '#1b1b24', '#2d6cdf', '#ffd23f'),
});

// ---------- the Mario-family platformer games: bricks, coins, clouds (no characters) ----------
/** An inset ground slab, not a full-bleed band: keeps the edges one flat color. */
const ground = (y, c) => rect(70, y, 884, Math.min(1024 - y - 70, 160), c, 44);
Object.assign(designs, {
  mario: () => ({
    bg: '#4aa3df',
    body:
      cloud(250, 250, 1.1) + cloud(780, 190, 0.8) +
      path('M60,700 Q260,430 460,700 Z', '#4cc26a') + path('M560,700 Q720,520 880,700 Z', '#3ba558') +
      brickWall(312, 380, 4, 4, 100) + coin(512, 270, 62) + coin(362, 330, 40) +
      brickWall(100, 700, 8, 4, 100, '#b5651d', '#6d3b0e'),
  }),
  mariobros: () => ({
    bg: '#14213d',
    body:
      brickWall(130, 340, 7, 2, 110, '#2d6cdf', '#16337a') + brickWall(130, 600, 7, 2, 110, '#2d6cdf', '#16337a') +
      coin(300, 250, 56) + coin(512, 250, 56) + coin(724, 250, 56) + coin(420, 510, 56) + coin(620, 510, 56) +
      brickWall(130, 820, 7, 1, 110, '#c8502a', '#7a2d12'),
  }),
  sm64: () => ({
    bg: '#7ec8e3',
    body:
      cloud(230, 250, 1) + cloud(800, 200, 0.7) +
      poly([[182, 660], [512, 840], [512, 912], [182, 732]], '#3f3d99') + poly([[842, 660], [512, 840], [512, 912], [842, 732]], '#2f2d78') + poly([[182, 660], [512, 480], [842, 660], [512, 840]], '#5e60ce') +
      num('64', 512, 520, 300, '#ffd23f') + sparkle(250, 480, 40, '#fff6c2') + sparkle(800, 440, 32, '#fff6c2'),
  }),
  sm64html: () => ({
    bg: '#ffd166',
    body:
      cloud(260, 220, 0.9, '#fff7e0') +
      poly([[182, 660], [512, 840], [512, 912], [182, 732]], '#9c3d1b') + poly([[842, 660], [512, 840], [512, 912], [842, 732]], '#7a2d12') + poly([[182, 660], [512, 480], [842, 660], [512, 840]], '#c8502a') +
      num('64', 512, 520, 300, '#ffffff') + sparkle(800, 300, 36, '#ffffff'),
  }),
  supersizedmariobros: () => ({
    bg: '#2b9348',
    body:
      brickWall(262, 262, 5, 10, 100, '#c8502a', '#7a2d12') +
      [[150, 150, 225], [874, 150, 315], [150, 874, 135], [874, 874, 45]].map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, poly([[0, -50], [70, 10], [28, 10], [28, 70], [-28, 70], [-28, 10], [-70, 10]], '#ffd23f'))).join('') +
      coin(512, 150, 40),
  }),
  jellymario: () => ({
    bg: '#264653',
    body:
      shadow(512, 780, 300) + brickWall(212, 740, 6, 4, 100, '#c8502a', '#7a2d12') +
      path('M312,740 Q282,520 340,430 Q400,330 512,336 Q630,330 690,430 Q744,520 712,740 Z', 'rgba(110,231,183,0.88)') +
      path('M352,700 Q336,540 384,470 Q430,400 512,396', 'none', 'stroke="rgba(255,255,255,0.5)" stroke-width="22" stroke-linecap="round"') +
      circle(450, 560, 26, 'rgba(255,255,255,0.35)'),
  }),
  unfairmario: () => ({
    bg: '#3d405b',
    body:
      brickWall(212, 250, 6, 2, 100, '#c8502a', '#7a2d12') + coin(512, 190, 48) +
      Array.from({ length: 6 }, (_, i) => poly([[222 + i * 96, 800], [270 + i * 96, 640], [318 + i * 96, 800]], '#e5e5e5', 'stroke="#9aa0a6" stroke-width="8" stroke-linejoin="round"')).join('') +
      rect(212, 800, 600, 60, '#6d3b0e', 8) +
      g('translate(512 520)', poly([[0, -90], [80, 60], [-80, 60]], '#ffd23f', 'stroke="#c99a00" stroke-width="10" stroke-linejoin="round"') + rect(-10, -38, 20, 56, INK, 8) + circle(0, 38, 11, INK)),
  }),
});

// ---------- Angry Birds family: slingshot, wooden blocks, planets (no birds) ----------
const tower = (x, base) =>
  plank(x, base - 120, 50, 120) + plank(x + 160, base - 120, 50, 120) + plank(x - 10, base - 160, 230, 40) +
  plank(x + 40, base - 280, 50, 120) + plank(x + 120, base - 280, 50, 120) + poly([[x - 10, base - 280], [x + 100, base - 360], [x + 220, base - 280]], '#e5383b', 'stroke="#a4161a" stroke-width="8" stroke-linejoin="round"');
Object.assign(designs, {
  angrybirds: () => ({
    bg: '#8ecae6',
    body: cloud(250, 200, 0.9) + ground(780, '#5bb450') + rect(70, 780, 884, 22, '#3f8f3a', 11) + slingshot(250, 560, 0.9) + tower(600, 780) +
      stroke('M290 440 Q430 250 590 420', '#ffffff', 14, 'stroke-dasharray="1 38"'),
  }),
  angrybirds2: () => ({
    bg: '#ffb4a2',
    body: ground(790, '#6a994e') + slingshot(210, 570, 0.85) + tower(500, 790) + tower(735, 790) +
      stroke('M250 420 Q420 150 600 380', '#ffffff', 14, 'stroke-dasharray="1 38"') + num('2', 160, 220, 180, '#ffffff'),
  }),
  angrybirdsgocrazy: () => ({
    bg: '#ff9f1c',
    body:
      [[110, 420, 230], [80, 500, 280], [130, 580, 210]].map(([x, y, l]) => line(x, y, x + l, y, '#ffffff', 16, 'stroke-opacity="0.6"')).join('') +
      shadow(560, 780, 330) +
      path('M300,640 L300,520 Q300,470 360,460 L520,450 L600,360 L720,360 L760,470 Q830,490 830,560 L830,640 Z', '#d62839') +
      path('M560,460 L626,390 L700,390 L730,460 Z', '#bde0fe') + rect(330, 560, 480, 28, '#a4161a', 12) +
      wheel(400, 650, 90, '#16181d', '#ffd23f') + wheel(720, 650, 90, '#16181d', '#ffd23f') + line(820, 520, 880, 470, '#16181d', 16),
  }),
  angrybirdsrio: () => ({
    bg: '#06d6a0',
    body:
      circle(770, 260, 110, '#ffd23f') + circle(770, 260, 150, 'none', 'stroke="#ffe27a" stroke-width="14"') +
      [-78, -40, 0, 40, 78].map((a, i) => leafShape2(512, 640, a, 520 - Math.abs(a) * 1.2, ['#1b9c4a', '#2dbf62', '#157a3a', '#2dbf62', '#1b9c4a'][i])).join('') +
      rect(494, 620, 36, 260, '#8b5a2b', 12) + circle(512, 640, 40, '#6d3b0e'),
  }),
  angrybirdsspace: () => ({
    bg: '#14123a',
    body:
      [[150, 150], [300, 260], [820, 150], [880, 400], [200, 520], [700, 820], [120, 760], [900, 640]].map(([x, y], i) => sparkle(x, y, 16 + (i % 3) * 8, '#ffffff')).join('') +
      circle(660, 440, 200, '#7b2cbf') + circle(600, 380, 60, 'rgba(255,255,255,0.14)') + ellipse(660, 440, 330, 62, 'none', 'stroke="#ffd166" stroke-width="22" transform="rotate(-20 660 440)"') +
      circle(260, 330, 54, '#c8ccd2') + slingshot(250, 760, 0.62) + stroke('M280 640 Q330 520 430 470', '#ffffff', 12, 'stroke-dasharray="1 34"'),
  }),
  badpiggies: () => ({
    bg: '#9bc4e2',
    body:
      cloud(230, 240, 0.9) + ground(780, '#6a994e') +
      stroke('M120 700 Q300 640 460 560', '#ffffff', 12, 'stroke-dasharray="1 34"') +
      rect(360, 470, 300, 240, '#c68b59', 14, 'stroke="#8b5a2b" stroke-width="12"') +
      line(360, 470, 660, 710, '#a86f3d', 12) + line(660, 470, 360, 710, '#a86f3d', 12) +
      wheel(420, 730, 74, '#2b2b33', '#c8ccd2') + wheel(610, 730, 74, '#2b2b33', '#c8ccd2') +
      rect(498, 390, 24, 90, '#6b6f78', 8) + [0, 60, 120, 180].map((a) => ellipse(510, 384, 120, 14, '#e5383b', `transform="rotate(${a} 510 384)"`)).join('') +
      balloon(780, 330, 90, '#2d6cdf', '#1d4ba3'),
  }),
});
function leafShape2(cx, cy, rot, len, fill) {
  return g(`translate(${cx} ${cy}) rotate(${rot})`, path(`M0,0 C${len * 0.2},${-len * 0.35} ${len * 0.12},${-len * 0.8} 0,${-len} C${-len * 0.12},${-len * 0.8} ${-len * 0.2},${-len * 0.35} 0,0Z`, fill));
}

// ---------- Bloons TD (plain balloons and a dart), Duck Life (rubber duck), Flappy (round bird) ----------
const dart = (cx, cy, rot, s = 1) =>
  g(`translate(${cx} ${cy}) rotate(${rot}) scale(${s})`,
    rect(-12, -150, 24, 230, '#c8ccd2', 8) + poly([[0, -230], [28, -140], [-28, -140]], '#ffd23f', 'stroke="#d4a62a" stroke-width="6" stroke-linejoin="round"') +
    poly([[0, 80], [60, 140], [14, 140]], '#e5383b') + poly([[0, 80], [-60, 140], [-14, 140]], '#e5383b'));
const bloons = (n, bg, cols) => () => ({
  bg,
  body:
    balloon(350, 430, 120, cols[0][0], cols[0][1]) + balloon(630, 400, 110, cols[1][0], cols[1][1]) + balloon(500, 590, 100, cols[2][0], cols[2][1]) +
    dart(790, 560, 40, 0.95) + num(n, 200, 190, 150, '#ffffff'),
});
Object.assign(designs, {
  'bt/bloons': bloons('1', '#7ec8e3', [['#e63946', '#a4161a'], ['#2d6cdf', '#1d4ba3'], ['#52b788', '#2d6a4f']]),
  'bt/bloons2': bloons('2', '#f4a261', [['#ffd23f', '#d4a62a'], ['#9b5de5', '#6a3aa8'], ['#e63946', '#a4161a']]),
  'bt/bloons3': bloons('3', '#2a9d8f', [['#ff8fb1', '#d65a82'], ['#ffd23f', '#d4a62a'], ['#2d6cdf', '#1d4ba3']]),
  'bt/bloons4': bloons('4', '#5a189a', [['#52b788', '#2d6a4f'], ['#e63946', '#a4161a'], ['#ffd23f', '#d4a62a']]),
  'bt/bloons5': bloons('5', '#1d3557', [['#ff9f1c', '#c77700'], ['#4cc9f0', '#2a8bb0'], ['#ef476f', '#b02a4c']]),
});

const waves = (y, c, n = 6) => Array.from({ length: n }, (_, i) => stroke(`M${120 + i * 150},${y} q37,-26 75,0 t75,0`, c, 12)).join('');
Object.assign(designs, {
  ducklife: () => ({
    bg: '#3a86ff',
    body: shadow(520, 840, 300) + waves(800, 'rgba(255,255,255,0.55)', 5) + duck(540, 520, 1.05) + circle(780, 300, 70, '#ffd23f') + circle(780, 300, 100, 'none', 'stroke="#ffe27a" stroke-width="10"'),
  }),
  ducklife4: () => ({
    bg: '#2a9d8f',
    body:
      shadow(520, 840, 300) + duck(540, 540, 1) +
      g('translate(760 260)', line(0, -130, 0, 130, '#f1faee', 16) + poly([[0, -130], [150, -80], [0, -30]], '#e63946')) +
      num('4', 230, 230, 170, '#ffffff'),
  }),
  ducklife5: () => ({
    bg: '#7b2cbf',
    body:
      shadow(520, 860, 300) + duck(540, 540, 1) +
      g('translate(780 250)', circle(0, 0, 80, '#ffd23f') + circle(0, 0, 56, '#e0a800') + star(0, 0, 40, '#ffd23f') + poly([[-50, -70], [-90, -170], [-30, -170], [0, -90]], '#e5383b') + poly([[50, -70], [90, -170], [30, -170], [0, -90]], '#2d6cdf')) +
      num('5', 230, 230, 170, '#ffffff'),
  }),
  flappybirdhtml: () => ({
    bg: '#5ec3f0',
    body:
      cloud(230, 230, 0.9) + pillar(700, 100, 130, 300) + pillar(700, 640, 130, 300) + stroke('M130 700 Q260 560 360 600', '#ffffff', 12, 'stroke-dasharray="1 34"') +
      roundBird(430, 520, 1.05, '#ff7b54', '#ffe5d0'),
  }),
  flappybirdswf: () => ({
    bg: '#ff9aa2',
    body:
      cloud(780, 220, 0.8, '#ffe5ec') + pillar(210, 120, 130, 260, '#6d597a') + pillar(210, 640, 130, 300, '#6d597a') + stroke('M420 690 Q560 560 620 600', '#ffffff', 12, 'stroke-dasharray="1 34"') +
      g('scale(-1 1) translate(-1024 0)', roundBird(330, 520, 1.05, '#4cc9f0', '#e0f7ff')),
  }),
});

// ---------- heist / escape series (generic vault, bars, gem, airship, searchlight) ----------
const qmark = (cx, cy, s, fill) =>
  g(`translate(${cx} ${cy}) scale(${s})`, stroke('M-80,-100 C-80,-200 90,-200 90,-90 C90,-20 0,-20 0,50', fill, 46, 'stroke-linecap="round"') + circle(0, 128, 28, fill));
Object.assign(designs, {
  breakingthebank: () => ({
    bg: '#5f0f40',
    body:
      shadow(512, 850, 320) +
      circle(512, 500, 330, '#6c7a89') + circle(512, 500, 290, '#8d99ae') + circle(512, 500, 230, '#6c7a89') +
      Array.from({ length: 12 }, (_, i) => circle(...pt(512, 500, 310, i * 30), 12, '#4a5568')).join('') +
      circle(512, 500, 160, '#a7b1c2') + circle(512, 500, 100, '#4a5568') + circle(512, 500, 50, '#8d99ae') +
      Array.from({ length: 8 }, (_, i) => line(...pt(512, 500, 56, i * 45), ...pt(512, 500, 150, i * 45), '#4a5568', 16)).join('') +
      rect(760, 470, 120, 60, '#4a5568', 14) + circle(790, 500, 24, '#ffd23f'),
  }),
  escapingtheprison: () => ({
    bg: '#3d405b',
    body:
      rect(232, 192, 560, 600, '#14213d', 24) + circle(640, 350, 80, '#f4f1de') + circle(610, 330, 80, '#14213d') + sparkle(380, 300, 28) + sparkle(420, 500, 18) +
      [0, 1, 2, 3, 4].map((i) => rect(272 + i * 108, 172, 36, 640, '#9aa5b1', 18)).join('') + rect(212, 280, 600, 36, '#7d8996', 14) + rect(212, 640, 600, 36, '#7d8996', 14) +
      g('translate(720 780) rotate(-30)', circle(-110, 0, 64, '#ffd23f') + circle(-110, 0, 30, '#3d405b') + rect(-60, -16, 220, 32, '#ffd23f', 10) + rect(90, 0, 28, 56, '#ffd23f', 6) + rect(40, 0, 28, 44, '#ffd23f', 6)),
  }),
  diamond: () => ({
    bg: '#14213d',
    body:
      [[300, 200], [500, 160], [700, 200]].map(([x, y]) => line(x, y, 512, 560, '#ff4d6d', 5, 'stroke-opacity="0.65"')).join('') +
      shadow(512, 850, 250) + gem(512, 520, 300, ['#e0fbff', '#9be7ff', '#5ac8fa', '#2a8bb0']) + sparkle(250, 280, 56) + sparkle(800, 240, 40) + sparkle(790, 700, 30),
  }),
  infiltratingtheairship: () => ({
    bg: '#a8dadc',
    body:
      cloud(230, 800, 1, '#f1faee') + cloud(800, 250, 0.9, '#f1faee') + cloud(250, 220, 0.7, '#f1faee') +
      poly([[180, 400], [100, 290], [260, 360]], '#6c7a89') + poly([[180, 470], [100, 580], [260, 510]], '#6c7a89') +
      ellipse(520, 440, 360, 160, '#b0b7c3') + path('M200,440 Q520,330 840,440', 'none', 'stroke="#e5383b" stroke-width="30"') +
      ellipse(470, 380, 160, 28, 'rgba(255,255,255,0.35)') +
      rect(380, 596, 280, 80, '#6c7a89', 20) + [0, 1, 2, 3].map((i) => rect(402 + i * 62, 614, 40, 34, '#bde0fe', 8)).join('') +
      line(420, 590, 420, 560, '#6c7a89', 14) + line(620, 590, 620, 560, '#6c7a89', 14) +
      g('translate(880 440)', [0, 90].map((a) => ellipse(0, 0, 60, 10, '#3a3a40', `transform="rotate(${a})"`)).join('')),
  }),
  fleeingthecomplex: () => ({
    bg: '#1d1d2b',
    body:
      circle(840, 190, 70, '#f4f1de') + circle(812, 172, 70, '#1d1d2b') +
      poly([[350, 320], [150, 120], [100, 420]], 'rgba(255,230,120,0.28)') + poly([[350, 320], [860, 580], [790, 760]], 'rgba(255,230,120,0.2)') +
      rect(320, 300, 380, 520, '#3d405b', 10) + rect(300, 280, 420, 40, '#4a4e69', 10) +
      Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, c) => rect(360 + c * 110, 360 + r * 100, 70, 60, (r * 3 + c) % 4 === 1 ? '#ffd166' : '#1d1d2b', 8)).join('')).join('') +
      rect(440, 720, 140, 100, '#1d1d2b', 8) + rect(333, 230, 20, 50, '#6c7a89', 6) + circle(343, 222, 26, '#ffe066') +
      Array.from({ length: 9 }, (_, i) => rect(110 + i * 100, 790, 14, 100, '#7d8996', 6)).join('') + rect(100, 810, 810, 14, '#7d8996', 6),
  }),
});

// ---------- The World's Hardest Game: a square among orbiting circles ----------
const hard = (n, bg, ring) => () => {
  let b = '';
  for (let k = 0; k < n; k++) {
    const r = (340 * (k + 1)) / n;
    b += circle(512, 540, r, 'none', `stroke="${ring}" stroke-opacity="0.55" stroke-width="8"`);
    for (let i = 0; i < 4 + k * 3; i++) b += circle(...pt(512, 540, r, i * (360 / (4 + k * 3)) + k * 20), 32, '#4cc9f0');
  }
  return { bg, body: b + rect(447, 475, 130, 130, '#ffd23f', 18, 'stroke="#c99a00" stroke-width="10"') + num(String(n), 165, 165, 140, '#ffffff') };
};
Object.assign(designs, {
  hardgame: hard(1, '#2d3047', '#a8b3c7'),
  hardgame2: hard(2, '#3a0ca3', '#c6b8ff'),
  hardgame3: hard(3, '#0b525b', '#9bd4da'),
  hardgame4: hard(4, '#6a040f', '#f4a6a6'),
});

// ---------- Impossible Quiz ----------
Object.assign(designs, {
  impossiblequiz: () => ({
    bg: '#7209b7',
    body:
      circle(512, 512, 330, '#f8f4ff') + circle(512, 512, 330, 'none', 'stroke="#ffd23f" stroke-width="30" stroke-dasharray="26 18"') +
      circle(512, 512, 270, '#e9ddff') + qmark(512, 480, 1.25, '#e5383b'),
  }),
  impossiblequiz2: () => ({
    bg: '#f72585',
    body:
      rect(212, 200, 600, 630, '#fff5f9', 40) + qmark(512, 400, 1.05, '#7209b7') +
      [0, 1].map((r) => [0, 1].map((c) => rect(262 + c * 250, 610 + r * 90, 220, 66, ['#4cc9f0', '#ffd23f', '#80ed99', '#ff9f1c'][r * 2 + c], 20)).join('')).join('') +
      num('2', 902, 120, 130, '#ffffff'),
  }),
  impossiblequizbook: () => ({
    bg: '#3a0ca3',
    body:
      shadow(512, 840, 380) +
      path('M512,260 Q360,200 170,250 L170,770 Q360,720 512,780Z', '#f8f4ff') + path('M512,260 Q664,200 854,250 L854,770 Q664,720 512,780Z', '#e4dcff') +
      path('M512,260 L512,780', 'none', 'stroke="#9d8fd9" stroke-width="10"') + path('M150,260 L150,790 L512,810 L874,790 L874,260', 'none', 'stroke="#e5383b" stroke-width="26" stroke-linejoin="round"') +
      qmark(340, 500, 0.85, '#e5383b') + [0, 1, 2, 3, 4].map((i) => line(580, 380 + i * 70, 800, 372 + i * 70, '#9d8fd9', 14)).join(''),
  }),
});

// ---------- Riddle School / Transfer: school lockers ----------
const locker = (x, y, w, h, c, dark) =>
  rect(x, y, w, h, c, 16) + rect(x + 12, y + 12, w - 24, h - 24, 'none', 10, `stroke="${dark}" stroke-width="8"`) +
  [0, 1, 2, 3].map((i) => rect(x + w * 0.22, y + 44 + i * 28, w * 0.56, 12, dark, 6)).join('') + rect(x + w * 0.38, y + h * 0.55, w * 0.24, 16, '#d9dde3', 8) + circle(x + w * 0.5, y + h * 0.74, 12, '#d9dde3');
const riddle = (n, bg, c, d) => () => ({
  bg,
  body: shadow(512, 850, 330) + locker(212, 300, 180, 530, c, d) + locker(422, 300, 180, 530, c, d) + locker(632, 300, 180, 530, c, d) +
    num(n, 512, 170, 150, '#ffffff'),
});
Object.assign(designs, {
  'riddle/riddleschool': riddle('1', '#264653', '#2a9d8f', '#1d6f65'),
  'riddle/riddleschool2': riddle('2', '#6a040f', '#d00000', '#9d0208'),
  'riddle/riddleschool3': riddle('3', '#3c096c', '#7b2cbf', '#5a189a'),
  'riddle/riddleschool4': riddle('4', '#14532d', '#40916c', '#2d6a4f'),
  'riddle/riddleschool5': riddle('5', '#1d3557', '#457b9d', '#2e5d7e'),
  'riddle/riddletransfer1': () => ({
    bg: '#9c6644',
    body: shadow(512, 830, 330) + locker(150, 260, 200, 540, '#ddb892', '#b08968') + locker(674, 260, 200, 540, '#ddb892', '#b08968') +
      stroke('M400 400 Q512 300 624 400', '#ffffff', 28) + poly([[640, 410], [590, 410], [620, 360]], '#ffffff') + stroke('M624 660 Q512 760 400 660', '#ffffff', 28) + poly([[384, 650], [434, 650], [404, 700]], '#ffffff') +
      num('1', 512, 530, 130, '#ffffff'),
  }),
  'riddle/riddletransfer2': () => ({
    bg: '#073b4c',
    body: shadow(512, 830, 330) + locker(150, 260, 200, 540, '#06d6a0', '#049c75') + locker(674, 260, 200, 540, '#06d6a0', '#049c75') +
      stroke('M400 400 Q512 300 624 400', '#ffd166', 28) + poly([[640, 410], [590, 410], [620, 360]], '#ffd166') + stroke('M624 660 Q512 760 400 660', '#ffd166', 28) + poly([[384, 650], [434, 650], [404, 700]], '#ffd166') +
      num('2', 512, 530, 130, '#ffd166'),
  }),
});

// ---------- Run: a tunnel with a floor and a gap ----------
const tunnel = (n, bg, a, b, floor, extra = '') => () => {
  let sq = '';
  for (let k = 0; k < 7; k++) {
    const s = 820 * Math.pow(0.74, k);
    sq += rect(512 - s / 2, 470 - s / 2, s, s, k % 2 ? a : b, s * 0.06);
  }
  const fl = (y) => [512 - (20 + (y - 520) * 0.43), y];
  return {
    bg,
    body: sq +
      poly([[347, 880], [677, 880], [532, 520], [492, 520]], floor) +
      [0.25, 0.5, 0.75].map((f) => { const y = 520 + (880 - 520) * f * f * 1.0; const w = 20 + (y - 520) * 0.43; return line(512 - w, y, 512 + w, y, 'rgba(0,0,0,0.35)', 10); }).join('') +
      (() => { const y1 = 520 + 360 * 0.36, y2 = 520 + 360 * 0.62; const w1 = 20 + (y1 - 520) * 0.43, w2 = 20 + (y2 - 520) * 0.43; return poly([[512 - w1, y1], [512 + w1, y1], [512 + w2, y2], [512 - w2, y2]], b); })() + extra,
  };
};
Object.assign(designs, {
  'run/run': tunnel(1, '#3d2c5e', '#6a4c93', '#4a3470', '#f2cc8f'),
  'run/run2': tunnel(2, '#10002b', '#3c096c', '#240046', '#c77dff', num('2', 820, 190, 170, '#ffffff')),
  'run/run3': tunnel(3, '#012a36', '#065a60', '#0b3c49', '#9be7ff', num('3', 820, 190, 170, '#ffffff') + [[180, 200], [300, 130], [860, 420], [150, 560]].map(([x, y]) => sparkle(x, y, 18)).join('')),
});

// ---------- batch 4: single games, generic imagery from each title ----------
const dino = (cx, cy, s, fill, flip = false) =>
  g(`translate(${cx} ${cy}) scale(${flip ? -s : s} ${s})`,
    path('M-170,40 L-300,100 L-170,-20Z', fill) + ellipse(-30, 20, 170, 110, fill) + path('M60,-20 Q90,-170 150,-170 L240,-160 Q270,-150 250,-110 L170,-100 Q140,-30 110,20Z', fill) +
    circle(190, -135, 14, '#ffffff') + circle(194, -135, 7, INK) + rect(-70, 100, 40, 90, fill, 12) + rect(30, 100, 40, 90, fill, 12) + rect(-80, 175, 70, 22, fill, 11) + rect(20, 175, 70, 22, fill, 11) +
    path('M70,10 L120,30 L100,60Z', fill));
const glyph = (i, cx, cy) => {
  const k = i % 6;
  const w = '#ffffff';
  return [circle(cx, cy, 44, w), rect(cx - 40, cy - 40, 80, 80, w, 8), poly([[cx, cy - 48], [cx + 48, cy + 40], [cx - 48, cy + 40]], w), star(cx, cy, 52, w), line(cx - 40, cy - 40, cx + 40, cy + 40, w, 22) + line(cx + 40, cy - 40, cx - 40, cy + 40, w, 22), circle(cx, cy, 44, 'none', `stroke="${w}" stroke-width="20"`)][k];
};
Object.assign(designs, {
  '12minibattles': () => ({
    bg: '#1b1b3a',
    body: Array.from({ length: 12 }, (_, i) => {
      const x = 102 + (i % 4) * 210, y = 207 + Math.floor(i / 4) * 210;
      return rect(x, y, 190, 190, ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#9b5de5', '#f78c6b'][(i * 5) % 6], 24) + glyph(i, x + 95, y + 95);
    }).join(''),
  }),
  '2playerdinorun': () => ({
    bg: '#fff1d6',
    body: rect(110, 790, 804, 14, '#b08968', 7) + [[250, 840], [420, 835], [640, 842], [800, 838]].map(([x, y]) => rect(x, y, 60, 10, '#b08968', 5)).join('') +
      dino(330, 560, 0.95, '#ef6f3b') + dino(700, 560, 0.95, '#2a9d8f', true) + sparkle(512, 330, 40, '#ffd23f'),
  }),
  '3dash': () => {
    // A glowing 3D cube leaping over spikes on a perspective track.
    const edge = (x1, y1, x2, y2) => line(x1, y1, x2, y2, '#3bf4a6', 12);
    const spike = (cx, y, w) => poly([[cx - w, y], [cx, y - w * 1.6], [cx + w, y]], '#ff4d6d', 'stroke="#ffd6df" stroke-width="4" stroke-linejoin="round"');
    return {
      bg: '#0b132b',
      body:
        poly([[300, 880], [724, 880], [560, 500], [464, 500]], '#16213e') +
        [0.2, 0.42, 0.62, 0.8].map((f) => { const y = 500 + 380 * f * f * 1.1, w = 48 + (y - 500) * 0.55; return line(512 - w, y, 512 + w, y, 'rgba(59,244,166,0.35)', 6); }).join('') +
        edge(300, 880, 464, 500) + edge(724, 880, 560, 500) +
        [[560, 800], [750, 870]].map(() => '').join('') +
        spike(560, 790, 44) + spike(610, 790, 44) + spike(486, 640, 26) + spike(522, 640, 26) +
        stroke('M330 760 Q380 380 470 430', '#3bf4a6', 10, 'stroke-dasharray="1 30"') +
        circle(512, 360, 170, 'rgba(59,244,166,0.10)') + circle(512, 360, 120, 'rgba(59,244,166,0.14)') +
        g('rotate(-8 512 360)', cube(512, 345, 125, '#7df9ff', '#2fb6d6', '#1b86a6') + poly([[512, 220], [621, 283], [512, 345], [403, 283]], 'rgba(255,255,255,0.18)')) +
        num('3', 190, 190, 170, '#3bf4a6'),
    };
  },
  amongus: () => ({
    bg: '#0c1021',
    body: [[160, 180], [880, 220], [220, 780], [850, 760], [520, 140]].map(([x, y], i) => sparkle(x, y, 18 + (i % 2) * 8)).join('') +
      [[320, 560, 400, 540], [560, 540, 430, 220]].map(() => '').join('') +
      line(512, 470, 270, 330, '#ff4d4d', 10, 'stroke-opacity="0.55"') + line(512, 470, 760, 330, '#ff4d4d', 10, 'stroke-opacity="0.55"') + line(512, 470, 512, 190, '#ff4d4d', 10, 'stroke-opacity="0.55"') +
      rect(312, 740, 400, 70, '#4a4e69', 16) + path('M342,740 Q342,470 512,470 Q682,470 682,740Z', '#e5383b') + path('M382,740 Q382,520 450,500', 'none', 'stroke="rgba(255,255,255,0.45)" stroke-width="22" stroke-linecap="round"') + rect(432, 700, 160, 40, '#c1272d', 10),
  }),
  baldi: () => ({
    bg: '#5c4033',
    body: rect(142, 222, 740, 480, '#c68b59', 22) + rect(180, 258, 664, 408, '#2f6b4f', 10) + stroke('M240 360 Q320 320 400 370 T560 350', '#f4f1de', 12) + stroke('M240 460 H520 M240 540 H430', '#f4f1de', 12) +
      rect(142, 690, 740, 30, '#a86f3d', 10) + g('translate(760 600) rotate(-14)', rect(-170, -26, 340, 52, '#ffd23f', 6) + Array.from({ length: 12 }, (_, i) => line(-150 + i * 27, -26, -150 + i * 27, i % 3 === 0 ? 6 : -6, '#a37b00', 6)).join('')) +
      circle(260, 780, 72, '#e63946') + line(260, 712, 276, 680, '#6b4226', 10) + ellipse(300, 686, 30, 14, '#52b788', 'transform="rotate(-25 300 686)"'),
  }),
  bfdia5b: () => ({
    bg: '#bde0fe',
    body: cloud(220, 240, 0.9) + cloud(800, 200, 0.7) + circle(790, 420, 70, '#ffd23f') +
      path('M222,560 Q512,500 802,560 Q760,760 512,860 Q264,760 222,560Z', '#8b5a2b') + ellipse(512, 560, 290, 70, '#52b788') +
      rect(498, 340, 28, 230, '#8b5a2b', 12) + [-70, -30, 10, 50, 90].map((a, i) => leafShape2(512, 350, a, 190, i % 2 ? '#2dbf62' : '#1b9c4a')).join(''),
  }),
  bigflappytowertinysquare: () => ({
    bg: '#8ecae6',
    body: cloud(220, 210, 0.8) + ground(850, '#6a994e') +
      [[200, 780, '#ef476f'], [180, 690, '#ffd166'], [160, 600, '#06d6a0'], [140, 510, '#118ab2'], [120, 420, '#9b5de5']].map(([w, y, c], i) => rect(512 - w, y, w * 2, 86, c, 14)).join('') +
      rect(472, 340, 80, 80, '#ff6b9d', 12, 'stroke="#c9184a" stroke-width="8"') + poly([[512, 130], [570, 220], [454, 220]], '#ffffff') + stroke('M512 230 V300', '#ffffff', 16),
  }),
  blocktown: () => {
    // A night street in a big city: skyline with lit windows, a road, a car with its lights on.
    const towers = (list, fill, lit) =>
      list.map(([x, top, w], b) => {
        let out = rect(x, top, w, 720 - top, fill, 6);
        if (lit) for (let r = 0; top + 26 + r * 46 < 690; r++) for (let c = 0; 16 + c * 36 + 20 <= w - 6; c++) {
          if ((r * 7 + c * 3 + b) % 3 !== 0) out += rect(x + 16 + c * 36, top + 26 + r * 46, 20, 26, '#ffd98a', 3);
        }
        return out;
      }).join('');
    return {
      bg: '#1f1b3d',
      body:
        circle(790, 230, 74, '#f4f1de') + circle(760, 212, 70, '#1f1b3d') +
        towers([[140, 470, 110], [255, 360, 100], [362, 520, 120], [490, 410, 110], [612, 490, 120], [736, 350, 100], [840, 440, 70]], '#2f2a5a', false) +
        towers([[165, 560, 120], [318, 470, 130], [478, 590, 112], [620, 500, 140], [776, 570, 118]], '#463f8f', true) +
        rect(110, 715, 804, 150, '#15131f', 22) + [0, 1, 2, 3, 4, 5].map((i) => rect(150 + i * 130, 800, 70, 14, '#f1f1ee', 7)).join('') + rect(110, 706, 804, 14, '#5b5594', 7) +
        rect(168, 360, 14, 350, '#8d99ae', 6) + rect(168, 356, 70, 14, '#8d99ae', 6) + circle(238, 380, 20, '#ffe066') + poly([[214, 394], [262, 394], [296, 706], [180, 706]], 'rgba(255,224,102,0.10)') +
        poly([[640, 760], [900, 700], [900, 830], [640, 790]], 'rgba(255,224,102,0.20)') +
        rect(330, 716, 330, 76, '#ef476f', 30) + poly([[400, 720], [446, 650], [572, 650], [612, 720]], '#ef476f') + poly([[420, 716], [456, 664], [506, 664], [506, 716]], '#bde0fe') + poly([[518, 716], [518, 664], [566, 664], [596, 716]], '#bde0fe') +
        rect(640, 740, 26, 20, '#ffe066', 8) + rect(326, 744, 18, 20, '#ff4d4d', 6) + wheel(404, 800, 44) + wheel(588, 800, 44),
    };
  },
  bondtown: () => ({
    bg: '#ffd6e0',
    body: shadow(512, 870, 300) +
      g('translate(650 480) rotate(14)', heart(0, 0, 235, '#9b5de5')) +
      g('translate(395 575) rotate(-12)', heart(0, 0, 268, '#ff4d6d')) +
      ellipse(300, 440, 46, 30, 'rgba(255,255,255,0.45)', 'transform="rotate(-35 300 440)"') + ellipse(560, 390, 34, 22, 'rgba(255,255,255,0.4)', 'transform="rotate(-20 560 390)"') +
      path('M650,150 H850 Q900,150 900,200 V290 Q900,340 850,340 H780 L740,400 L742,340 H650 Q600,340 600,290 V200 Q600,150 650,150Z', '#ffffff', 'stroke="#ff8fab" stroke-width="10"') +
      [680, 750, 820].map((x) => circle(x, 245, 17, '#ff4d6d')).join('') +
      sparkle(180, 230, 44, '#ffffff') + sparkle(880, 700, 36, '#ffffff') + sparkle(230, 780, 26, '#ffffff'),
  }),
  castelwarsmodern: () => ({
    bg: '#5c80bc',
    body: cloud(220, 210, 0.8) + ground(800, '#4f8a4b') +
      rect(380, 480, 264, 320, '#9aa5b1', 6) + [380, 458, 536, 590].map((x) => rect(x, 440, 54, 50, '#9aa5b1', 4)).join('') + path('M452,800 L452,690 Q512,630 572,690 L572,800Z', '#3d2c1e') +
      rect(210, 330, 170, 470, '#aab4c0', 6) + rect(644, 330, 170, 470, '#aab4c0', 6) +
      [210, 270, 330].map((x) => rect(x, 290, 50, 50, '#aab4c0', 4)).join('') + [644, 704, 764].map((x) => rect(x, 290, 50, 50, '#aab4c0', 4)).join('') +
      [[295, 440], [729, 440]].map(([x, y]) => rect(x - 18, y, 36, 80, '#2a2d34', 14)).join('') +
      line(295, 290, 295, 160, '#6b4226', 12) + poly([[295, 160], [390, 190], [295, 220]], '#e5383b') + line(729, 290, 729, 160, '#6b4226', 12) + poly([[729, 160], [824, 190], [729, 220]], '#ffd23f'),
  }),
  crazycattle3d: () => ({
    bg: '#6a994e',
    body: shadow(512, 860, 280) +
      path('M260,330 L130,250 Q110,330 190,400Z', '#f4f1de') + path('M764,330 L894,250 Q914,330 834,400Z', '#f4f1de') +
      path('M330,230 Q300,110 230,120 Q250,200 300,270Z', '#e8d5a8') + path('M694,230 Q724,110 794,120 Q774,200 724,270Z', '#e8d5a8') +
      path('M300,230 Q512,150 724,230 Q790,540 650,720 L374,720 Q234,540 300,230Z', '#fafaf5') + path('M330,260 Q420,230 470,300 Q440,400 350,380Z', '#2b2d42') + path('M700,420 Q760,360 740,300 Q650,280 620,360 Q630,440 700,420Z', '#2b2d42') +
      ellipse(512, 640, 190, 130, '#ffb3c1') + ellipse(440, 650, 26, 36, '#c1666b') + ellipse(584, 650, 26, 36, '#c1666b') + circle(420, 440, 30, INK) + circle(604, 440, 30, INK) + circle(430, 430, 10, '#fff') + circle(614, 430, 10, '#fff'),
  }),
  dontwhackyourboss: () => ({
    bg: '#335c67',
    body: shadow(512, 830, 320) + rect(402, 250, 220, 110, 'none', 40, 'stroke="#6b4226" stroke-width="40"') +
      rect(182, 330, 660, 440, '#8b5a2b', 40) + rect(182, 470, 660, 36, '#6b4226') + rect(462, 440, 100, 110, '#d9dde3', 14, 'stroke="#9aa0a6" stroke-width="8"') + circle(512, 495, 14, '#6b4226') +
      [[840, 210, 20], [880, 330, -10], [180, 220, -25]].map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, [0, 60, 120].map((r) => line(0, -52, 0, 52, '#e5383b', 18, `transform="rotate(${r})"`)).join(''))).join(''),
  }),
  doodlejump: () => ({
    bg: '#fff3b0',
    body: [[210, 770, 290], [520, 560, 290], [250, 350, 290]].map(([x, y, w]) => rect(x, y, w, 56, '#52b788', 28) + rect(x + 14, y + 8, w - 28, 14, 'rgba(255,255,255,0.3)', 7)).join('') +
      stroke('M640 560 l-30,-40 l60,-30 l-60,-30 l60,-30 l-30,-30', '#6b6f78', 14, 'stroke-linejoin="round"') + rect(590, 530, 100, 30, '#6b6f78', 8) +
      poly([[800, 250], [870, 340], [830, 340], [830, 470], [770, 470], [770, 340], [730, 340]], '#e63946') + sparkle(250, 190, 36, '#ff9f1c') + sparkle(820, 760, 28, '#ff9f1c'),
  }),
  doom: () => ({
    bg: '#2a0a0a',
    body: [[250, 860, 150], [512, 880, 210], [774, 860, 150]].map(([x, y, s]) => flameShape(x, y - s * 0.9, s, '#d62828', '#ff9f1c')).join('') +
      circle(512, 440, 230, 'none', 'stroke="#f1f1ee" stroke-width="20"') + circle(512, 440, 36, '#e63946') +
      [[512, 160, 512, 280], [512, 600, 512, 720], [232, 440, 352, 440], [672, 440, 792, 440]].map(([a, b, c, d]) => line(a, b, c, d, '#f1f1ee', 20)).join(''),
  }),
  dunedash: () => ({
    bg: '#f4a261',
    body: circle(740, 320, 130, '#fff3b0') + circle(740, 320, 175, 'none', 'stroke="#ffe8a3" stroke-width="12"') +
      path('M90,640 Q300,430 520,620 Q700,760 934,560 L934,934 L90,934Z', '#e76f51') + path('M90,760 Q330,600 560,740 Q760,860 934,730 L934,934 L90,934Z', '#c1440e') +
      [0, 1, 2, 3].map((i) => line(180 + i * 100, 820 - i * 14, 230 + i * 100, 806 - i * 14, '#fff3b0', 16)).join(''),
  }),
  feedthehead: () => ({
    bg: '#5e60ce',
    body: shadow(512, 880, 260) + circle(512, 600, 270, '#ffcc99') + circle(420, 530, 34, '#fff') + circle(604, 530, 34, '#fff') + circle(430, 535, 16, INK) + circle(614, 535, 16, INK) +
      ellipse(512, 690, 150, 110, '#7a1f3d') + ellipse(512, 735, 90, 50, '#e5707e') + circle(512, 150, 66, '#e63946') + line(512, 90, 530, 60, '#6b4226', 12) + circle(300, 280, 54, '#d9972f') + circle(740, 300, 50, '#52b788') +
      [[512, 230], [300, 360], [740, 380]].map(([x, y]) => stroke(`M${x},${y} v40`, '#ffffff', 8, 'stroke-opacity="0.4"')).join(''),
  }),
});

// ---------- batch 4b ----------
const cartridge = (cx, cy, s, body) =>
  g(`translate(${cx} ${cy}) scale(${s})`, rect(-150, -190, 300, 380, body, 26) + rect(-110, -150, 220, 150, 'rgba(0,0,0,0.25)', 14) + rect(-90, 110, 180, 40, 'rgba(0,0,0,0.25)', 10) + rect(-120, 190, 240, 30, '#c9a227', 6));
Object.assign(designs, {
  flightsim: () => ({
    bg: '#3a86ff',
    body: cloud(220, 240, 0.9, '#e8f1ff') + cloud(800, 780, 1, '#e8f1ff') + stroke('M130 820 Q260 680 380 660', '#ffffff', 12, 'stroke-dasharray="1 34"') +
      g('translate(560 480) rotate(-38)',
        poly([[0, -330], [38, -180], [38, 120], [0, 300], [-38, 120], [-38, -180]], '#f4f4f0') + poly([[38, -30], [380, 120], [380, 190], [38, 90]], '#dfe3ea') + poly([[-38, -30], [-380, 120], [-380, 190], [-38, 90]], '#dfe3ea') +
        poly([[38, 220], [140, 290], [140, 320], [38, 290]], '#dfe3ea') + poly([[-38, 220], [-140, 290], [-140, 320], [-38, 290]], '#dfe3ea') + ellipse(0, -200, 20, 60, '#4cc9f0') + rect(-9, -330, 18, 70, '#e5383b', 9)),
  }),
  flow: () => ({
    bg: '#06142e',
    body: [[200, 250, 8], [820, 300, 12], [250, 800, 10], [850, 760, 7], [600, 200, 6], [140, 520, 9]].map(([x, y, r]) => circle(x, y, r, '#4cc9f0', 'opacity="0.5"')).join('') +
      Array.from({ length: 16 }, (_, i) => {
        const t = i / 15, x = 160 + t * 700, y = 520 + Math.sin(t * Math.PI * 2.2) * 210, r = 90 - t * 55;
        return circle(x, y, r * 1.5, 'rgba(76,201,240,0.12)') + circle(x, y, r, `hsl(${190 + t * 130} 90% ${62 - t * 10}%)`);
      }).join('') + circle(172, 520, 20, '#fff'),
  }),
  fnae: () => ({
    bg: '#0b0b1a',
    body: [[160, 180], [320, 120], [870, 200], [800, 420], [200, 520], [880, 780]].map(([x, y], i) => sparkle(x, y, 14 + (i % 3) * 8)).join('') +
      circle(660, 330, 190, '#f4f1de') + circle(590, 290, 170, '#0b0b1a') +
      poly([[200, 860], [330, 560], [520, 640]], 'rgba(255,230,120,0.30)') + circle(210, 850, 30, '#ffe066') + rect(160, 840, 90, 40, '#3d405b', 10, 'transform="rotate(-25 210 850)"') +
      rect(260, 800, 600, 90, '#1b1b2f', 12),
  }),
  fnaf: () => ({
    bg: '#1b0a0a',
    body: rect(262, 330, 500, 500, '#2b1414', 16) + rect(302, 370, 420, 460, '#0e0606', 8) + rect(332, 420, 360, 140, '#1c0d0d', 8) + rect(380, 450, 80, 80, '#ffe066', 6) + rect(564, 450, 80, 80, '#ffe066', 6) +
      circle(512, 210, 130, '#f4f1de') + circle(512, 210, 112, '#fffdf7') + [0, 90, 180, 270].map((a) => line(...pt(512, 210, 92, a), ...pt(512, 210, 106, a), '#2b1414', 8)).join('') + line(512, 210, 512, 130, '#2b1414', 12) + line(512, 210, 590, 210, '#2b1414', 12) + circle(512, 210, 10, '#c1272d') +
      circle(690, 600, 22, '#e63946') + rect(676, 616, 28, 90, '#4a4e69', 8),
  }),
  fnf: () => ({
    bg: '#1a1a2e',
    body: rect(462, 150, 100, 150, '#6b6f78', 40) + circle(512, 210, 100, '#c8ccd2') + Array.from({ length: 5 }, (_, i) => line(430, 160 + i * 28, 594, 160 + i * 28, '#8d99ae', 6)).join('') + rect(496, 300, 32, 150, '#4a4e69', 8) + stroke('M390 330 Q390 440 512 440 Q634 440 634 330', '#9aa5b1', 20) +
      [[150, '#c77dff', 180], [372, '#4cc9f0', 90], [594, '#80ed99', 0], [816, '#ff4d6d', -90]].map(([x, c, a]) => g(`translate(${x + 40} 700) rotate(${180 - a + 0})`, rect(-95, -95, 190, 190, 'rgba(255,255,255,0.08)', 30) + poly([[0, -75], [80, 5], [32, 5], [32, 75], [-32, 75], [-32, 5], [-80, 5]], c, 'stroke="#ffffff" stroke-width="10" stroke-linejoin="round"'))).join(''),
  }),
  fruitninja: () => ({
    bg: '#264653',
    body: shadow(512, 860, 330) +
      g('translate(430 560) rotate(-30)', path('M-260,0 A260,260 0 0 0 260,0 Z', '#2d6a4f') + path('M-235,0 A235,235 0 0 0 235,0 Z', '#f1faee') + path('M-215,0 A215,215 0 0 0 215,0 Z', '#e63946') + [[-100, 90], [0, 130], [100, 90], [-50, 40], [60, 50]].map(([x, y]) => ellipse(x, y, 11, 20, INK)).join('')) +
      g('translate(600 440) rotate(-30)', path('M-260,0 A260,260 0 0 1 260,0 Z', '#2d6a4f') + path('M-235,0 A235,235 0 0 1 235,0 Z', '#f1faee') + path('M-215,0 A215,215 0 0 1 215,0 Z', '#e63946') + [[-100, -90], [0, -130], [100, -90], [-50, -40], [60, -50]].map(([x, y]) => ellipse(x, y, 11, 20, INK)).join('')) +
      poly([[130, 780], [900, 210], [940, 250], [190, 840]], 'rgba(255,255,255,0.0)') + line(150, 800, 900, 230, '#ffffff', 12, 'stroke-opacity="0.9"') + circle(780, 720, 20, '#ff6b7a') + circle(850, 640, 14, '#ff6b7a') + circle(250, 280, 16, '#ff6b7a'),
  }),
  geometrydash: () => ({
    bg: '#0b132b',
    body: rect(110, 760, 804, 60, '#1c2541', 8) + rect(110, 752, 804, 10, '#3bf4a6', 4) +
      [[620, 752], [700, 752]].map(([x, y]) => poly([[x, y], [x + 40, y - 120], [x + 80, y]], '#ff4d6d', 'stroke="#ffffff" stroke-width="8" stroke-linejoin="round"')).join('') +
      stroke('M200 740 Q340 400 470 560', '#3bf4a6', 10, 'stroke-dasharray="1 30"') + g('translate(310 330) rotate(-18)', rect(-90, -90, 180, 180, '#4cc9f0', 14, 'stroke="#ffffff" stroke-width="12"') + rect(-50, -50, 100, 100, 'none', 8, 'stroke="#ffffff" stroke-width="10"')),
  }),
  gettingoverit: () => ({
    bg: '#3d405b',
    body: cloud(220, 230, 0.8, '#6b6f94') + poly([[110, 860], [400, 360], [520, 520], [660, 250], [914, 860]], '#8d99ae') + poly([[660, 250], [740, 420], [640, 440], [600, 340]], '#f1f1ee') + poly([[400, 360], [450, 450], [380, 450]], '#f1f1ee') +
      line(660, 250, 660, 130, '#f1f1ee', 12) + poly([[660, 130], [760, 160], [660, 190]], '#e63946') +
      g('translate(380 700) rotate(-35)', rect(-18, -190, 36, 380, '#8b5a2b', 12) + rect(-80, -250, 160, 90, '#6b6f78', 14)),
  }),
  gopherkart: () => ({
    bg: '#8d6e63',
    body: skid('M180 900 C300 720 460 700 560 520', '#6d4c41') + skid('M290 920 C410 760 570 740 670 560', '#6d4c41') +
      ellipse(250, 330, 150, 70, '#4e342e') + ellipse(250, 310, 120, 52, '#2d1e1a') + path('M120,330 Q250,200 380,330Z', '#a1887f') +
      g('translate(630 480) rotate(-30) scale(1.3)', [[-70, -90], [70, -90], [-80, 100], [80, 100]].map(([x, y]) => rect(x - 24, y - 40, 48, 80, '#16181d', 14)).join('') + rect(-70, -150, 140, 320, '#2a9d8f', 40) + circle(0, 20, 54, '#264653') + rect(-50, -140, 100, 22, '#f4f1de', 8) + circle(0, -10, 24, '#f1faee')),
  }),
  happywheels: () => ({
    bg: '#4a4e69',
    body: poly([[110, 840], [914, 840], [914, 640], [640, 760], [110, 760]], '#6c757d') + line(110, 760, 640, 760, '#adb5bd', 10) +
      Array.from({ length: 9 }, (_, i) => poly([[250 + i * 50, 840], [275 + i * 50, 790], [300 + i * 50, 840]], '#e5e5e5')).join('') +
      circle(560, 470, 250, '#16181d') + circle(560, 470, 190, '#e5383b') + circle(560, 470, 130, '#16181d') + Array.from({ length: 8 }, (_, i) => line(...pt(560, 470, 40, i * 45), ...pt(560, 470, 190, i * 45), '#adb5bd', 16)).join('') + circle(560, 470, 46, '#ffd23f') +
      Array.from({ length: 12 }, (_, i) => poly([pt(560, 470, 250, i * 30 - 8), pt(560, 470, 320, i * 30), pt(560, 470, 250, i * 30 + 8)], '#d9dde3')).join(''),
  }),
  highwayriderextreme: () => ({
    bg: '#ff7b00',
    body: [[110, 400, 250], [90, 480, 300], [140, 560, 220]].map(([x, y, l]) => line(x, y, x + l, y, '#ffffff', 16, 'stroke-opacity="0.6"')).join('') + rect(110, 790, 804, 26, '#3a3a40', 13) +
      shadow(560, 800, 320) + wheel(340, 660, 130) + wheel(740, 660, 130) +
      path('M340,660 L470,470 L590,470 L660,560 L740,660', 'none', 'stroke="#2b2d42" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"') +
      path('M440,470 Q520,380 640,420 L640,500 L460,520Z', '#d62828') + rect(480, 520, 150, 80, '#3a3a40', 16) + stroke('M690 520 L740 440 L800 430', '#2b2d42', 20) + rect(480, 430, 150, 60, '#1b1b24', 20),
  }),
  hillclimb: () => ({
    bg: '#a8dadc',
    body: cloud(230, 220, 0.9, '#f1faee') + poly([[0, 860], [0, 760], [300, 740], [620, 560], [1024, 380], [1024, 860]].map(([x, y]) => [Math.max(60, Math.min(964, x)), y]), '#6a994e') +
      coin(250, 640, 40) + coin(380, 590, 40) +
      g('translate(560 470) rotate(-28)', rect(-190, -70, 380, 110, '#ef476f', 28) + path('M-90,-70 L-50,-150 L90,-150 L130,-70Z', '#ef476f') + path('M-60,-72 L-30,-135 L40,-135 L40,-72Z', '#bde0fe') + wheel(-120, 70, 80, '#16181d', '#c8ccd2') + wheel(125, 70, 80, '#16181d', '#c8ccd2')),
  }),
  idonteven: () => ({
    bg: '#ff9f1c',
    body: shadow(512, 830, 320) + path('M212,250 H812 Q862,250 862,300 V590 Q862,640 812,640 H560 L430,780 L440,640 H212 Q162,640 162,590 V300 Q162,250 212,250Z', '#fff7e6') +
      [350, 512, 674].map((x) => circle(x, 445, 40, '#2b2d42')).join(''),
  }),
  idontevenknow: () => ({
    bg: '#06d6a0',
    body: shadow(512, 830, 320) + path('M212,250 H812 Q862,250 862,300 V590 Q862,640 812,640 H560 L430,780 L440,640 H212 Q162,640 162,590 V300 Q162,250 212,250Z', '#f1fffb') +
      qmark(512, 410, 0.8, '#073b4c'),
  }),
  jacksmith: () => ({
    bg: '#3a2f2f',
    body: [[250, 300, 30], [330, 220, 22], [760, 260, 26], [830, 360, 18], [690, 180, 16]].map(([x, y, r]) => sparkle(x, y, r, '#ffa62b')).join('') +
      shadow(512, 880, 330) + rect(380, 700, 270, 150, '#2b2b33', 14) + rect(330, 840, 370, 40, '#1b1b22', 10) +
      path('M200,420 L330,420 Q420,420 420,470 L420,700 L620,700 L620,560 Q620,480 700,480 L860,480 L860,420 L830,380 L180,380Z', '#4a4e5c') +
      path('M230,430 L830,430 L830,470 L230,470Z', 'rgba(255,255,255,0.14)') +
      g('translate(690 340) rotate(25) scale(0.82)', rect(-16, -240, 32, 330, '#8b5a2b', 12) + rect(-100, -300, 200, 100, '#adb5bd', 16)),
  }),
  'jetpack-joyride': () => ({
    bg: '#3a506b',
    body: coin(180, 250, 46) + coin(840, 330, 46) + coin(220, 760, 40) + coin(800, 760, 40) +
      [[390, '#e5383b'], [634, '#2d6cdf']].map(([x, c]) => rect(x - 90, 200, 180, 440, c, 90) + rect(x - 90, 280, 180, 30, 'rgba(255,255,255,0.35)') + rect(x - 60, 640, 120, 50, '#4a4e5c', 12) + flameShape(x, 760, 110, '#ff9f1c', '#ffe066')).join('') +
      rect(380, 360, 264, 40, '#2b2d42', 10) + rect(380, 470, 264, 40, '#2b2d42', 10),
  }),
});

// ---------- batch 5a ----------
const pix = (rows, x0, y0, size, fill) =>
  rows.map((row, r) => [...row].map((ch, c) => (ch === 'X' ? rect(x0 + c * size, y0 + r * size, size + 1, size + 1, fill) : '')).join('')).join('');
const cube = (cx, cy, s, top, left, right) =>
  poly([[cx, cy - s], [cx + s * 0.87, cy - s * 0.5], [cx, cy], [cx - s * 0.87, cy - s * 0.5]], top) +
  poly([[cx - s * 0.87, cy - s * 0.5], [cx, cy], [cx, cy + s], [cx - s * 0.87, cy + s * 0.5]], left) +
  poly([[cx + s * 0.87, cy - s * 0.5], [cx, cy], [cx, cy + s], [cx + s * 0.87, cy + s * 0.5]], right);
const gloveShape = () =>
  path('M-170,-60 Q-170,-250 20,-250 Q210,-250 210,-70 L210,60 Q210,150 130,160 L-60,170 Q-140,170 -170,100Z', '#e5383b') +
  path('M-170,-20 Q-250,-30 -240,60 Q-230,130 -150,120Z', '#c1272d') + rect(-90, 160, 280, 110, '#f1f1ee', 20) + rect(-90, 160, 280, 26, '#d9dde3', 10) +
  path('M-60,-170 Q20,-230 130,-190', 'none', 'stroke="rgba(255,255,255,0.35)" stroke-width="26" stroke-linecap="round"');
Object.assign(designs, {
  minecraft: () => ({
    bg: '#7ec8e3',
    body: shadow(512, 860, 330) + cube(400, 560, 190, '#8d99ae', '#6c7a89', '#566574') + cube(640, 650, 150, '#b08968', '#8b6a4d', '#6f553d') + cube(330, 330, 110, '#a3b18a', '#798a63', '#5d6c4a') +
      g('translate(690 330) rotate(35)', rect(-14, -60, 28, 420, '#8b5a2b', 10) + path('M-210,-60 Q0,-210 210,-60 L170,-20 Q0,-130 -170,-20Z', '#adb5bd', 'stroke="#6c757d" stroke-width="8" stroke-linejoin="round"')),
  }),
  onechance: () => ({
    bg: '#0b0f2a',
    body: [[200, 220], [830, 300], [160, 700], [880, 760]].map(([x, y], i) => sparkle(x, y, 16 + (i % 2) * 8)).join('') +
      rect(292, 170, 440, 40, '#c9a227', 12) + rect(292, 814, 440, 40, '#c9a227', 12) +
      path('M322,210 L702,210 Q702,360 580,470 Q520,512 580,554 Q702,664 702,814 L322,814 Q322,664 444,554 Q504,512 444,470 Q322,360 322,210Z', 'rgba(190,220,255,0.28)', 'stroke="#bde0fe" stroke-width="14" stroke-linejoin="round"') +
      path('M372,250 L652,250 Q640,330 560,400 L464,400 Q384,330 372,250Z', '#ffd166') + path('M360,810 Q512,640 664,810Z', '#ffd166') + line(512, 400, 512, 640, '#ffd166', 8) + circle(512, 560, 20, '#fff6c2') + circle(512, 560, 46, 'rgba(255,246,194,0.25)'),
  }),
  orangeroulette: () => ({
    bg: '#264653',
    body: shadow(512, 880, 330) + circle(512, 512, 370, '#f4a261') + circle(512, 512, 340, '#fff3e0') + circle(512, 512, 320, '#ff9f1c') +
      Array.from({ length: 10 }, (_, i) => line(...pt(512, 512, 30, i * 36), ...pt(512, 512, 320, i * 36), '#fff3e0', 14)).join('') +
      Array.from({ length: 10 }, (_, i) => circle(...pt(512, 512, 200, i * 36 + 18), 38, '#ffb84d')).join('') + circle(512, 512, 34, '#fff3e0') + circle(...pt(512, 512, 270, -30), 22, '#ffffff'),
  }),
  pacman: () => ({
    bg: '#00001a',
    body: rect(172, 212, 680, 560, 'none', 90, 'stroke="#2d6cdf" stroke-width="24"') + rect(262, 300, 270, 64, 'none', 30, 'stroke="#2d6cdf" stroke-width="20"') + rect(610, 290, 140, 230, 'none', 40, 'stroke="#2d6cdf" stroke-width="20"') +
      rect(262, 450, 250, 64, 'none', 30, 'stroke="#2d6cdf" stroke-width="20"') + rect(400, 600, 350, 64, 'none', 30, 'stroke="#2d6cdf" stroke-width="20"') +
      [[230, 410], [320, 410], [410, 410], [560, 410], [560, 500], [560, 590], [580, 700], [490, 700], [320, 700], [230, 700], [800, 330], [800, 450], [800, 570], [800, 690]].map(([x, y]) => circle(x, y, 11, '#ffe9a8')).join('') +
      line(420, 870, 470, 760, '#2f8f3a', 10) + line(560, 870, 510, 760, '#2f8f3a', 10) + circle(400, 890, 46, '#e5383b') + circle(580, 890, 46, '#e5383b') + circle(388, 876, 12, 'rgba(255,255,255,0.4)'),
  }),
  pants: () => ({
    bg: '#4cc9f0',
    body: shadow(512, 860, 320) + rect(360, 180, 340, 240, '#f4f4f0', 30) + rect(330, 150, 400, 56, '#e0e3e8', 20) + rect(640, 230, 40, 70, '#adb5bd', 14) +
      path('M200,440 H760 Q760,640 620,700 L620,820 H400 L400,700 Q200,640 200,440Z', '#f4f4f0') + rect(180, 410, 600, 56, '#e0e3e8', 26) + ellipse(480, 500, 250, 40, '#8ecae6') +
      rect(800, 620, 120, 160, '#fff', 20, 'stroke="#c9ced6" stroke-width="10"') + circle(860, 700, 36, 'none', 'stroke="#c9ced6" stroke-width="12"'),
  }),
  pico: () => ({
    bg: '#ffd166',
    body: shadow(512, 860, 380) + rect(182, 420, 660, 430, '#c8502a', 16) + rect(182, 420, 660, 40, '#7a2d12') + poly([[160, 420], [512, 250], [864, 420]], '#7a2d12') +
      rect(452, 170, 120, 130, '#c8502a', 10) + circle(512, 230, 40, '#f4f1de') + line(512, 230, 512, 205, INK, 8) + line(512, 230, 534, 236, INK, 8) + line(512, 170, 512, 110, '#6b4226', 10) + poly([[512, 110], [590, 134], [512, 158]], '#e5383b') +
      Array.from({ length: 3 }, (_, c) => rect(240 + c * 110, 500, 80, 100, '#bde0fe', 10)).join('') + Array.from({ length: 3 }, (_, c) => rect(580 + c * 80, 500, 60, 100, '#bde0fe', 10)).join('') + rect(452, 680, 120, 170, '#5c3a21', 10) +
      g('translate(800 720) rotate(40)', rect(-14, -150, 28, 260, '#ffd23f', 6) + poly([[-14, 110], [14, 110], [0, 150]], '#f1c58f') + rect(-14, -150, 28, 28, '#e5707e', 6)),
  }),
  portal: () => ({
    bg: '#0b0b2a',
    body: [[180, 250], [850, 200], [200, 780], [830, 800]].map(([x, y]) => sparkle(x, y, 16, '#9be7ff')).join('') +
      ellipse(512, 512, 250, 360, '#6c2bd9') + ellipse(512, 512, 205, 315, '#22d3ee') + ellipse(512, 512, 165, 275, '#0b0b2a') + ellipse(512, 512, 110, 205, '#6c2bd9', 'opacity="0.55"') + ellipse(512, 512, 60, 125, '#22d3ee', 'opacity="0.6"') +
      stroke('M512 160 C640 260 640 420 512 512 C384 604 384 764 512 864', '#ffffff', 10, 'stroke-opacity="0.45"') + ellipse(512, 512, 250, 360, 'none', 'stroke="#c4b5fd" stroke-width="12"'),
  }),
  punchout: () => ({
    bg: '#14213d',
    body: [250, 320, 390].map((y) => line(60, y, 964, y, ['#e5383b', '#f1f1ee', '#2d6cdf'][(y - 250) / 70], 22)).join('') + [110, 914].map((x) => rect(x - 18, 200, 36, 300, '#9aa5b1', 10)).join('') +
      shadow(512, 880, 300) + g('translate(512 550) scale(1.25) rotate(-12)', gloveShape()),
  }),
  pvz: () => ({
    bg: '#16324f',
    body: circle(780, 230, 100, '#f4f1de') + circle(740, 205, 100, '#16324f') + [[200, 210], [420, 140], [880, 420], [150, 480]].map(([x, y], i) => sparkle(x, y, 14 + (i % 2) * 8)).join('') + ground(780, '#2d6a4f') +
      path('M560,780 V500 Q560,420 640,420 Q720,420 720,500 V780Z', '#9aa5b1', 'stroke="#6c7a89" stroke-width="8"') + rect(624, 480, 32, 130, '#6c7a89', 6) + rect(590, 520, 100, 32, '#6c7a89', 6) +
      path('M230,640 H430 L400,800 H260Z', '#c8502a') + rect(215, 620, 230, 40, '#a8431f', 10) + stroke('M330 620 Q330 520 330 470', '#52b788', 22) + leafShape2(330, 500, -60, 170, '#40b576') + leafShape2(330, 500, 60, 170, '#2dbf62') + leafShape2(330, 470, 0, 120, '#80ed99'),
  }),
  shrekmyneighbor: () => ({
    bg: '#a7c957',
    body: cloud(230, 200, 0.8, '#f2f7e0') + clip(rect(70, 440, 884, 514, '#000', 70), path('M0,720 Q250,520 520,640 Q760,740 1024,600 L1024,1024 L0,1024Z', '#6a994e') + path('M0,820 Q300,700 600,800 Q820,860 1024,780 L1024,1024 L0,1024Z', '#386641')) +
      path('M330,720 L330,500 Q330,400 512,340 Q694,400 694,500 L694,720Z', '#8b5a2b') + path('M290,520 Q512,230 734,520 Q512,420 290,520Z', '#d4a24c') + rect(470, 580, 110, 140, '#3d2c1e', 50) + rect(590, 520, 60, 60, '#ffe066', 8) +
      Array.from({ length: 5 }, (_, i) => rect(110 + i * 58, 740, 30, 120, '#d9c7a0', 6)).join('') + rect(100, 770, 300, 22, '#d9c7a0', 6) +
      [[780, 860], [880, 820]].map(([x, y]) => ellipse(x, y, 60, 24, '#2d936c')).join(''),
  }),
  simpsons: () => ({
    bg: '#4cc9f0',
    body: shadow(512, 850, 400) + rect(262, 190, 330, 260, '#2b2d42', 30) + rect(284, 212, 250, 210, '#bde0fe', 16) + line(380, 190, 330, 120, '#2b2d42', 10) + line(470, 190, 520, 120, '#2b2d42', 10) + circle(560, 380, 14, '#ef476f') +
      rect(172, 540, 680, 240, '#e5383b', 60) + rect(132, 500, 150, 300, '#c1272d', 50) + rect(742, 500, 150, 300, '#c1272d', 50) + rect(262, 460, 500, 160, '#ef476f', 50) + line(512, 470, 512, 700, '#c1272d', 10) +
      circle(780, 330, 90, '#d98f50') + circle(780, 330, 76, '#ff7aa2') + circle(780, 330, 26, '#4cc9f0') + rect(770, 270, 30, 10, '#ffd23f', 5) + rect(722, 330, 30, 10, '#ffffff', 5),
  }),
  smashflash: () => ({
    bg: '#1b1b3a',
    body: poly(Array.from({ length: 24 }, (_, i) => pt(512, 440, i % 2 ? 130 : 290, -90 + i * 15)), '#ffd23f') + poly(Array.from({ length: 24 }, (_, i) => pt(512, 440, i % 2 ? 90 : 210, -90 + i * 15)), '#ff7b00') + circle(512, 440, 100, '#e5383b') +
      path('M162,760 L862,760 L800,840 L224,840Z', '#6c7a89') + rect(162, 740, 700, 30, '#9aa5b1', 10) + [[200, 600], [830, 260], [880, 640]].map(([x, y]) => sparkle(x, y, 28, '#ffffff')).join(''),
  }),
  spaceinvaders: () => ({
    bg: '#05050f',
    body: [[150, 170], [860, 250], [220, 480], [870, 560]].map(([x, y]) => rect(x, y, 14, 14, '#ffffff')).join('') +
      pix(['...XXXXX...', '..XXXXXXX..'], 182, 214, 60, '#4cc9f0') + pix(['.XXXXXXXXXXX.', 'XXXXXXXXXXXXX', '.XXXXXXXXXXX.'], 122, 334, 60, '#80ed99') +
      [0, 1, 2, 3, 4].map((i) => rect(182 + i * 120, 394, 36, 36, '#ffffff')).join('') +
      [[500, 560], [500, 620], [500, 680]].map(([x, y]) => rect(x, y, 24, 36, '#e5383b')).join('') +
      pix(['....X....', '...XXX...', '.XXXXXXX.', 'XXXXXXXXX'], 266, 740, 54, '#4cc9f0'),
  }),
});

// ---------- batch 5b ----------
const wedgeRing = (cx, cy, a0, a1, r0, r1, fill) => {
  const [x0, y0] = pt(cx, cy, r1, a0), [x1, y1] = pt(cx, cy, r1, a1), [x2, y2] = pt(cx, cy, r0, a1), [x3, y3] = pt(cx, cy, r0, a0);
  return path(`M${x0.toFixed(1)},${y0.toFixed(1)} A${r1},${r1} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} A${r0},${r0} 0 0 0 ${x3.toFixed(1)},${y3.toFixed(1)}Z`, fill);
};
const windowFrame = (x, y, w, h, title) =>
  rect(x, y, w, h, '#d9dde3', 18) + rect(x, y, w, 70, title, 18) + rect(x, y + 40, w, 30, title) + [0, 1, 2].map((i) => rect(x + w - 60 - i * 54, y + 18, 38, 34, ['#e5383b', '#ffd23f', '#9aa5b1'][2 - i], 8)).join('') +
  rect(x + 24, y + 96, w - 48, h - 120, '#f8f9fb', 8) + [0, 1, 2].map((i) => rect(x + 50, y + 130 + i * 44, (w - 100) * (1 - i * 0.2), 16, '#c9ced6', 8)).join('');
const cursor = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, path('M0,0 L0,150 L40,115 L70,180 L100,166 L70,102 L125,100Z', '#ffffff', 'stroke="#1b1b24" stroke-width="10" stroke-linejoin="round"'));
const ufo = (cx, cy, s, disc, dome, beam) =>
  g(`translate(${cx} ${cy}) scale(${s})`,
    (beam ? poly([[-90, 30], [90, 30], [230, 360], [-230, 360]], beam) : '') + ellipse(0, -30, 120, 90, dome) + ellipse(0, 20, 300, 70, disc) + ellipse(0, 40, 220, 30, 'rgba(0,0,0,0.2)') +
    [-190, -95, 0, 95, 190].map((x) => circle(x, 22, 14, '#fff6c2')).join(''));
const tet = (c, r, color) => { const x = 262 + c * 100, y = 170 + r * 100; return rect(x, y, 100, 100, color, 8, 'stroke="rgba(0,0,0,0.25)" stroke-width="6"') + rect(x + 12, y + 12, 76, 20, 'rgba(255,255,255,0.28)', 8); };
Object.assign(designs, {
  spongebobcrossword: () => ({
    bg: '#00b4d8',
    body: [[160, 760, 60], [230, 650, 36], [820, 200, 52], [760, 300, 28], [150, 220, 30]].map(([x, y, r]) => circle(x, y, r, 'rgba(255,255,255,0.22)', 'stroke="rgba(255,255,255,0.6)" stroke-width="6"')).join('') +
      Array.from({ length: 25 }, (_, i) => { const c = i % 5, r = Math.floor(i / 5); return rect(222 + c * 116, 202 + r * 116, 104, 104, [0, 4, 7, 9, 11, 13, 17, 20, 24].includes(i) ? '#14213d' : '#fff7e6', 10); }).join('') +
      [0, 1, 2].map((i) => rect(240 + i * 116, 220 + 232, 70, 16, '#9aa5b1', 6)).join('') +
      g('translate(790 760) rotate(40)', rect(-18, -200, 36, 330, '#ffd23f', 8) + poly([[-18, 130], [18, 130], [0, 180]], '#f1c58f') + poly([[-6, 160], [6, 160], [0, 180]], INK) + rect(-18, -200, 36, 36, '#ef476f', 8)),
  }),
  spongebobroulette: () => ({
    bg: '#0077b6',
    body: [[170, 160, 30], [850, 190, 40], [150, 850, 36]].map(([x, y, r]) => circle(x, y, r, 'rgba(255,255,255,0.2)', 'stroke="rgba(255,255,255,0.55)" stroke-width="6"')).join('') +
      circle(512, 512, 385, '#ff7f50') + circle(512, 512, 345, '#ffd6a5') + circle(512, 512, 336, '#023e8a') +
      Array.from({ length: 24 }, (_, i) => wedgeRing(512, 512, -90 + i * 15 - 7.5, -90 + (i + 1) * 15 - 7.5, 200, 330, i === 0 ? '#ffd23f' : i % 2 ? '#023e8a' : '#ff7f50')).join('') +
      circle(512, 512, 196, '#ff7f50') + circle(512, 512, 150, '#ffd6a5') + circle(512, 512, 120, '#0096c7') +
      [0, 90, 180, 270].map((a) => line(...pt(512, 512, 40, a + 45), ...pt(512, 512, 175, a + 45), '#ffd6a5', 16)).join('') + circle(512, 512, 42, '#ffd23f') + circle(...pt(512, 512, 270, 40), 24, '#ffffff'),
  }),
  subwaysurfers: () => ({
    bg: '#2b2d42',
    body: [[130, 200, 70], [892, 200, 70]].map(([x, y]) => '').join('') +
      [-1, 0, 1].map((k) => poly([[512 + k * 40 - 18, 400], [512 + k * 40 + 18, 400], [512 + k * 330 + 60, 900], [512 + k * 330 - 60, 900]], '#5c6275')).join('') +
      [-1, 0, 1].flatMap((k) => [-1, 1].map((e) => line(512 + k * 40 + e * 14, 400, 512 + k * 330 + e * 70, 900, '#b8c0cc', 10))).join('') +
      Array.from({ length: 5 }, (_, i) => { const y = 480 + i * i * 22 + i * 28, f = (y - 400) / 500; return line(512 - 40 - 330 * f * 0.6 - 60 * f, y, 512 + 40 + 330 * f * 0.6 + 60 * f, y, '#7a5c3a', 10 + i * 3); }).join('') +
      rect(412, 330, 200, 190, '#e63946', 28) + rect(432, 352, 160, 70, '#bde0fe', 14) + circle(456, 480, 18, '#ffe066') + circle(568, 480, 18, '#ffe066') + rect(472, 306, 80, 28, '#b3202a', 8) +
      poly([[456, 500], [350, 640], [570, 640]], 'rgba(255,224,102,0.16)') + poly([[568, 500], [450, 640], [690, 640]], 'rgba(255,224,102,0.16)'),
  }),
  survivalrace: () => ({
    bg: '#ff6b35',
    body: shadow(512, 880, 300) + rect(296, 150, 28, 720, '#f1f1ee', 12) +
      Array.from({ length: 12 }, (_, i) => rect(324 + (i % 4) * 100, 170 + Math.floor(i / 4) * 100, 100, 100, (i % 4 + Math.floor(i / 4)) % 2 ? '#1b1b24' : '#ffffff')).join('') +
      circle(660, 700, 150, '#f1f1ee') + circle(660, 700, 126, '#ffffff') + rect(640, 520, 40, 40, '#f1f1ee', 10) + line(660, 700, 660, 610, '#1b1b24', 14) + line(660, 700, 730, 740, '#e5383b', 14) + circle(660, 700, 14, '#1b1b24'),
  }),
  templerun2: () => ({
    bg: '#2d6a4f',
    body: [[200, 300], [820, 360], [260, 780], [800, 840]].map(([x, y]) => leafShape2(x, y, 20, 150, '#40916c')).join('') + circle(512, 200, 90, '#ffd166') +
      rect(212, 700, 600, 100, '#c9b79c', 10) + rect(272, 600, 480, 100, '#b9a888', 10) + rect(332, 500, 360, 100, '#c9b79c', 10) + rect(392, 400, 240, 100, '#b9a888', 10) + rect(452, 320, 120, 80, '#c9b79c', 10) +
      path('M472,800 V690 Q512,640 552,690 V800Z', '#1b1b24') + [[270, 600], [754, 600]].map(([x, y]) => flameShape(x, y - 50, 40, '#ff9f1c', '#ffe066')).join('') +
      path('M430,800 Q300,880 380,950 L650,950 Q730,880 594,800Z', '#e9d8a6'),
  }),
  tetralegends: () => ({
    bg: '#0b1d3a',
    body: rect(242, 150, 540, 740, '#102a54', 10, 'stroke="#4cc9f0" stroke-width="10"') +
      [[0, 6, '#22d3ee'], [1, 6, '#22d3ee'], [2, 6, '#22d3ee'], [3, 6, '#22d3ee'], [4, 6, '#ff9f1c'], [4, 5, '#ff9f1c'], [4, 4, '#ff9f1c'], [3, 4, '#ff9f1c'], [0, 5, '#c77dff'], [1, 5, '#c77dff'], [2, 5, '#c77dff'], [1, 4, '#c77dff'], [2, 4, '#ef476f'], [2, 3, '#ef476f'], [3, 3, '#ef476f'], [3, 2, '#ef476f']].map(([c, r, col]) => tet(c, r, col)).join('') +
      [[1, 0], [2, 0], [0, 1], [1, 1]].map(([c, r]) => tet(c, r, '#80ed99')).join(''),
  }),
  thevisitor: () => ({
    bg: '#10002b',
    body: [[160, 170], [860, 250], [200, 600], [880, 520]].map(([x, y], i) => sparkle(x, y, 14 + (i % 2) * 8)).join('') + ground(820, '#240046') +
      ufo(512, 330, 1, '#9aa5b1', '#9be7ff', 'rgba(224,251,100,0.35)') + path('M420,820 V700 L512,640 L604,700 V820Z', '#3c096c') + rect(494, 740, 36, 80, '#ffd166', 6) + rect(660, 790, 20, 50, '#240046'),
  }),
  thevisitorreturns: () => ({
    bg: '#003049',
    body: [[200, 170], [850, 220], [150, 560], [900, 640]].map(([x, y], i) => sparkle(x, y, 14 + (i % 2) * 8)).join('') +
      stroke('M200 780 C100 640 150 420 330 320', '#ffd166', 20) + poly([[310, 270], [380, 350], [290, 370]], '#ffd166') +
      ufo(600, 450, 1.05, '#c8ccd2', '#80ed99', null) + ground(840, '#00263a') + rect(700, 740, 200, 120, '#3a6ea5', 10) + poly([[690, 740], [800, 670], [910, 740]], '#1d3557'),
  }),
  thirtydollar: () => ({
    bg: '#264653',
    body: shadow(400, 860, 200) + rect(300, 160, 200, 60, '#c8ccd2', 24) + rect(310, 220, 180, 520, '#f4f4f0', 30, 'stroke="#c8ccd2" stroke-width="10"') +
      clip(rect(310, 220, 180, 520, '#000', 30), Array.from({ length: 9 }, (_, i) => poly([[300, 220 + i * 90], [500, 140 + i * 90], [500, 200 + i * 90], [300, 280 + i * 90]], i % 2 ? '#2d6cdf' : '#e5383b')).join('')) +
      rect(300, 730, 200, 60, '#c8ccd2', 24) +
      g('translate(700 540) rotate(20)', path('M-30,-250 L30,-250 L30,-60 Q30,0 0,30 Q-30,0 -30,-60Z', '#d9dde3', 'stroke="#8d99ae" stroke-width="8"') +
        g('rotate(40)', path('M-30,-250 L30,-250 L30,-60 Q30,0 0,30 Q-30,0 -30,-60Z', '#d9dde3', 'stroke="#8d99ae" stroke-width="8"')) +
        circle(-60, 190, 52, 'none', 'stroke="#e5383b" stroke-width="26"') + circle(120, 190, 52, 'none', 'stroke="#e5383b" stroke-width="26"') + line(-30, 150, 20, 20, '#8d99ae', 20) + line(80, 150, 20, 20, '#8d99ae', 20)),
  }),
  thumbfighter: () => ({
    bg: '#f77f00',
    body: shadow(512, 800, 380) +
      rect(70, 470, 450, 170, '#ffcc99', 85) + ellipse(440, 515, 62, 40, '#fff1e0') + rect(90, 585, 300, 20, 'rgba(0,0,0,0.08)', 10) +
      rect(504, 470, 450, 170, '#d9a273', 85) + ellipse(584, 515, 62, 40, '#f2dcc3') + rect(634, 585, 300, 20, 'rgba(0,0,0,0.08)', 10) +
      poly(Array.from({ length: 16 }, (_, i) => pt(512, 360, i % 2 ? 44 : 92, -90 + i * 22.5)), '#ffe066') + sparkle(330, 250, 30, '#fff') + sparkle(700, 250, 30, '#fff'),
  }),
  trafficrider: () => ({
    bg: '#3a3f47',
    body: [250, 774].map((x) => rect(x - 7, 120, 14, 784, '#f1f1f1', 4)).join('') + [400, 624].map((x) => Array.from({ length: 5 }, (_, i) => rect(x - 9, 130 + i * 160, 18, 90, '#f1f1f1', 5)).join('')).join('') +
      car(337, 300, 0, 0.72, '#4cc9f0', '#ffffff') + car(686, 400, 0, 0.72, '#ffd23f', '#1b1b24') +
      g('translate(512 700)', rect(-22, -230, 44, 460, '#e5383b', 22) + ellipse(0, -30, 46, 110, '#c1272d') + rect(-130, -190, 260, 26, '#1b1b24', 13) + rect(-30, -100, 60, 90, '#101114', 20) + circle(0, 20, 30, '#ffd23f') + rect(-18, 190, 36, 60, '#101114', 14)),
  }),
  twoball3d: () => ({
    bg: '#2b2d42',
    body: `<defs>${radial('tb1', [[0, '#ffb3b3'], [0.4, '#e5383b'], [1, '#6b0f12']])}${radial('tb2', [[0, '#b3d4ff'], [0.4, '#2d6cdf'], [1, '#0f2a66']])}</defs>` +
      poly([[110, 770], [512, 570], [914, 770], [512, 970]], '#4a4e69') + ellipse(330, 770, 150, 40, 'rgba(0,0,0,0.35)') + ellipse(720, 740, 150, 40, 'rgba(0,0,0,0.35)') +
      stroke('M330 560 Q512 700 720 540', '#c8ccd2', 14) + circle(330, 580, 180, 'url(#tb1)') + circle(720, 560, 170, 'url(#tb2)'),
  }),
  wbwwb: () => ({
    bg: '#1d1d1d',
    body: path('M112,512 Q512,170 912,512 Q512,854 112,512Z', '#f4f4f0') + circle(512, 512, 190, '#2d6cdf') + circle(512, 512, 130, '#14213d') + circle(512, 512, 60, '#000000') + circle(450, 450, 34, 'rgba(255,255,255,0.7)') +
      path('M150,230 H330 Q360,230 360,260 V330 Q360,360 330,360 H260 L220,400 L224,360 H180 Q150,360 150,330 V260 Q150,230 180,230Z', '#e5383b') +
      path('M874,794 H694 Q664,794 664,764 V694 Q664,664 694,664 H764 L804,624 L800,664 H844 Q874,664 874,694 V764 Q874,794 874,794Z', '#ffd23f'),
  }),
  windowsrg: () => ({
    bg: '#0f766e',
    body: shadow(512, 880, 380) + windowFrame(172, 200, 680, 560, '#1d4ed8') + cursor(640, 560, 1.5),
  }),
  windowsxp: () => ({
    bg: '#3a6ea5',
    body: windowFrame(120, 160, 560, 440, '#0b3d91') + windowFrame(330, 340, 570, 440, '#1d6fb8') + cursor(700, 640, 1.4) + rect(120, 850, 784, 50, '#0b3d91', 12),
  }),
});
