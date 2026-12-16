// paint-oasis.js — Scene 3: Oasis Caravan at sunset, tents and palms.
// `alt` is the set of difference ids planted in the twin panel.

import { W, H, rng, vgrad, circle, ellipse, rrect, poly, glow, dabs, lantern, star } from "./paint-kit.js";

function palm(ctx, x, y, s, lean, dates, altDates = false) {
  ctx.strokeStyle = "#8a5a30"; ctx.lineCap = "round"; ctx.lineWidth = 11 * s;
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + lean * 30 * s, y - 70 * s, x + lean * 62 * s, y - 128 * s); ctx.stroke();
  ctx.strokeStyle = "rgba(90,52,24,.55)"; ctx.lineWidth = 2.4 * s;
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    const px = x + lean * 62 * s * t * t, py = y - 128 * s * t;
    ctx.beginPath(); ctx.moveTo(px - 6 * s, py); ctx.lineTo(px + 6 * s, py - 3 * s); ctx.stroke();
  }
  const tx = x + lean * 62 * s, ty = y - 128 * s;
  // Fronds
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * 0.92 + (i / 8) * Math.PI * 0.95;
    const len = (66 + (i % 3) * 12) * s;
    ctx.strokeStyle = i % 2 ? "#1e8a54" : "#27a866"; ctx.lineWidth = 6 * s;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * len * 0.62, ty + Math.sin(a) * len * 0.62 - 16 * s,
      tx + Math.cos(a) * len, ty + Math.sin(a) * len + 26 * s);
    ctx.stroke();
    ctx.lineWidth = 2.2 * s; ctx.strokeStyle = "#35c47c";
    for (let k = 1; k <= 4; k++) {
      const t = k / 5;
      const fx = tx + Math.cos(a) * len * t, fy = ty + Math.sin(a) * len * t + 26 * s * t * t - 8 * s;
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + 7 * s, fy + 13 * s); ctx.stroke();
    }
  }
  // Date clusters — the twin's cluster turns green (difference o-dates)
  if (dates) {
    const rand = rng(97);
    for (let i = 0; i < 14; i++) {
      circle(ctx, tx - 10 * s + rand() * 20 * s, ty + 8 * s + rand() * 20 * s, 4.6 * s,
        altDates ? "#7ac74f" : "#ff9a3d");
    }
  }
}

function tent(ctx, x, y, s, main, trim, flagAlt = false) {
  poly(ctx, [[x - 78 * s, y], [x + 78 * s, y], [x, y - 96 * s]], main);
  poly(ctx, [[x - 78 * s, y], [x - 26 * s, y], [x, y - 96 * s]], "rgba(255,255,255,.16)");
  poly(ctx, [[x + 26 * s, y], [x + 78 * s, y], [x, y - 96 * s]], "rgba(90,30,40,.18)");
  // Striped band near the base
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x - 78 * s, y); ctx.lineTo(x + 78 * s, y); ctx.lineTo(x, y - 96 * s);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = trim; ctx.fillRect(x - 80 * s, y - 24 * s, 160 * s, 9 * s);
  ctx.fillStyle = "rgba(255,243,214,.9)";
  for (let i = -6; i <= 6; i++) {
    poly(ctx, [[x + i * 13 * s - 5 * s, y - 15 * s], [x + i * 13 * s + 5 * s, y - 15 * s], [x + i * 13 * s, y - 23 * s]], "#fff3d6");
  }
  ctx.restore();
  // Door flap with warm light inside
  poly(ctx, [[x - 24 * s, y], [x + 24 * s, y], [x, y - 58 * s]], "#4a2432");
  poly(ctx, [[x - 15 * s, y], [x + 15 * s, y], [x, y - 46 * s]], "#ffb85c");
  glow(ctx, x, y - 20 * s, 42 * s, "rgba(255,180,90,.45)");
  ctx.strokeStyle = trim; ctx.lineWidth = 3.4 * s;
  ctx.beginPath(); ctx.moveTo(x - 24 * s, y); ctx.lineTo(x, y - 58 * s); ctx.lineTo(x + 24 * s, y); ctx.stroke();
  // Flag on the peak — colour swaps in the twin (difference o-flag)
  ctx.strokeStyle = "#5a3a1e"; ctx.lineWidth = 3 * s;
  ctx.beginPath(); ctx.moveTo(x, y - 96 * s); ctx.lineTo(x, y - 122 * s); ctx.stroke();
  poly(ctx, [[x, y - 122 * s], [x + 30 * s, y - 115 * s], [x, y - 107 * s]],
    flagAlt ? "#14b8a6" : "#e63946");
  // Guy ropes and pegs
  ctx.strokeStyle = "rgba(90,58,30,.8)"; ctx.lineWidth = 2 * s;
  ctx.beginPath(); ctx.moveTo(x - 62 * s, y - 20 * s); ctx.lineTo(x - 94 * s, y + 2 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 62 * s, y - 20 * s); ctx.lineTo(x + 94 * s, y + 2 * s); ctx.stroke();
}

