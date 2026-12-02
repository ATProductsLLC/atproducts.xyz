// Original icon art for games with a generic subject (cards, balls, vehicles, puzzles).
// Branded games are deliberately NOT drawn here: they keep a title card.
//
// Draws SVG -> art/icons/<slug>.svg (kept as the editable source) and
// public/media/icons/<slug>.png (1024 px override picked up by build-icons.mjs).
//
// Rules that keep the icons working everywhere:
//  - flat, solid background: the maskable version shrinks the whole image onto a
//    fill color, which only looks seamless when the background is one color
//  - no text and no fonts, so renders are identical on every machine
//  - art stays well inside the canvas, away from the edges
//
//   node scripts/draw-icons.mjs [--only slug,slug] [--sheet preview.png]
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import * as K from './icon-kit.mjs';
import { suppliedSlugs } from './supplied-icons.mjs';
import { designs as extraDesigns } from './icon-designs.mjs';

const { resetIds, n, circle, ellipse, rect, path, poly, line, stroke, g, clip, radial, pt, star, pentagon, heart, spade, diamondPip, club, PIPS, RED, INK, card, SEG, digit, number, basketball, soccerBall, chip, football, carTop, car, wheel, hazard, isoMaker, skid, snowflake, tree, arrow, balloon } = K;

export const designs = {};
Object.assign(designs, extraDesigns);

