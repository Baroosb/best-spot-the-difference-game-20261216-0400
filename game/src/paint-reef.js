// paint-reef.js — Scene 1: Lantern Reef, a glowing underwater garden.
// `alt` is the set of difference ids planted in the twin panel.

import { W, H, rng, vgrad, circle, ellipse, rrect, poly, glow, dabs, lantern, fish, star } from "./paint-kit.js";

function coralBranch(ctx, x, y, s, color, tip, rand, depth = 0) {
  ctx.strokeStyle = color; ctx.lineCap = "round";
  ctx.lineWidth = Math.max(2, 9 * s * (1 - depth * 0.22));
  const lean = (rand() - 0.5) * 26 * s;
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + lean * 0.4, y - 34 * s, x + lean, y - 58 * s); ctx.stroke();
  circle(ctx, x + lean, y - 58 * s, 5.5 * s, tip);
  if (depth < 2) {
    coralBranch(ctx, x + lean * 0.55, y - 30 * s, s * 0.72, color, tip, rand, depth + 1);
    coralBranch(ctx, x + lean * 0.8, y - 44 * s, s * 0.6, color, tip, rand, depth + 1);
  }
}

function anemone(ctx, x, y, s, color, rand) {
  ctx.strokeStyle = color; ctx.lineCap = "round"; ctx.lineWidth = 3.4 * s;
  for (let i = 0; i < 13; i++) {
    const a = -Math.PI / 2 + (i / 12 - 0.5) * 1.9;
    const len = (20 + rand() * 12) * s;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.6, y + Math.sin(a) * len * 0.7,
      x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
    circle(ctx, x + Math.cos(a) * len, y + Math.sin(a) * len, 2.6 * s, "#fff3f8");
  }
  ellipse(ctx, x, y + 3 * s, 13 * s, 6 * s, color);
}

function seaweed(ctx, x, y, hgt, color, rand, fronds = 5) {
  ctx.strokeStyle = color; ctx.lineCap = "round";
  for (let i = 0; i < fronds; i++) {
    const bx = x + (i - (fronds - 1) / 2) * 9;
    const hh = hgt * (0.75 + rand() * 0.4);
    ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.moveTo(bx, y);
    ctx.bezierCurveTo(bx - 14, y - hh * 0.35, bx + 16, y - hh * 0.65, bx + (rand() - 0.5) * 22, y - hh);
    ctx.stroke();
  }
}

function turtle(ctx, x, y, alt) {
  // Flippers and head
  ellipse(ctx, x - 52, y + 22, 26, 11, "#3f9e6e", 0.7);
  ellipse(ctx, x + 48, y + 26, 24, 10, "#3f9e6e", -0.6);
  ellipse(ctx, x + 72, y - 6, 17, 13, "#57b97f");
  circle(ctx, x + 79, y - 10, 3, "#10202e");
  circle(ctx, x + 80, y - 11, 1.1, "#fff");
  ctx.strokeStyle = "#2c6e4a"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + 76, y - 2, 6, 0.2, 1.6); ctx.stroke();
  // Shell with patterned plates
  ellipse(ctx, x, y, 66, 42, "#2e7d55");
  ellipse(ctx, x, y - 4, 58, 35, "#46a86e");
  const plates = [[-34, -14], [0, -20], [34, -14], [-20, 8], [16, 8], [-2, -2]];
  plates.forEach(([px, py], i) => {
    const missing = alt && i === 1; // difference r-turtle: centre plate turns gold
    poly(ctx, [[x + px - 15, y + py], [x + px - 7, y + py - 11], [x + px + 8, y + py - 11],
      [x + px + 15, y + py], [x + px + 7, y + py + 11], [x + px - 8, y + py + 11]],
      missing ? "#ffc857" : "#2e7d55");
  });
  ellipse(ctx, x - 18, y - 24, 30, 10, "rgba(255,255,255,.22)", -0.25);
}

