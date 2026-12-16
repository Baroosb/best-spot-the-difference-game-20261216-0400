// paint-alpine.js — Scene 2: Alpine Village at dusk, snow and lamplight.
// `alt` is the set of difference ids planted in the twin panel.

import { W, H, rng, vgrad, circle, ellipse, rrect, poly, glow, dabs, lantern, pine, star } from "./paint-kit.js";

function cabin(ctx, x, y, s, wall, roof, litWindows, darkWindow = -1) {
  // Logs
  rrect(ctx, x - 52 * s, y - 58 * s, 104 * s, 60 * s, 5 * s, wall);
  ctx.strokeStyle = "rgba(60,32,14,.45)"; ctx.lineWidth = 2 * s;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(x - 52 * s, y - 58 * s + i * 12 * s);
    ctx.lineTo(x + 52 * s, y - 58 * s + i * 12 * s); ctx.stroke();
  }
  // Snowy roof
  poly(ctx, [[x - 64 * s, y - 56 * s], [x + 64 * s, y - 56 * s], [x, y - 104 * s]], roof);
  poly(ctx, [[x - 64 * s, y - 56 * s], [x + 64 * s, y - 56 * s], [x + 40 * s, y - 74 * s], [x - 40 * s, y - 74 * s]], "#f2f8ff");
  poly(ctx, [[x - 22 * s, y - 88 * s], [x + 22 * s, y - 88 * s], [x, y - 104 * s]], "#ffffff");
  // Door with wreath
  rrect(ctx, x - 13 * s, y - 42 * s, 26 * s, 44 * s, 9 * s, "#5a3418");
  circle(ctx, x, y - 30 * s, 8.5 * s, "#1e7a4a");
  circle(ctx, x, y - 30 * s, 5 * s, "#5a3418");
  circle(ctx, x, y - 38 * s, 2.6 * s, "#e63946");
  circle(ctx, x + 7 * s, y - 25 * s, 2.6 * s, "#e63946");
  circle(ctx, x - 7 * s, y - 25 * s, 2.6 * s, "#ffd166");
  // Windows
  [-34, 34].forEach((dx, i) => {
    const lit = litWindows && i !== darkWindow;
    if (lit) glow(ctx, x + dx * s, y - 34 * s, 30 * s, "rgba(255,190,80,.5)");
    rrect(ctx, x + dx * s - 11 * s, y - 46 * s, 22 * s, 24 * s, 3 * s, lit ? "#ffd98a" : "#26324e");
    ctx.strokeStyle = "#4a2c14"; ctx.lineWidth = 2.4 * s;
    ctx.strokeRect(x + dx * s - 11 * s, y - 46 * s, 22 * s, 24 * s);
    ctx.beginPath();
    ctx.moveTo(x + dx * s, y - 46 * s); ctx.lineTo(x + dx * s, y - 22 * s);
    ctx.moveTo(x + dx * s - 11 * s, y - 34 * s); ctx.lineTo(x + dx * s + 11 * s, y - 34 * s);
    ctx.stroke();
  });
}