// ---------- the designs ----------
// Each returns { bg, body } with a flat background color.
Object.assign(designs, {
  taptapshots: () => ({
    bg: '#1b2a49',
    body:
      circle(305, 665, 250, 'none', 'stroke="#ffffff" stroke-opacity="0.16" stroke-width="12"') +
      circle(305, 665, 200, 'none', 'stroke="#ffffff" stroke-opacity="0.30" stroke-width="12"') +
      g('translate(715 410) scale(1.2) translate(-710 -400)',
        rect(560, 160, 300, 210, '#f4f6fb', 22) +
        rect(640, 232, 140, 100, 'none', 16, 'stroke="#e5383b" stroke-width="14"') +
        [0, 1, 2, 3, 4].map((i) => line(620 + i * 22.5, 392, 662 + i * 11.5, 570, '#ffffff', 8, 'stroke-opacity="0.85"')).join('') +
        [0, 1, 2, 3, 4].map((i) => line(802 - i * 22.5, 392, 758 - i * 11.5, 570, '#ffffff', 8, 'stroke-opacity="0.85"')).join('') +
        [440, 500].map((y, i) => line(628 + i * 14, y, 792 - i * 14, y, '#ffffff', 8, 'stroke-opacity="0.85"')).join('') +
        ellipse(710, 392, 110, 22, 'none', 'stroke="#ff8c1a" stroke-width="18"')) +
      stroke('M330 480 Q440 250 600 400', '#ffffff', 18, 'stroke-dasharray="1 40"') +
      ellipse(305, 880, 130, 20, 'rgba(0,0,0,0.28)') +
      basketball(305, 665, 150),
  }),

  chess: () => ({
    bg: '#2f5d50',
    body:
      ellipse(512, 842, 270, 34, 'rgba(0,0,0,0.22)') +
      rect(282, 770, 460, 66, '#f3ead3', 22) +
      rect(322, 712, 380, 70, '#e6dbbd', 18) +
      poly([[372, 724], [652, 724], [614, 420], [410, 420]], '#f3ead3') +
      poly([[552, 724], [652, 724], [614, 420], [566, 420]], '#d9ceb0') +
      rect(344, 372, 336, 62, '#f3ead3', 12) +
      [332, 468, 604].map((x) => rect(x, 214, 88, 150, '#f3ead3', 8)).join('') +
      rect(332, 330, 360, 52, '#e6dbbd', 8) +
      [332, 468, 604].map((x) => rect(x + 56, 214, 32, 150, '#d9ceb0', 8)).join(''),
  }),

  solitaire: () => ({
    bg: '#1c6b43',
    body: [[-30, -120, 'diamond'], [0, 0, 'spade'], [30, 120, 'heart']]
      .map(([a, dx, s]) => g(`translate(${512 + dx} 780) rotate(${a}) translate(0 -230)`, card(270, 390, s, 0.36)))
      .join(''),
  }),

  blackjack: () => ({
    bg: '#6b1a2a',
    body:
      g('translate(395 420) rotate(-12)', card(290, 410, 'spade', 0.34)) +
      g('translate(630 420) rotate(12)', card(290, 410, 'heart', 0.34)) +
      number('21', 512, 800, 110, 180, 28, 36, '#f2c94c'),
  }),

  blackjack2: () => ({
    bg: '#0f3d5e',
    body:
      g('translate(395 470) rotate(-11)', card(310, 440, 'club', 0.34)) +
      ellipse(690, 880, 230, 26, 'rgba(0,0,0,0.3)') +
      chip(620, 735, 160, '#d62839') + chip(790, 600, 130, '#2d6cdf'),
  }),

  poker: () => ({
    bg: '#101820',
    body:
      ellipse(520, 840, 330, 30, 'rgba(0,0,0,0.35)') +
      chip(390, 520, 190, '#d62839') + chip(650, 470, 170, '#2d6cdf') +
      chip(560, 650, 180, '#f4f4f0', '#1b1b24') +
      spade(560, 650, 62, '#1b1b24'),
  }),

  texasholdem: () => ({
    bg: '#14532d',
    body:
      ['spade', 'heart', 'diamond', 'club', 'spade'].map((s, i) => g(`translate(${186 + i * 163} 430)`, card(150, 220, s, 0.34))).join('') +
      chip(340, 770, 78, '#d62839') + chip(512, 770, 78, '#2d6cdf') + chip(684, 770, 78, '#f4f4f0', '#1b1b24'),
  }),

  roulette: () => {
    const wedge = (a0, a1, r0, r1, fill) => {
      const [x0, y0] = pt(512, 512, r1, a0), [x1, y1] = pt(512, 512, r1, a1);
      const [x2, y2] = pt(512, 512, r0, a1), [x3, y3] = pt(512, 512, r0, a0);
      return path(`M${n(x0)},${n(y0)} A${r1},${r1} 0 0 1 ${n(x1)},${n(y1)} L${n(x2)},${n(y2)} A${r0},${r0} 0 0 0 ${n(x3)},${n(y3)}Z`, fill);
    };
    const pockets = Array.from({ length: 24 }, (_, i) => wedge(-90 + i * 15 - 7.5, -90 + (i + 1) * 15 - 7.5, 200, 330, i === 0 ? '#1e9e57' : i % 2 ? '#1b1b24' : RED)).join('');
    const [bx, by] = pt(512, 512, 270, 40);
    return {
      bg: '#0e4a2f',
      body:
        circle(512, 512, 385, '#5a3820') + circle(512, 512, 345, '#d4a62a') + circle(512, 512, 336, '#2a1a10') +
        pockets + circle(512, 512, 196, '#5a3820') + circle(512, 512, 150, '#d4a62a') + circle(512, 512, 120, '#3a2414') +
        [0, 90, 180, 270].map((a) => line(...pt(512, 512, 40, a + 45), ...pt(512, 512, 175, a + 45), '#d4a62a', 16)).join('') +
        circle(512, 512, 42, '#f2c94c') + circle(bx, by, 24, '#ffffff'),
    };
  },

  tictactoe: () => {
    const c = [325, 512, 699];
    const X = (cx, cy) => line(cx - 58, cy - 58, cx + 58, cy + 58, '#ff7a45', 26) + line(cx + 58, cy - 58, cx - 58, cy + 58, '#ff7a45', 26);
    const O = (cx, cy) => circle(cx, cy, 58, 'none', 'stroke="#4cc9b0" stroke-width="26"');
    return {
      bg: '#243b6b',
      body:
        [419, 606].map((x) => line(x, 232, x, 792, '#e8eefc', 22)).join('') +
        [419, 606].map((y) => line(232, y, 792, y, '#e8eefc', 22)).join('') +
        X(c[0], c[0]) + X(c[1], c[1]) + X(c[2], c[2]) + O(c[1], c[0]) + O(c[0], c[2]) + O(c[2], c[1]) +
        line(262, 262, 762, 762, '#ffd166', 12, 'stroke-opacity="0.95"'),
    };
  },

  minesweeper: () => ({
    bg: '#4a5a6a',
    body:
      rect(232, 232, 560, 560, '#bcc4cc') +
      poly([[232, 232], [792, 232], [760, 264], [264, 264], [264, 760], [232, 792]], '#f4f6f8') +
      poly([[792, 792], [232, 792], [264, 760], [760, 760], [760, 264], [792, 232]], '#7d8890') +
      rect(264, 264, 496, 496, '#cfd6dc') +
      [0, 45, 90, 135].map((a) => line(...pt(512, 512, 190, a), ...pt(512, 512, 190, a + 180), INK, 40)).join('') +
      circle(512, 512, 140, INK) + circle(466, 466, 34, '#ffffff'),
  }),

  2048: () => ({
    bg: '#8f7a66',
    body:
      rect(152, 318, 720, 440, '#b8860b', 44) +
      rect(152, 296, 720, 440, '#f2c230', 44) +
      number('2048', 512, 516, 118, 212, 32, 36, '#fffaf0'),
  }),

  hextris: () => {
    const cols = ['#ff4d6d', '#ffd23f', '#3bceac', '#4ea8de', '#9b5de5', '#ff9f1c'];
    const layers = [2, 1, 2, 1, 2, 1];
    const t30 = Math.tan(Math.PI / 6);
    let blocks = '';
    layers.forEach((k, side) => {
      let b = '';
      for (let l = 0; l < k; l++) {
        const a1 = 158 + l * 66, a2 = a1 + 60;
        b += poly([[-a1 * t30, -a1], [a1 * t30, -a1], [a2 * t30, -a2], [-a2 * t30, -a2]], cols[(side + l) % 6]);
      }
      blocks += g(`translate(512 512) rotate(${side * 60})`, b);
    });
    return {
      bg: '#11142b',
      body:
        blocks +
        poly(Array.from({ length: 6 }, (_, i) => pt(512, 512, 158 / Math.cos(Math.PI / 6), -60 + i * 60)), '#262b55', 'stroke="#ffffff" stroke-width="12" stroke-linejoin="round"') +
        poly(Array.from({ length: 6 }, (_, i) => pt(512, 512, 70, -60 + i * 60)), '#11142b'),
    };
  },

  '8ballpool': () => ({
    bg: '#0d5c3a',
    body:
      ellipse(512, 842, 220, 30, 'rgba(0,0,0,0.3)') +
      `<defs>${radial('b8', [[0, '#5a5a66'], [0.45, '#1b1b22'], [1, '#08080b']])}</defs>` +
      circle(512, 500, 310, 'url(#b8)') +
      circle(512, 470, 138, '#fafafa') +
      digit(8, 512 - 52, 470 - 88, 104, 176, 28, INK) +
      ellipse(400, 330, 70, 40, 'rgba(255,255,255,0.28)', 'transform="rotate(-35 400 330)"'),
  }),
});