function camel(ctx, x, y, s, saddleAlt = false) {
  ctx.strokeStyle = "#b07a42"; ctx.lineCap = "round"; ctx.lineWidth = 8 * s;
  // Legs
  for (const [dx, bend] of [[-34, -4], [-20, 5], [26, 4], [40, -5]]) {
    ctx.beginPath(); ctx.moveTo(x + dx * s, y - 34 * s);
    ctx.lineTo(x + (dx + bend) * s, y - 16 * s); ctx.lineTo(x + dx * s, y); ctx.stroke();
  }
  // Body and humps
  ellipse(ctx, x, y - 52 * s, 52 * s, 24 * s, "#c98d4e");
  ellipse(ctx, x - 20 * s, y - 74 * s, 19 * s, 15 * s, "#c98d4e");
  ellipse(ctx, x + 18 * s, y - 74 * s, 19 * s, 15 * s, "#d69c58");
  ellipse(ctx, x - 6 * s, y - 44 * s, 40 * s, 15 * s, "rgba(255,230,190,.35)");
  // Neck and head
  ctx.strokeStyle = "#c98d4e"; ctx.lineWidth = 15 * s;
  ctx.beginPath(); ctx.moveTo(x + 44 * s, y - 62 * s);
  ctx.quadraticCurveTo(x + 66 * s, y - 92 * s, x + 72 * s, y - 108 * s); ctx.stroke();
  ellipse(ctx, x + 82 * s, y - 110 * s, 15 * s, 9.5 * s, "#d69c58", -0.25);
  circle(ctx, x + 78 * s, y - 114 * s, 2.6 * s, "#2a1a10");
  poly(ctx, [[x + 68 * s, y - 118 * s], [x + 72 * s, y - 128 * s], [x + 76 * s, y - 117 * s]], "#b07a42");
  ctx.strokeStyle = "#8a5a30"; ctx.lineWidth = 2.4 * s;
  ctx.beginPath(); ctx.arc(x + 90 * s, y - 106 * s, 5 * s, 0.4, 2.2); ctx.stroke();
  // Tail
  ctx.strokeStyle = "#a8743c"; ctx.lineWidth = 4.5 * s;
  ctx.beginPath(); ctx.moveTo(x - 50 * s, y - 60 * s);
  ctx.quadraticCurveTo(x - 60 * s, y - 40 * s, x - 56 * s, y - 22 * s); ctx.stroke();
  circle(ctx, x - 56 * s, y - 20 * s, 5 * s, "#6b4a2a");
  // Saddle blanket — pattern colour swaps (difference o-saddle)
  const blanket = saddleAlt ? "#2a9d8f" : "#c93b6e";
  rrect(ctx, x - 26 * s, y - 82 * s, 52 * s, 30 * s, 6 * s, blanket);
  ctx.fillStyle = "#ffd166";
  for (const dx of [-16, 0, 16]) {
    poly(ctx, [[x + dx * s, y - 78 * s], [x + (dx + 7) * s, y - 67 * s],
      [x + dx * s, y - 56 * s], [x + (dx - 7) * s, y - 67 * s]], "#ffd166");
  }
  rrect(ctx, x - 26 * s, y - 58 * s, 52 * s, 5 * s, 2, "#ffd166");
  // Rolled carpet and water skin behind the saddle
  rrect(ctx, x - 48 * s, y - 84 * s, 20 * s, 12 * s, 6 * s, "#7b5cff");
  ellipse(ctx, x + 36 * s, y - 66 * s, 9 * s, 13 * s, "#8a5a30");
}

