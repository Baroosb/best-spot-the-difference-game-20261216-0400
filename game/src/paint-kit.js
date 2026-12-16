// paint-kit.js — shared painterly helpers for every scene.
// All scenes are drawn with code (no images), seeded so the two
// panels are pixel-identical except for the planted differences.

export const W = 640;
export const H = 480;

// Deterministic pseudo-random generator (mulberry32).
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function vgrad(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function rrect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

// Soft painterly dabs: hundreds of translucent ellipses that give
// flat shapes a hand-painted, textured feel.
export function dabs(ctx, seed, x, y, w, h, colors, n, rMin = 4, rMax = 14, alpha = 0.16) {
  const rand = rng(seed);
  ctx.save(); ctx.globalAlpha = alpha;
  for (let i = 0; i < n; i++) {
    const cx = x + rand() * w, cy = y + rand() * h;
    const r = rMin + rand() * (rMax - rMin);
    ellipse(ctx, cx, cy, r * (1.2 + rand()), r * 0.55, colors[(rand() * colors.length) | 0], rand() * 0.9 - 0.45);
  }
  ctx.restore();
}

// A hanging paper lantern with ribs and a warm core.
export function lantern(ctx, x, y, s, body, lit = true) {
  ctx.strokeStyle = "rgba(30,20,10,.65)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y - 34 * s); ctx.lineTo(x, y - 16 * s); ctx.stroke();
  if (lit) glow(ctx, x, y, 46 * s, "rgba(255,190,80,.5)");
  ellipse(ctx, x, y, 17 * s, 15 * s, body);
  ctx.strokeStyle = "rgba(90,30,10,.4)"; ctx.lineWidth = 1.4;
  for (const k of [-0.62, -0.32, 0, 0.32, 0.62]) {
    ctx.beginPath(); ctx.ellipse(x, y, Math.abs(k) * 17 * s + 2, 15 * s, 0, 0, Math.PI * 2); ctx.stroke();
  }
  rrect(ctx, x - 7 * s, y - 18 * s, 14 * s, 5 * s, 2, "#5a3418");
  rrect(ctx, x - 7 * s, y + 13 * s, 14 * s, 5 * s, 2, "#5a3418");
  if (lit) ellipse(ctx, x, y, 7 * s, 6 * s, "rgba(255,240,190,.95)");
  ctx.strokeStyle = "#c93b4a"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x, y + 18 * s); ctx.lineTo(x, y + 30 * s); ctx.stroke();
}

// One pine tree with layered snowy boughs.
export function pine(ctx, x, y, s, dark = "#173f35", snow = "rgba(240,248,255,.9)") {
  rrect(ctx, x - 3 * s, y - 14 * s, 6 * s, 16 * s, 2, "#4a3220");
  for (let i = 0; i < 4; i++) {
    const wdt = (34 - i * 7) * s, top = y - (18 + i * 17) * s;
    poly(ctx, [[x - wdt / 2, top + 22 * s], [x + wdt / 2, top + 22 * s], [x, top]], dark);
    poly(ctx, [[x - wdt / 4, top + 11 * s], [x + wdt / 4, top + 11 * s], [x, top]], snow);
  }
}

// A simple storybook fish, facing right (flip with dir = -1).
export function fish(ctx, x, y, s, body, fin, dir = 1, stripes = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
  poly(ctx, [[-16, 0], [-30, -11], [-30, 11]], fin);           // tail
  ellipse(ctx, 0, 0, 20, 11.5, body);                          // body
  poly(ctx, [[-4, -9], [6, -17], [10, -8]], fin);              // dorsal fin
  if (stripes) {
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 20, 11.5, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = fin;
    for (const sx of [-8, 1, 10]) ctx.fillRect(sx, -13, 4.5, 26);
    ctx.restore();
  }
  ellipse(ctx, 4, 6, 8, 4.5, "rgba(255,255,255,.35)");          // belly light
  circle(ctx, 12.5, -2.5, 2.6, "#10202e");
  circle(ctx, 13.4, -3.4, 0.9, "#ffffff");
  ctx.restore();
}

// A five-point star (starfish, ornaments, sky stars at small size).
export function star(ctx, x, y, r, fill, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.48;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