// ---------- sports ----------
Object.assign(designs, {
  basketballstars: () => ({
    bg: '#4b2a86',
    body:
      star(300, 250, 72, '#ffd23f') + star(512, 170, 92, '#ffd23f') + star(724, 250, 72, '#ffd23f') +
      ellipse(512, 842, 200, 28, 'rgba(0,0,0,0.28)') +
      basketball(512, 570, 240),
  }),

  retrobowl: () => ({
    bg: '#1b5e2a',
    body:
      circle(512, 512, 345, 'none', 'stroke="#ffffff" stroke-opacity="0.28" stroke-width="16"') +
      ellipse(512, 770, 240, 26, 'rgba(0,0,0,0.25)') +
      football(512, 505, -32),
  }),

  retrobowlcollege: () => ({
    bg: '#17325e',
    body:
      star(512, 215, 100, '#ffd23f') +
      football(512, 520, 28, '#a3562a') +
      poly([[262, 800], [762, 800], [722, 850], [762, 900], [262, 900], [302, 850]], '#d62839'),
  }),

  rocketsoccerdurby: () => {
    const flame = (len, w, fill) => path(`M0,0 C${-len * 0.3},${-w} ${-len * 0.8},${-w * 0.7} ${-len},0 C${-len * 0.8},${w * 0.7} ${-len * 0.3},${w} 0,0Z`, fill);
    return {
      bg: '#0b2e59',
      body:
        [[170, 700], [110, 790]].map(([x, y], i) => line(x, y, x + 150 - i * 40, y - 52, '#ffffff', 10, 'stroke-opacity="0.35"')).join('') +
        g('translate(600 450) rotate(-38)', flame(560, 150, '#ff7b00') + flame(450, 108, '#ffc300') + flame(320, 60, '#fff3b0')) +
        soccerBall(600, 450, 215),
    };
  },
});