function clockTower(ctx, x, y, alt) {
  rrect(ctx, x - 30, y - 168, 60, 170, 6, "#8a7a68");
  rrect(ctx, x - 30, y - 168, 60, 170, 6, "rgba(255,220,180,.12)");
  ctx.strokeStyle = "rgba(70,54,38,.5)"; ctx.lineWidth = 2;
  for (let i = 1; i < 7; i++) {
    ctx.beginPath(); ctx.moveTo(x - 30, y - 168 + i * 24); ctx.lineTo(x + 30, y - 168 + i * 24); ctx.stroke();
  }
  poly(ctx, [[x - 42, y - 166], [x + 42, y - 166], [x, y - 226]], "#3d5a80");
  poly(ctx, [[x - 20, y - 196], [x + 20, y - 196], [x, y - 226]], "#f2f8ff");
  star(ctx, x, y - 234, 10, "#ffd166");
  // Clock face — hands point differently in the twin (difference a-clock)
  glow(ctx, x, y - 132, 44, "rgba(255,220,150,.45)");
  circle(ctx, x, y - 132, 25, "#fff6e0");
  circle(ctx, x, y - 132, 25, null);
  ctx.strokeStyle = "#5a4326"; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(x, y - 132, 25, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circle(ctx, x + Math.cos(a) * 20, y - 132 + Math.sin(a) * 20, 1.8, "#5a4326");
  }
  ctx.strokeStyle = "#33302a"; ctx.lineCap = "round";
  const hourA = alt ? 2.4 : -1.15, minA = alt ? -0.5 : 0.65;
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.moveTo(x, y - 132);
  ctx.lineTo(x + Math.cos(hourA) * 13, y - 132 + Math.sin(hourA) * 13); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y - 132);
  ctx.lineTo(x + Math.cos(minA) * 19, y - 132 + Math.sin(minA) * 19); ctx.stroke();
  circle(ctx, x, y - 132, 3.4, "#c93b4a");
  // Arched window below
  rrect(ctx, x - 11, y - 86, 22, 34, 10, "#ffd98a");
  ctx.strokeStyle = "#4a3a28"; ctx.lineWidth = 2.6;
  ctx.strokeRect(x - 11, y - 86, 22, 34);
  rrect(ctx, x - 14, y - 38, 28, 40, 12, "#4a3220");
}

function snowman(ctx, x, y, alt) {
  ellipse(ctx, x, y + 26, 40, 9, "rgba(150,180,220,.5)");
  circle(ctx, x, y, 30, "#f6faff");
  circle(ctx, x, y - 40, 21, "#ffffff");
  circle(ctx, x, y - 70, 14.5, "#ffffff");
  ellipse(ctx, x - 8, y - 76, 8, 4.5, "rgba(190,220,250,.8)", -0.4);
  // Scarf — stripes turn teal in the twin (difference a-scarf)
  rrect(ctx, x - 15, y - 60, 30, 10, 5, alt ? "#14b8a6" : "#e63946");
  rrect(ctx, x + 6, y - 52, 10, 26, 4, alt ? "#0d9488" : "#c92a3a");
  // Hat
  rrect(ctx, x - 17, y - 88, 34, 6, 3, "#2b2d42");
  rrect(ctx, x - 11, y - 108, 22, 22, 3, "#2b2d42");
  rrect(ctx, x - 11, y - 92, 22, 6, 2, "#ffd166");
  // Face, carrot, buttons, stick arms
  circle(ctx, x - 5, y - 73, 2.2, "#20131a"); circle(ctx, x + 5, y - 73, 2.2, "#20131a");
  poly(ctx, [[x, y - 70], [x + 17, y - 67], [x, y - 64]], "#ff8c42");
  ctx.strokeStyle = "#20131a"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(x, y - 66, 6, 0.35, 2.2); ctx.stroke();
  circle(ctx, x, y - 42, 3, "#2b2d42"); circle(ctx, x, y - 30, 3, "#2b2d42");
  circle(ctx, x, y - 4, 3.4, "#2b2d42"); circle(ctx, x, y + 10, 3.4, "#2b2d42");
  ctx.strokeStyle = "#6b4a2a"; ctx.lineWidth = 4; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 18, y - 44); ctx.lineTo(x - 46, y - 62); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 40, y - 57); ctx.lineTo(x - 50, y - 70); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 18, y - 44); ctx.lineTo(x + 44, y - 58); ctx.stroke();
}