function pots(ctx, x, y, alt) {
  const shapes = [[0, 0, 17, "#c95f38"], [-30, 4, 13, "#a84a2e"], [28, 5, 12, "#d97a4a"]];
  shapes.forEach(([dx, dy, r, color], i) => {
    const fill = alt && i === 0 ? "#2a7f9e" : color; // difference o-pot
    ellipse(ctx, x + dx, y + dy - r * 0.8, r, r * 1.12, fill);
    rrect(ctx, x + dx - r * 0.42, y + dy - r * 2.05, r * 0.84, r * 0.5, 3, fill);
    ellipse(ctx, x + dx, y + dy - r * 2.05, r * 0.46, r * 0.18, "#5a2e1a");
    ctx.strokeStyle = "rgba(255,243,214,.85)"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(x + dx, y + dy - r * 0.85, r * 0.72, 0.3, Math.PI - 0.3); ctx.stroke();
    ellipse(ctx, x + dx - r * 0.4, y + dy - r * 1.25, r * 0.26, r * 0.5, "rgba(255,255,255,.28)", 0.3);
  });
}

function goat(ctx, x, y) {
  ctx.strokeStyle = "#e8e0d0"; ctx.lineWidth = 5; ctx.lineCap = "round";
  for (const dx of [-13, -6, 10, 16]) {
    ctx.beginPath(); ctx.moveTo(x + dx, y - 14); ctx.lineTo(x + dx, y); ctx.stroke();
  }
  ellipse(ctx, x, y - 22, 24, 14, "#f2ead8");
  ellipse(ctx, x + 26, y - 34, 10, 8, "#f2ead8", -0.4);
  ctx.strokeStyle = "#c9b896"; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(x + 20, y - 44, 8, -0.4, 2.2); ctx.stroke();
  poly(ctx, [[x + 30, y - 28], [x + 36, y - 20], [x + 28, y - 20]], "#e8e0d0"); // beard
  circle(ctx, x + 28, y - 36, 2, "#2a1a10");
  ctx.strokeStyle = "#e8e0d0"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x - 23, y - 28); ctx.lineTo(x - 31, y - 40); ctx.stroke();
  circle(ctx, x + 18, y - 24, 3.6, "#e63946"); // bell
}