// ---------- vehicles ----------
Object.assign(designs, {
  drifthunters: () => ({
    bg: '#2a2d34',
    body:
      skid('M170 880 C300 690 470 700 540 520') + skid('M280 900 C410 740 560 740 640 570') +
      car(600, 470, -34, 1, '#e63946', '#ffffff'),
  }),

  driftking: () => ({
    bg: '#3d1a78',
    body:
      skid('M170 900 C290 760 450 780 530 640', '#6a4a9e') + skid('M280 920 C400 800 560 810 640 680', '#6a4a9e') +
      car(590, 590, -30, 0.9, '#ffd23f', '#1b1b24') +
      path('M392,330 L392,220 L452,282 L512,196 L572,282 L632,220 L632,330 Z', '#f2c94c') +
      rect(392, 330, 240, 36, '#d4a62a', 8) +
      [[392, 220], [512, 196], [632, 220]].map(([x, y]) => circle(x, y, 17, '#ff4d6d')).join(''),
  }),

  'parking/parkingmania': () => parking('#1559b3', '#ffffff', '#ffd23f', false),
  'parking/parkingmania2': () => parking('#7b2cbf', '#ffffff', '#ff4d6d', true),
  'parking/extremeparkingmania': () => parking('#1d1d22', '#ffd60a', '#ff8c1a', false, true),
  'parking/extremeparkingmania2': () => parking('#102a43', '#6ee7b7', '#a3e635', true, true),

  highwaytraffic: () => ({
    bg: '#3a3f47',
    body:
      [250, 774].map((x) => rect(x - 7, 120, 14, 784, '#f1f1f1', 4)).join('') +
      [400, 624].map((x) => Array.from({ length: 5 }, (_, i) => rect(x - 9, 130 + i * 160, 18, 90, '#f1f1f1', 5)).join('')).join('') +
      car(337, 330, 0, 0.74, '#ffd23f', '#1b1b24') + car(686, 250, 0, 0.74, '#2d6cdf', '#f1f1f1') +
      car(512, 700, 0, 0.74, '#e63946', '#ffffff'),
  }),

  truckingsimulator: () => ({
    bg: '#2a6f73',
    body:
      rect(112, 742, 800, 22, 'rgba(255,255,255,0.35)', 11) +
      rect(150, 380, 470, 250, '#f4f4f0', 18) + rect(150, 520, 470, 36, '#e5383b') +
      poly([[640, 640], [640, 430], [742, 430], [806, 512], [872, 532], [872, 640]], '#d62828') +
      poly([[668, 458], [734, 458], [776, 516], [668, 516]], '#a8dadc') +
      rect(150, 626, 722, 30, '#1b1b24', 6) +
      [262, 384, 784].map((x) => wheel(x, 660, 62)).join(''),
  }),

  haulsim3d: () => ({
    bg: '#7f5539',
    body:
      rect(112, 742, 800, 22, 'rgba(255,255,255,0.3)', 11) +
      poly([[180, 330], [630, 440], [630, 620], [150, 620]], '#f4a261', 'stroke="#c46a1c" stroke-width="10" stroke-linejoin="round"') +
      line(300, 640, 470, 520, '#cfd3d9', 22) +
      poly([[650, 640], [650, 450], [748, 450], [810, 526], [872, 544], [872, 640]], '#2a9d8f') +
      poly([[676, 476], [738, 476], [778, 530], [676, 530]], '#bde0fe') +
      rect(150, 626, 722, 30, '#1b1b24', 6) +
      [270, 390, 780].map((x) => wheel(x, 662, 64)).join(''),
  }),

  farmsim3d: () => ({
    bg: '#2d6a4f',
    body:
      rect(112, 790, 800, 22, 'rgba(255,255,255,0.28)', 11) +
      rect(500, 470, 320, 140, '#f77f00', 28) + rect(330, 300, 220, 240, '#f77f00', 26) +
      rect(358, 330, 164, 130, '#bde0fe', 14) + rect(310, 268, 260, 38, '#d95f00', 12) +
      rect(724, 350, 24, 130, '#3a3a40', 8) + rect(710, 336, 52, 26, '#3a3a40', 8) +
      rect(400, 600, 420, 40, '#3a3a40', 10) +
      wheel(410, 640, 170, '#16181d', '#ffd23f') + wheel(790, 710, 96, '#16181d', '#ffd23f'),
  }),

  flyingcarsim: () => ({
    bg: '#5ec3f0',
    body:
      [[220, 240, 120, 40], [760, 190, 100, 34], [800, 800, 130, 38]].map(([x, y, rx, ry]) => ellipse(x, y, rx, ry, 'rgba(255,255,255,0.7)')).join('') +
      line(120, 560, 250, 560, '#ffffff', 14, 'stroke-opacity="0.6"') + line(150, 610, 280, 610, '#ffffff', 14, 'stroke-opacity="0.6"') +
      rect(290, 520, 470, 122, '#ffd23f', 52) +
      poly([[420, 524], [482, 430], [632, 430], [700, 524]], '#ffd23f') +
      poly([[446, 520], [496, 450], [624, 450], [676, 520]], '#bde0fe') +
      poly([[470, 440], [340, 330], [420, 312], [640, 440]], '#ffffff', 'stroke="#d62839" stroke-width="10" stroke-linejoin="round"') +
      ellipse(790, 586, 18, 68, '#cfd3d9') +
      [390, 650].map((x) => wheel(x, 662, 62)).join(''),
  }),
});