function treasureChest(ctx, x, y, alt) {
  glow(ctx, x, y - 18, 62, "rgba(255,205,90,.4)");
  rrect(ctx, x - 46, y - 16, 92, 44, 7, "#7a4a22");
  rrect(ctx, x - 46, y - 16, 92, 12, 6, "#96602f");
  // Open lid leaning back
  ctx.save(); ctx.translate(x - 46, y - 16); ctx.rotate(-0.5);
  rrect(ctx, 0, -26, 92, 28, 12, "#8a5527");
  rrect(ctx, 0, -26, 92, 9, 6, "#a86c36");
  ctx.restore();
  // Gold coins and gems spilling out
  const rand = rng(77);
  for (let i = 0; i < 26; i++) {
    circle(ctx, x - 38 + rand() * 76, y - 20 + rand() * 10, 5.5, i % 3 ? "#ffd94d" : "#ffb92e");
  }
  star(ctx, x - 20, y - 26, 8, alt ? "#38e1ff" : "#ff4d6d"); // difference r-gem
  circle(ctx, x + 16, y - 28, 6, "#38e1ff");
  circle(ctx, x + 30, y - 22, 5, "#b45cff");
  // Iron bands and lock
  ctx.fillStyle = "#3c4658";
  ctx.fillRect(x - 46, y - 4, 92, 7); ctx.fillRect(x - 6, y - 16, 12, 44);
  rrect(ctx, x - 11, y - 8, 22, 24, 5, "#ffd94d");
  circle(ctx, x, y + 2, 4.5, "#7a4a22");
}

function jellyfish(ctx, x, y, alt) {
  glow(ctx, x, y, 52, "rgba(255,150,210,.35)");
  ctx.beginPath(); ctx.arc(x, y, 30, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = alt ? "#7be0ff" : "#ff9fd2"; ctx.fill(); // difference r-jelly
  ctx.beginPath(); ctx.arc(x, y, 30, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fill();
  for (const dx of [-20, -10, 0, 10, 20]) circle(ctx, x + dx, y - 16 - Math.abs(dx) * 0.25, 3.4, "rgba(255,255,255,.75)");
  ctx.strokeStyle = alt ? "rgba(123,224,255,.85)" : "rgba(255,159,210,.85)";
  ctx.lineWidth = 3.4; ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const tx = x - 24 + i * 9.6;
    ctx.beginPath(); ctx.moveTo(tx, y + 2);
    ctx.bezierCurveTo(tx - 8, y + 20, tx + 9, y + 34, tx - 3, y + 54);
    ctx.stroke();
  }
}

function clam(ctx, x, y, alt) {
  poly(ctx, [[x - 34, y], [x - 20, y - 30], [x + 4, y - 36], [x + 30, y - 18], [x + 34, y]], "#8a6fd6");
  poly(ctx, [[x - 34, y], [x - 14, y - 24], [x + 12, y - 26], [x + 34, y]], "#b79aff");
  ellipse(ctx, x, y + 4, 36, 13, "#6d54b8");
  ellipse(ctx, x, y + 2, 30, 10, "#e8dcff");
  if (!alt) { // difference r-pearl: pearl gone in the twin
    glow(ctx, x, y - 8, 30, "rgba(255,255,255,.55)");
    circle(ctx, x, y - 8, 11, "#fff8ec");
    circle(ctx, x - 4, y - 12, 3.6, "#ffffff");
  }
}

function crab(ctx, x, y, alt) {
  ctx.strokeStyle = "#d64541"; ctx.lineWidth = 4.5; ctx.lineCap = "round";
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(x + s * 18, y + 4 + i * 3);
    ctx.lineTo(x + s * (34 + i * 4), y + 12 + i * 4); ctx.stroke();
  }
  // Claws — the twin raises its right claw high (difference r-crab)
  const raised = alt ? -34 : -8;
  ctx.beginPath(); ctx.moveTo(x - 20, y - 4); ctx.lineTo(x - 36, y - 18); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 20, y - 4); ctx.lineTo(x + 36, y + raised); ctx.stroke();
  circle(ctx, x - 39, y - 22, 11, "#e8554f");
  circle(ctx, x + 39, y + raised - 4, 11, "#e8554f");
  ellipse(ctx, x, y, 27, 17, "#e8554f");
  ellipse(ctx, x, y - 5, 20, 10, "#ff7a6e");
  circle(ctx, x - 8, y - 17, 4.6, "#fff"); circle(ctx, x + 8, y - 17, 4.6, "#fff");
  circle(ctx, x - 8, y - 17, 2.2, "#20131a"); circle(ctx, x + 8, y - 17, 2.2, "#20131a");
}