export function paintOasis(ctx, alt) {
  const has = (id) => alt.has(id);
  // Sunset sky
  ctx.fillStyle = vgrad(ctx, 0, H, [[0, "#3b2a6e"], [0.34, "#a83e6e"], [0.58, "#f27059"], [0.78, "#ffb85c"], [1, "#ffe3a3"]]);
  ctx.fillRect(0, 0, W, H);
  const stars = rng(13);
  for (let i = 0; i < 60; i++) {
    circle(ctx, stars() * W, stars() * 120, 0.8 + stars() * 1.4, `rgba(255,250,230,${0.3 + stars() * 0.6})`);
  }
  // Long sunset cloud bands
  for (const [cx, cy, cw, color] of [[130, 128, 210, "rgba(255,150,130,.5)"], [500, 108, 240, "rgba(255,170,140,.45)"],
    [300, 168, 300, "rgba(255,190,140,.4)"], [96, 196, 170, "rgba(240,120,130,.42)"], [548, 188, 190, "rgba(240,130,130,.4)"]]) {
    ellipse(ctx, cx, cy, cw / 2, 13, color);
    ellipse(ctx, cx - cw * 0.22, cy - 9, cw * 0.3, 11, color);
    ellipse(ctx, cx + cw * 0.24, cy - 6, cw * 0.26, 9, color);
  }
  // Distant caravan silhouettes crossing the far dune
  ctx.fillStyle = "rgba(90,40,60,.55)";
  for (const [cx, cy, s] of [[92, 282, 0.5], [140, 272, 0.42], [540, 276, 0.46]]) {
    ellipse(ctx, cx, cy, 20 * s + 8, 9 * s + 4, "rgba(90,40,60,.55)");
    ellipse(ctx, cx - 7, cy - 8 * s - 3, 7 * s + 3, 6 * s + 2, "rgba(90,40,60,.55)");
    ellipse(ctx, cx + 8, cy - 8 * s - 3, 7 * s + 3, 6 * s + 2, "rgba(90,40,60,.55)");
    ctx.strokeStyle = "rgba(90,40,60,.55)"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx + 16, cy - 4); ctx.lineTo(cx + 26, cy - 20); ctx.stroke();
    for (const dx of [-12, 12]) {
      ctx.beginPath(); ctx.moveTo(cx + dx, cy + 6); ctx.lineTo(cx + dx, cy + 20); ctx.stroke();
    }
  }
  // Low sun with banded glow
  glow(ctx, 318, 252, 190, "rgba(255,170,80,.55)");
  circle(ctx, 318, 252, 56, "#ffd98a");
  circle(ctx, 318, 252, 47, "#ffe9b0");
  ctx.fillStyle = "rgba(242,112,89,.5)";
  ctx.fillRect(252, 262, 132, 5); ctx.fillRect(258, 276, 120, 4);
  // Bird flock (difference o-birds: one bird missing)
  const birds = [[120, 92], [162, 74], [206, 96], [452, 82], [496, 64], [536, 90]];
  ctx.strokeStyle = "#33224a"; ctx.lineWidth = 3; ctx.lineCap = "round";
  birds.forEach(([x, y], i) => {
    if (has("o-birds") && i === 2) return;
    ctx.beginPath();
    ctx.moveTo(x - 13, y); ctx.quadraticCurveTo(x - 5, y - 8, x, y);
    ctx.quadraticCurveTo(x + 5, y - 8, x + 13, y); ctx.stroke();
  });
  // Far dunes
  poly(ctx, [[0, 320], [140, 248], [320, 308], [470, 252], [640, 316], [640, 480], [0, 480]], "#d97a4a");
  poly(ctx, [[0, 356], [190, 292], [380, 348], [540, 300], [640, 344], [640, 480], [0, 480]], "#e8945a");
  dabs(ctx, 19, 0, 250, W, 130, ["#f2a868", "#c96a3c", "#ffd9a0"], 90, 6, 20, 0.16);
  // Main sand
  ctx.fillStyle = vgrad(ctx, 340, H, [[0, "#f2c078"], [1, "#df9a52"]]);
  ctx.beginPath(); ctx.moveTo(0, 368);
  ctx.bezierCurveTo(180, 340, 420, 376, 640, 352);
  ctx.lineTo(640, 480); ctx.lineTo(0, 480); ctx.closePath(); ctx.fill();
  dabs(ctx, 41, 0, 356, W, 124, ["#ffd9a0", "#d98a44", "#f7cf92"], 130, 5, 16, 0.2);
  // Dune ripple lines
  ctx.strokeStyle = "rgba(190,110,55,.5)"; ctx.lineWidth = 2.2;
  const rip = rng(53);
  for (let i = 0; i < 16; i++) {
    const y = 386 + rip() * 82, x = rip() * 520;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 44, y - 7, x + 92, y); ctx.stroke();
  }
  // Oasis pond with reflections
  ellipse(ctx, 118, 442, 104, 27, "#2a9db8");
  ellipse(ctx, 118, 438, 94, 22, "#38c2d8");
  ellipse(ctx, 92, 434, 44, 9, "rgba(255,240,200,.65)");
  ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 2.2;
  for (const [x, y, wdt] of [[58, 446, 46], [128, 452, 58], [84, 458, 34]]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + wdt / 2, y - 4, x + wdt, y); ctx.stroke();
  }
  // Reeds and grass tufts around the pond
  const reed = rng(61);
  ctx.strokeStyle = "#1e8a54"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
  for (let i = 0; i < 26; i++) {
    const x = 22 + reed() * 196, y = 428 + reed() * 30;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 4, y - 16, x + (reed() - 0.5) * 14, y - 26 - reed() * 12); ctx.stroke();
  }

  palm(ctx, 58, 436, 1.25, 1, true, has("o-dates"));
  palm(ctx, 196, 424, 0.95, -1, true);
  palm(ctx, 592, 430, 1.15, -1, false);
  palm(ctx, 470, 402, 0.72, 1, false);

  tent(ctx, 330, 428, 1.18, "#f2e3c8", "#c93b6e", has("o-flag"));
  tent(ctx, 520, 420, 0.82, "#e8d3ae", "#2a7f9e");

  // Market stall with striped awning (difference o-awning: stripes turn purple)
  rrect(ctx, 96, 330, 7, 62, 3, "#6b4a2a");
  rrect(ctx, 196, 330, 7, 62, 3, "#6b4a2a");
  rrect(ctx, 88, 368, 122, 26, 4, "#8a5a30");
  rrect(ctx, 88, 368, 122, 7, 3, "#a8743c");
  ctx.save();
  ctx.beginPath(); ctx.moveTo(78, 336); ctx.lineTo(222, 336); ctx.lineTo(202, 302); ctx.lineTo(98, 302);
  ctx.closePath(); ctx.clip();
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? "#fff3d6" : (has("o-awning") ? "#7b5cff" : "#e63946");
    ctx.fillRect(78 + i * 18, 298, 18, 44);
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(90,40,30,.6)"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(78, 336); ctx.lineTo(222, 336); ctx.lineTo(202, 302); ctx.lineTo(98, 302);
  ctx.closePath(); ctx.stroke();
  for (let i = 0; i < 8; i++) circle(ctx, 87 + i * 18, 338, 7, i % 2 ? "#fff3d6" : (has("o-awning") ? "#7b5cff" : "#e63946"));
  // Fruit piles on the stall counter
  const fruit = rng(73);
  for (const [fx, color] of [[112, "#ff8c42"], [146, "#e63946"], [180, "#ffd94d"]]) {
    for (let i = 0; i < 9; i++) {
      circle(ctx, fx + (fruit() - 0.5) * 26, 362 - fruit() * 12, 6.4, color);
    }
    ellipse(ctx, fx, 368, 20, 6, "#6b4a2a");
  }

  // Water lilies on the pond (difference o-lily: pink bloom missing)
  for (const [lx, ly] of [[66, 450], [168, 446], [118, 460]]) {
    ellipse(ctx, lx, ly, 13, 5, "#1e8a54");
    ellipse(ctx, lx + 4, ly - 2, 8, 3.6, "#27a866");
  }
  if (!has("o-lily")) {
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ellipse(ctx, 168 + Math.cos(a) * 6, 440 + Math.sin(a) * 3.4, 6, 3.6, "#ff9fd2", a);
    }
    circle(ctx, 168, 440, 3.6, "#ffd94d");
  }
  camel(ctx, 452, 458, 1.02, has("o-saddle"));
  // Resting second camel behind the big tent (difference o-camel2: blanket)
  camel(ctx, 238, 452, 0.62, has("o-camel2"));

  // Patterned rug in front of the big tent (difference o-rug: centre diamond)
  ctx.save(); ctx.translate(330, 452); ctx.transform(1, 0, -0.24, 0.42, 0, 0);
  rrect(ctx, -62, -34, 124, 68, 6, "#a82c4e");
  rrect(ctx, -52, -26, 104, 52, 4, "#c93b6e");
  poly(ctx, [[0, -22], [26, 0], [0, 22], [-26, 0]], has("o-rug") ? "#38e1ff" : "#ffd166");
  poly(ctx, [[0, -12], [14, 0], [0, 12], [-14, 0]], "#a82c4e");
  for (const dx of [-40, 40]) poly(ctx, [[dx, -12], [dx + 12, 0], [dx, 12], [dx - 12, 0]], "#ffd166");
  ctx.restore();
  // Tea set on the rug (difference o-teapot: brass turns silver-blue)
  const potMetal = has("o-teapot") ? "#9fc6d8" : "#c9a227";
  ellipse(ctx, 306, 450, 9, 11, potMetal);
  poly(ctx, [[312, 444], [324, 438], [314, 452]], potMetal);
  circle(ctx, 306, 438, 3.4, has("o-teapot") ? "#5a7f96" : "#8a6d1a");
  circle(ctx, 338, 456, 5, "#fff3d6"); circle(ctx, 352, 452, 5, "#fff3d6");

  pots(ctx, 556, 452, has("o-pot"));
  // Goat by the pond (difference o-goat: goat vanishes)
  if (!has("o-goat")) goat(ctx, 252, 466);
  // Lantern post near the rug (difference o-lantern: unlit in the twin)
  rrect(ctx, 414, 386, 6, 66, 3, "#5a3a1e");
  ctx.strokeStyle = "#5a3a1e"; ctx.lineWidth = 5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(417, 390); ctx.lineTo(442, 390); ctx.stroke();
  lantern(ctx, 442, 424, 0.92, "#ffb85c", !has("o-lantern"));
  lantern(ctx, 150, 282, 0.78, "#ff8a5c", true);
  // Fireflies / dust motes in the dusk
  const motes = rng(83);
  for (let i = 0; i < 34; i++) {
    circle(ctx, motes() * W, 300 + motes() * 160, 1.4 + motes() * 2, "rgba(255,230,160,.75)");
  }
  star(ctx, 84, 58, 7, "#fff3d6");
  star(ctx, 588, 44, 6, "#fff3d6");
  const vg = ctx.createRadialGradient(320, 230, 250, 320, 240, 480);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(52,20,54,.3)");
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}