function parking(bg, pColor, carColor, flip, extreme = false) {
  const side = (x) => (flip ? 1024 - x : x);
  const px = flip ? 624 : 158;
  return {
    bg,
    body:
      stroke(`M${px + 42},780 V240 H${px + 172} A130,130 0 0 1 ${px + 172},500 H${px + 42}`, pColor, 84, 'stroke-linecap="butt" stroke-linejoin="miter"') +
      [side(610), side(810)].map((x) => line(x, 250, x, 800, '#f4f4f0', 14)).join('') +
      line(side(610) + (flip ? -7 : 7), 800, side(810) + (flip ? 7 : -7), 800, '#f4f4f0', 14) +
      car(side(710), 560, 0, 0.9, carColor, '#ffffff') +
      (extreme ? hazard(112, 848, 800, 56) + hazard(112, 120, 800, 56) : ''),
  };
}

// ---------- puzzle, misc ----------
function orbScene(bg, slab, orbStops, small = false) {
  const [t, l, r] = slab;
  return {
    bg,
    body:
      `<defs>${radial('og', orbStops)}${radial('og2', orbStops)}</defs>` +
      poly([[182, 660], [512, 840], [512, 912], [182, 732]], l) + poly([[842, 660], [512, 840], [512, 912], [842, 732]], r) +
      poly([[182, 660], [512, 480], [842, 660], [512, 840]], t) +
      poly([[262, 660], [512, 524], [762, 660], [512, 796]], 'rgba(255,255,255,0.12)') +
      ellipse(512, 668, 170, 58, 'rgba(0,0,0,0.35)') +
      (small ? ellipse(330, 640, 70, 26, 'rgba(0,0,0,0.3)') + circle(330, 600, 78, 'url(#og2)') : '') +
      circle(512, 470, 195, 'url(#og)') + ellipse(440, 390, 62, 36, 'rgba(255,255,255,0.45)', 'transform="rotate(-35 440 390)"'),
  };
}