export function paintReef(ctx, alt) {
  const has = (id) => alt.has(id);
  // Water
  ctx.fillStyle = vgrad(ctx, 0, H, [[0, "#1b7fa8"], [0.42, "#146b96"], [0.78, "#0d4d78"], [1, "#0a3d63"]]);
  ctx.fillRect(0, 0, W, H);
  // Sun rays from the surface
  ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = "#c9f4ff";
  for (const [x, wdt] of [[60, 70], [200, 46], [350, 84], [520, 52]]) {
    poly(ctx, [[x, 0], [x + wdt, 0], [x + wdt + 90, H], [x + 40, H]], "#c9f4ff");
  }
  ctx.restore();
  // Distant rock silhouettes
  ctx.fillStyle = "rgba(8,52,84,.75)";
  poly(ctx, [[0, 480], [0, 300], [90, 250], [170, 320], [230, 480]], "rgba(8,52,84,.75)");
  poly(ctx, [[640, 480], [640, 270], [545, 225], [470, 330], [430, 480]], "rgba(8,52,84,.7)");
  poly(ctx, [[210, 480], [300, 360], [400, 480]], "rgba(10,62,98,.55)");
  dabs(ctx, 11, 0, 0, W, 330, ["#2fa3c7", "#0f5d8a", "#7fd4e8"], 130, 5, 18, 0.13);
  // Plankton sparkles
  const spark = rng(23);
  for (let i = 0; i < 90; i++) circle(ctx, spark() * W, spark() * 380, 1 + spark() * 1.8, "rgba(220,250,255,.55)");

  // Lantern string across the top
  ctx.strokeStyle = "rgba(20,40,60,.8)"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-6, 26); ctx.quadraticCurveTo(320, 74, 646, 20); ctx.stroke();
  lantern(ctx, 92, 66, 0.95, "#ff8a5c", true);
  lantern(ctx, 212, 82, 1.05, "#ffd166", !has("r-lantern")); // difference r-lantern
  lantern(ctx, 332, 84, 0.9, "#ff6b9d", true);
  lantern(ctx, 452, 74, 1.0, "#6ee7c8", true);
  lantern(ctx, 566, 58, 0.9, "#b79aff", true);

  // Midground reef mounds crowded with coral heads and fans
  for (const [mx, my, mr, color] of [[120, 398, 74, "#0e5d80"], [330, 412, 88, "#0c5276"], [540, 400, 78, "#0e5d80"]]) {
    ellipse(ctx, mx, my, mr, mr * 0.52, color);
    ellipse(ctx, mx - mr * 0.3, my - mr * 0.22, mr * 0.55, mr * 0.3, "rgba(120,220,240,.16)");
  }
  const fanRand = rng(131);
  for (let i = 0; i < 22; i++) {
    const fx = 26 + fanRand() * 588, fy = 372 + fanRand() * 52;
    const fr = 13 + fanRand() * 17;
    ctx.beginPath(); ctx.arc(fx, fy, fr, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = ["rgba(255,107,129,.75)", "rgba(255,154,61,.75)", "rgba(180,92,255,.7)", "rgba(46,230,200,.65)"][(fanRand() * 4) | 0];
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1.4;
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath(); ctx.moveTo(fx, fy);
      ctx.lineTo(fx + k * fr * 0.36, fy - fr * 0.92); ctx.stroke();
    }
  }
  // Extra drifting fish in the blue distance
  const drift = rng(137);
  for (let i = 0; i < 12; i++) {
    fish(ctx, 50 + drift() * 540, 150 + drift() * 190, 0.5 + drift() * 0.3,
      ["#7fd4e8", "#ffb3c8", "#ffe3a3"][(drift() * 3) | 0], "rgba(20,90,130,.8)", drift() > 0.45 ? 1 : -1, false);
  }
  jellyfish(ctx, 78, 168, has("r-jelly"));
  turtle(ctx, 468, 128, has("r-turtle"));

  // Bubble trail from the turtle (difference r-bubbles: trail vanishes)
  if (!has("r-bubbles")) {
    const bub = rng(41);
    for (let i = 0; i < 12; i++) {
      const bx = 392 + bub() * 34, by = 176 - i * 9 - bub() * 8, br = 3 + bub() * 6;
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(210,245,255,.28)"; ctx.fill();
      ctx.strokeStyle = "rgba(230,252,255,.8)"; ctx.lineWidth = 1.3; ctx.stroke();
      circle(ctx, bx - br * 0.35, by - br * 0.35, br * 0.28, "rgba(255,255,255,.9)");
    }
  }

  // Hero fish (difference r-fish: orange becomes violet)
  fish(ctx, 168, 238, 1.55, has("r-fish") ? "#9b5cff" : "#ff8c42", has("r-fish") ? "#5e2ea6" : "#d64541", 1);
  fish(ctx, 96, 292, 0.95, "#ffd94d", "#ff8c42", 1);
  fish(ctx, 560, 236, 1.1, "#38e1ff", "#1479c9", -1);
  fish(ctx, 512, 292, 0.8, "#ff6b9d", "#c93b6e", -1);
  // Yellow school mid-water (difference r-school: one fish missing)
  const school = [[286, 196], [326, 214], [268, 228], [352, 188], [312, 248], [378, 224]];
  school.forEach(([x, y], i) => {
    if (has("r-school") && i === 3) return;
    fish(ctx, x, y, 0.62, "#ffe066", "#f2a93b", 1, false);
  });
  // Tiny background fish
  const tiny = rng(53);
  for (let i = 0; i < 16; i++) {
    fish(ctx, 40 + tiny() * 560, 120 + tiny() * 220, 0.34, "rgba(160,225,245,.8)", "rgba(90,170,210,.8)", tiny() > 0.5 ? 1 : -1, false);
  }

  // Sandy floor
  ctx.fillStyle = vgrad(ctx, 392, H, [[0, "#e8cf9a"], [1, "#c9a86a"]]);
  ctx.beginPath(); ctx.moveTo(0, 416);
  ctx.bezierCurveTo(160, 392, 330, 428, 480, 406);
  ctx.bezierCurveTo(560, 396, 610, 408, 640, 402);
  ctx.lineTo(640, 480); ctx.lineTo(0, 480); ctx.closePath(); ctx.fill();
  dabs(ctx, 31, 0, 404, W, 76, ["#f4e2b0", "#b8935a", "#e0c184"], 110, 4, 12, 0.2);
  const peb = rng(67);
  for (let i = 0; i < 46; i++) {
    ellipse(ctx, peb() * W, 424 + peb() * 48, 3 + peb() * 7, 2 + peb() * 3.4,
      ["#a8b8c8", "#d8c9a8", "#8fa3b8", "#e8dcc0"][(peb() * 4) | 0]);
  }

  // Coral gardens left and right
  coralBranch(ctx, 52, 448, 1.5, "#ff6b81", has("r-coral") ? "#38e1ff" : "#ffd1dc", rng(101));
  coralBranch(ctx, 118, 452, 1.1, "#ff9a3d", "#ffe3b3", rng(102));
  coralBranch(ctx, 600, 450, 1.35, "#b45cff", "#e3c8ff", rng(103));
  coralBranch(ctx, 548, 456, 0.95, "#ff6b9d", "#ffd1e8", rng(104));
  anemone(ctx, 168, 446, 1.15, "#2ee6c8", rng(111));
  anemone(ctx, 452, 452, 1.0, "#ff9fd2", rng(112));
  anemone(ctx, 36, 470, 0.9, "#ffd166", rng(113));
  seaweed(ctx, 226, 462, 118, "#1e9e6a", rng(121));
  seaweed(ctx, 414, 466, 96, "#27b57a", rng(122));
  // Right seaweed grows a tall extra frond in the twin (difference r-weed)
  seaweed(ctx, 628, 470, has("r-weed") ? 168 : 104, "#17875a", rng(123), has("r-weed") ? 6 : 5);

  // Starfish pair bottom-left (difference r-star: extra starfish)
  star(ctx, 96, 438, 19, "#ff9a3d");
  star(ctx, 96, 438, 11, "#ffb92e");
  if (has("r-star")) { star(ctx, 152, 458, 15, "#ff6b81"); star(ctx, 152, 458, 8.5, "#ff9fb2"); }
  // Striped shell bottom-centre (difference r-shell: stripes turn teal)
  ellipse(ctx, 306, 450, 30, 19, "#f6e7d8");
  ctx.save(); ctx.beginPath(); ctx.ellipse(306, 450, 30, 19, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = has("r-shell") ? "#14b8a6" : "#e86a92";
  for (const dx of [-20, -8, 4, 16]) ctx.fillRect(306 + dx, 428, 6, 44);
  ctx.restore();
  ellipse(ctx, 306, 458, 30, 8, "rgba(160,110,70,.35)");

  clam(ctx, 206, 428, has("r-pearl"));
  crab(ctx, 382, 448, has("r-crab"));
  treasureChest(ctx, 522, 420, has("r-gem"));

  // Foreground vignette
  const vg = ctx.createRadialGradient(320, 230, 240, 320, 240, 470);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(4,26,48,.34)");
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}