function sled(ctx, x, y, alt) {
  const body = alt ? "#2a9d8f" : "#e63946"; // difference a-sled
  ctx.strokeStyle = "#8a5a30"; ctx.lineWidth = 4.5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 42, y + 14); ctx.lineTo(x + 38, y + 14);
  ctx.quadraticCurveTo(x + 54, y + 14, x + 54, y - 2); ctx.stroke();
  for (const dx of [-30, -8, 14, 32]) {
    ctx.beginPath(); ctx.moveTo(x + dx, y + 14); ctx.lineTo(x + dx, y); ctx.stroke();
  }
  rrect(ctx, x - 44, y - 12, 92, 13, 6, body);
  rrect(ctx, x - 44, y - 12, 92, 5, 3, "rgba(255,255,255,.4)");
  // Wrapped gift riding on the sled
  rrect(ctx, x - 26, y - 38, 34, 27, 3, "#7b5cff");
  ctx.fillStyle = "#ffd166"; ctx.fillRect(x - 12, y - 38, 6, 27); ctx.fillRect(x - 26, y - 28, 34, 6);
  circle(ctx, x - 14, y - 42, 6, "#ffd166"); circle(ctx, x - 4, y - 42, 6, "#ffd166");
  rrect(ctx, x + 14, y - 30, 26, 19, 3, "#ff9a3d");
  ctx.fillStyle = "#e63946"; ctx.fillRect(x + 24, y - 30, 5, 19);
}

function cat(ctx, x, y) {
  ellipse(ctx, x, y, 17, 10, "#3a3f58");
  circle(ctx, x + 15, y - 8, 9, "#3a3f58");
  poly(ctx, [[x + 8, y - 15], [x + 11, y - 23], [x + 15, y - 15]], "#3a3f58");
  poly(ctx, [[x + 16, y - 15], [x + 20, y - 23], [x + 23, y - 14]], "#3a3f58");
  ctx.strokeStyle = "#3a3f58"; ctx.lineWidth = 4.5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 16, y - 2);
  ctx.quadraticCurveTo(x - 30, y - 12, x - 26, y - 26); ctx.stroke();
  circle(ctx, x + 18, y - 9, 1.8, "#ffd166");
  ctx.strokeStyle = "#e63946"; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(x + 13, y - 3, 6.5, 0.4, 2.4); ctx.stroke();
}