Object.assign(designs, {
  supermarketsimulator: () => ({
    bg: '#2a9d8f',
    body:
      circle(400, 270, 80, '#e63946') + line(400, 192, 410, 160, '#6b4226', 12) + ellipse(446, 168, 34, 16, '#80ed99', 'transform="rotate(-25 446 168)"') +
      rect(550, 150, 120, 190, '#f1faee', 10) + poly([[550, 150], [610, 100], [670, 150]], '#e0e7ee') + rect(550, 220, 120, 54, '#4ea8de') +
      circle(760, 290, 62, '#ff9f1c') +
      poly([[220, 330], [800, 330], [720, 600], [300, 600]], '#2a9d8f', 'stroke="#f1faee" stroke-width="26" stroke-linejoin="round"') +
      [0.25, 0.5, 0.75].map((f) => line(220 + 580 * f - 0 + (0), 330, 300 + 420 * f, 600, '#f1faee', 10, 'stroke-opacity="0.85"')).join('') +
      [415, 505].map((y) => { const f = (y - 330) / 270; return line(220 + 80 * f, y, 800 - 80 * f, y, '#f1faee', 10, 'stroke-opacity="0.85"'); }).join('') +
      stroke('M220 330 L168 236 H92', '#f1faee', 26) +
      line(300, 600, 332, 690, '#f1faee', 20) + line(720, 600, 690, 690, '#f1faee', 20) + line(332, 690, 690, 690, '#f1faee', 20) +
      [332, 690].map((x) => circle(x, 742, 48, '#f1faee') + circle(x, 742, 18, '#2a9d8f')).join(''),
  }),

  snowrider3d: () => ({
    bg: '#8ecae6',
    body:
      snowflake(760, 250, 50) + snowflake(620, 170, 34) + snowflake(870, 430, 40) +
      tree(240, 330, 1.05) + tree(350, 390, 0.7) +
      poly([[110, 430], [914, 800], [914, 900], [110, 900]], '#f8fbff') +
      g('translate(560 590) rotate(24.7)',
        stroke('M-150 62 Q-175 40 -135 32 M150 62 Q175 40 135 32', '#6b6f78', 16) +
        rect(-150, 14, 300, 20, '#6b6f78', 8) + rect(-130, -34, 260, 52, '#e63946', 22) + rect(-110, -64, 120, 34, '#ff7b7b', 14)),
  }),

  slope: () => ({
    bg: '#000000',
    body:
      `<defs>${radial('sb', [[0, '#ffffff'], [0.5, '#9ef0b8'], [1, '#1f8f55']])}</defs>` +
      poly([[512, 300], [850, 870], [174, 870]], '#0b3d20') +
      line(512, 300, 850, 870, '#2bff7a', 14) + line(512, 300, 174, 870, '#2bff7a', 14) +
      line(512, 330, 512, 860, '#1f7a45', 8, 'stroke-dasharray="26 34"') +
      poly([[400, 612], [480, 612], [500, 580], [420, 580]], '#ff8a8a') + rect(400, 612, 80, 70, '#ff3b3b') + poly([[480, 612], [500, 580], [500, 650], [480, 682]], '#c42222') +
      ellipse(590, 800, 100, 26, 'rgba(0,0,0,0.5)') + circle(590, 720, 98, 'url(#sb)'),
  }),

  bloxorz: () => {
    const iso = isoMaker(512, 335, 125, 72, 130);
    let tiles = '';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) tiles += iso.top(i, j, i + 1, j + 1, 0, (i + j) % 2 ? '#8fa0b8' : '#a8b5c8', 'stroke="#1d3557" stroke-width="8" stroke-linejoin="round"');
    return { bg: '#1d3557', body: tiles + ellipse(512, 600, 150, 44, 'rgba(0,0,0,0.25)') + iso.box(1.12, 1.12, 1.88, 1.88, 1.65, '#f4a261', '#d9772d', '#bf5f1c') };
  },

  orb: () => orbScene('#2d1b4e', ['#5e60ce', '#3f3d99', '#2f2d78'], [[0, '#ffffff'], [0.3, '#c77dff'], [0.7, '#7b2cbf'], [1, '#3c096c']]),
  orb2: () => orbScene('#0b3a3a', ['#2a9d8f', '#1d7a70', '#165e56'], [[0, '#fff7d6'], [0.3, '#ffd166'], [0.7, '#f28c28'], [1, '#9c4a0a']], true),

  archers: () => ({
    bg: '#34325a',
    body:
      circle(380, 590, 262, '#f4f4f0') + circle(380, 590, 212, '#e5383b') + circle(380, 590, 162, '#f4f4f0') +
      circle(380, 590, 112, '#e5383b') + circle(380, 590, 62, '#ffd23f') +
      arrow(905, 200, 410, 560) + arrow(880, 350, 500, 640),
  }),

  pcbreakdown: () => ({
    bg: '#264653',
    body:
      rect(392, 750, 240, 40, '#adb5bd', 20) + rect(472, 660, 80, 100, '#ced4da') +
      rect(212, 230, 600, 440, '#e9ecef', 42) + rect(252, 270, 520, 340, '#14213d', 14) +
      stroke('M520 270 L478 360 L566 420 L500 520 L548 610 M566 420 L660 400 L700 330', '#ffffff', 11, 'stroke-opacity="0.9"') +
      [[250, 245, -60, -48], [292, 232, -28, -62], [226, 290, -66, -14]].map(([x, y, dx, dy]) => line(x, y, x + dx, y + dy, '#ff8c1a', 14)).join('') +
      circle(780, 250, 98, '#ffd166') + rect(768, 188, 24, 80, INK, 12) + circle(780, 306, 15, INK),
  }),
});