export function paintAlpine(ctx, alt) {
  const has = (id) => alt.has(id);
  // Dusk sky
  ctx.fillStyle = vgrad(ctx, 0, H, [[0, "#1d2350"], [0.38, "#4a3577"], [0.62, "#b8546e"], [0.8, "#f29a5c"], [1, "#ffd9a0"]]);
  ctx.fillRect(0, 0, W, H);
  const stars = rng(7);
  for (let i = 0; i < 110; i++) {
    const sy = stars() * 210;
    circle(ctx, stars() * W, sy, 0.8 + stars() * 1.6, `rgba(255,250,230,${0.35 + stars() * 0.6})`);
  }
  // Moon — full in the original, crescent in the twin (difference a-moon)
  glow(ctx, 552, 74, 78, "rgba(255,240,200,.5)");
  circle(ctx, 552, 74, 33, "#fdf3d0");
  circle(ctx, 540, 64, 6, "rgba(220,200,160,.7)");
  circle(ctx, 562, 86, 4.5, "rgba(220,200,160,.7)");
  if (has("a-moon")) circle(ctx, 572, 64, 29, "#332a63");
  // Far mountains
  poly(ctx, [[-20, 300], [110, 150], [230, 300]], "#4a4a7d");
  poly(ctx, [[150, 300], [320, 118], [480, 300]], "#3f4478");
  poly(ctx, [[420, 300], [560, 168], [660, 300]], "#4a4a7d");
  poly(ctx, [[82, 186], [110, 150], [140, 188], [122, 178], [108, 192], [96, 176]], "#eef6ff");
  poly(ctx, [[278, 162], [320, 118], [364, 164], [340, 150], [320, 170], [300, 148]], "#f4faff");
  poly(ctx, [[532, 198], [560, 168], [590, 200], [572, 190], [558, 204], [546, 188]], "#eef6ff");
  dabs(ctx, 17, 0, 110, W, 200, ["#5a5a94", "#33365f", "#8a7ab8"], 90, 6, 20, 0.14);
  // Pine forest band
  const forest = rng(29);
  for (let x = 6; x < W; x += 26) {
    pine(ctx, x + forest() * 12, 322 + forest() * 14, 0.85 + forest() * 0.55, "#1d3a4a", "rgba(220,238,255,.75)");
  }
  // Snowfield
  ctx.fillStyle = vgrad(ctx, 310, H, [[0, "#dfeefc"], [0.5, "#c9def4"], [1, "#a9c6e8"]]);
  ctx.beginPath(); ctx.moveTo(0, 336);
  ctx.bezierCurveTo(170, 312, 360, 344, 500, 326);
  ctx.bezierCurveTo(570, 318, 615, 328, 640, 324);
  ctx.lineTo(640, 480); ctx.lineTo(0, 480); ctx.closePath(); ctx.fill();
  dabs(ctx, 37, 0, 330, W, 150, ["#ffffff", "#b9d2ee", "#e8f4ff"], 120, 5, 16, 0.22);
  // Winding path
  ctx.strokeStyle = "rgba(240,220,190,.85)"; ctx.lineCap = "round"; ctx.lineWidth = 26;
  ctx.beginPath(); ctx.moveTo(320, 480);
  ctx.bezierCurveTo(300, 430, 360, 404, 330, 366); ctx.stroke();
  ctx.strokeStyle = "rgba(210,185,150,.7)"; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath(); ctx.arc(322 + Math.sin(i * 1.7) * 16, 462 - i * 15, 9, 0.2, 2.6); ctx.stroke();
  }

  clockTower(ctx, 322, 372, has("a-clock"));
  // Chimney smoke on the right cabin (difference a-smoke: smoke gone)
  cabin(ctx, 128, 392, 1.12, "#8a5a36", "#6e3b2a", true, has("a-window") ? 0 : -1);
  cabin(ctx, 500, 386, 1.02, "#7a4e2e", "#5d3325", true);
  rrect(ctx, 532, 268, 17, 34, 3, "#6e5a4a");
  rrect(ctx, 529, 262, 23, 9, 3, "#f2f8ff");
  if (!has("a-smoke")) {
    const puff = rng(43);
    for (let i = 0; i < 7; i++) {
      circle(ctx, 540 + i * 7 + puff() * 6, 252 - i * 15, 8 + i * 2.6, `rgba(245,248,255,${0.75 - i * 0.08})`);
    }
  }
  rrect(ctx, 92, 282, 16, 32, 3, "#6e5a4a");
  rrect(ctx, 89, 276, 22, 9, 3, "#f2f8ff");
  const puff2 = rng(47);
  for (let i = 0; i < 6; i++) {
    circle(ctx, 100 - i * 6 - puff2() * 5, 264 - i * 14, 7 + i * 2.4, `rgba(245,248,255,${0.7 - i * 0.08})`);
  }

  // Big decorated pine left (difference a-star: gold star becomes red bauble cluster)
  pine(ctx, 44, 452, 2.15, "#17452f");
  const bauble = rng(59);
  for (let i = 0; i < 20; i++) {
    const by = 452 - 24 - bauble() * 128;
    const spread = (452 - by) * 0.16;
    circle(ctx, 44 + (bauble() - 0.5) * 2 * spread, by, 3.6,
      ["#e63946", "#ffd166", "#38e1ff", "#ff6b9d"][(bauble() * 4) | 0]);
  }
  if (has("a-star")) {
    circle(ctx, 44, 300, 9, "#e63946"); circle(ctx, 41, 297, 3, "#ffb3ba");
  } else {
    glow(ctx, 44, 300, 34, "rgba(255,210,90,.65)");
    star(ctx, 44, 300, 15, "#ffd166");
  }
  pine(ctx, 606, 448, 1.7, "#17452f");
  pine(ctx, 228, 420, 1.05, "#1d5238");
  pine(ctx, 420, 414, 0.95, "#1d5238");

  // Lantern string between the cabins
  ctx.strokeStyle = "rgba(40,30,50,.85)"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(196, 322); ctx.quadraticCurveTo(322, 362, 448, 320); ctx.stroke();
  lantern(ctx, 238, 348, 0.8, "#ff8a5c", true);
  lantern(ctx, 322, 360, 0.88, "#ffd166", !has("a-lantern")); // difference a-lantern
  lantern(ctx, 406, 346, 0.8, "#ff6b9d", true);

  // Woodpile beside the tower (difference a-wood: top log missing)
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - (row === 2 ? 1 : 0); i++) {
      if (has("a-wood") && row === 2 && i === 1) continue;
      const lx = 402 + i * 17 + row * 8, ly = 448 - row * 14;
      circle(ctx, lx, ly, 8, "#a8743c");
      circle(ctx, lx, ly, 5, "#d9b078");
      circle(ctx, lx, ly, 2, "#a8743c");
    }
  }
  rrect(ctx, 392, 414, 76, 7, 3, "#f2f8ff");
  // Robin perched on the signpost (difference a-robin: robin vanishes)
  if (!has("a-robin")) {
    ellipse(ctx, 366, 388, 11, 8.5, "#6b5a4a", -0.3);
    circle(ctx, 366, 390, 6, "#e8554f");
    circle(ctx, 374, 382, 6.5, "#7a6752");
    circle(ctx, 376, 381, 1.7, "#20131a");
    poly(ctx, [[380, 382], [388, 384], [380, 386]], "#ffb92e");
    poly(ctx, [[356, 392], [342, 398], [355, 398]], "#57463a");
  }
  snowman(ctx, 512, 442, has("a-scarf"));
  sled(ctx, 238, 448, has("a-sled"));
  // Village cat (difference a-cat: cat vanishes)
  if (!has("a-cat")) cat(ctx, 168, 434);
  // Signpost (difference a-sign: arrow flips direction)
  rrect(ctx, 362, 398, 7, 52, 3, "#6b4a2a");
  ctx.save(); ctx.translate(366, 406); if (has("a-sign")) ctx.scale(-1, 1);
  poly(ctx, [[0, -8], [42, -8], [54, 0], [42, 8], [0, 8]], "#8a5a30");
  ctx.restore();
  ctx.fillStyle = "#fff3d6"; ctx.font = "bold 10px sans-serif";
  ctx.fillText(has("a-sign") ? "← SKI" : "SKI →", has("a-sign") ? 330 : 372, 409.5);
  poly(ctx, [[366, 422], [330, 422], [320, 430], [330, 438], [366, 438]], "#7a4e2e");
  ctx.fillStyle = "#fff3d6"; ctx.font = "bold 10px sans-serif"; ctx.fillText("← INN", 330, 434);
  // Fence along the front
  ctx.fillStyle = "#7a5a3a";
  for (let x = 84; x < 600; x += 34) {
    if (x > 280 && x < 380) continue;
    rrect(ctx, x, 458, 7, 22, 3, "#7a5a3a");
    rrect(ctx, x - 1, 455, 9, 6, 3, "#f2f8ff");
  }
  ctx.fillRect(84, 464, 210, 4.5); ctx.fillRect(384, 464, 216, 4.5);
  // Falling snow
  const snow = rng(71);
  for (let i = 0; i < 130; i++) {
    circle(ctx, snow() * W, snow() * H, 1 + snow() * 2.4, `rgba(255,255,255,${0.4 + snow() * 0.55})`);
  }
  const vg = ctx.createRadialGradient(320, 230, 250, 320, 240, 480);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(24,16,54,.3)");
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}