// ---------- replacements for weak art, and one more puzzle ----------
Object.assign(designs, {
  thornsandballoons: () => ({
    bg: '#fde2e4',
    body:
      balloon(390, 470, 125, '#e63946', '#b3202a') + balloon(640, 430, 115, '#2d6cdf', '#1d4ba3') + balloon(520, 600, 105, '#ffd23f', '#d4a62a') +
      poly(Array.from({ length: 24 }, (_, i) => pt(790, 240, i % 2 ? 62 : 108, -90 + i * 15)), '#5a189a') +
      circle(790, 240, 62, '#7b2cbf') + circle(768, 218, 20, 'rgba(255,255,255,0.4)'),
  }),

  footballbros: () => ({
    bg: '#b3202a',
    body:
      line(512, 650, 512, 880, '#ffd23f', 30) + line(330, 650, 694, 650, '#ffd23f', 30) +
      line(330, 650, 330, 230, '#ffd23f', 30) + line(694, 650, 694, 230, '#ffd23f', 30) +
      ellipse(512, 585, 190, 22, 'rgba(0,0,0,0.22)') +
      g('translate(512 430) scale(0.78)', football(0, 0, -28)),
  }),

  blockblast: () => {
    const S = 120, GAP = 12, X0 = 188, Y0 = 188;
    const at = (c, r) => [X0 + c * (S + GAP), Y0 + r * (S + GAP)];
    let cells = '';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) cells += rect(...at(c, r), S, S, 'rgba(255,255,255,0.08)', 20);
    const block = (list, color, hi) => list.map(([c, r]) => rect(...at(c, r), S, S, color, 20) + rect(at(c, r)[0] + 12, at(c, r)[1] + 12, S - 24, 22, hi, 11)).join('');
    return {
      bg: '#28306b',
      body:
        cells +
        block([[0, 0], [0, 1], [0, 2], [1, 2]], '#ef476f', '#ff8fa7') +
        block([[3, 0], [4, 0], [3, 1], [4, 1]], '#ffd166', '#ffe9a8') +
        block([[2, 4], [3, 4], [4, 4]], '#06d6a0', '#7ef0d0') +
        block([[1, 0]], '#118ab2', '#6cc3e0') +
        block([[0, 4]], '#9b5de5', '#c8a2f5'),
    };
  },
});

// ---------- render ----------
export const svgFor = (slug) => {
  resetIds();
  const { bg, body } = designs[slug]();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="${bg}"/>${body}</svg>\n`;
};

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : undefined; };
  const only = arg('only')?.split(',');
  // Art you supplied (art/supplied/) always wins: its override PNG is made by supplied-icons.mjs.
  const supplied = new Set(suppliedSlugs());
  const slugs = Object.keys(designs).filter((s) => (!only || only.includes(s)) && !supplied.has(s));
  const tiles = [];
  for (const slug of slugs) {
    const svg = svgFor(slug);
    const svgFile = join('art', 'icons', `${slug}.svg`);
    const pngFile = join('public', 'media', 'icons', `${slug}.png`);
    mkdirSync(dirname(svgFile), { recursive: true });
    mkdirSync(dirname(pngFile), { recursive: true });
    writeFileSync(svgFile, svg);
    const png = await sharp(Buffer.from(svg)).resize(1024, 1024).png({ compressionLevel: 9 }).toBuffer();
    writeFileSync(pngFile, png);
    tiles.push({ slug, png });
  }
  console.log(`drew ${slugs.length} icons -> art/icons/*.svg and public/media/icons/*.png`);
  if (arg('sheet')) {
    const T = 200, GAP = 16, cols = 6, rows = Math.ceil(tiles.length / cols);
    const comps = [];
    for (let i = 0; i < tiles.length; i++) {
      comps.push({ input: await sharp(tiles[i].png).resize(T, T).png().toBuffer(), left: GAP + (i % cols) * (T + GAP), top: GAP + Math.floor(i / cols) * (T + GAP) });
    }
    await sharp({ create: { width: GAP + cols * (T + GAP), height: GAP + rows * (T + GAP), channels: 4, background: '#1b1b1d' } }).composite(comps).png().toFile(arg('sheet'));
    console.log(`preview -> ${arg('sheet')}`);
  }
}
