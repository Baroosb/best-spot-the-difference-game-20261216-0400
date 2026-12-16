// main.js — Lantern Reef game state, input, timer and rendering.
// Scenes paint themselves (paint-*.js); this file owns the hunt:
// found markers, wrong-click penalty, hints, streaks and scoring.

import { SCENES, DIFFICULTIES } from "./scenes.js";
import { W, H } from "./paint-kit.js";
import { playFound, playWrong, playHint, playComplete, playTimeUp } from "./audio.js";

const $ = (id) => document.getElementById(id);
const canvasLeft = $("canvas-left");
const canvasRight = $("canvas-right");
const baseLeft = document.createElement("canvas");
const baseRight = document.createElement("canvas");
baseLeft.width = baseRight.width = W;
baseLeft.height = baseRight.height = H;

const state = {
  sceneIndex: 0,
  difficulty: "classic",
  active: [],        // differences in play this round
  found: new Set(),  // ids already marked
  hintsLeft: 3,
  hintId: null,
  hintUntil: 0,
  wrongMarks: [],    // {x, y, until}
  score: 0,
  streak: 0,
  secondsLeft: 180,
  playing: true,
  ring: { x: W / 2, y: H / 2, visible: false },
  startedAt: 0,
};

function scene() { return SCENES[state.sceneIndex]; }
function remaining() { return state.active.length - state.found.size; }

function paintBases() {
  const altIds = new Set(state.active.map((d) => d.id));
  scene().paint(baseLeft.getContext("2d"), new Set());
  scene().paint(baseRight.getContext("2d"), altIds);
}

function drawMarker(ctx, d, now) {
  const pop = 1 + 0.12 * Math.sin(now / 280 + d.x);
  ctx.save();
  ctx.strokeStyle = "#ffc857"; ctx.lineWidth = 5;
  ctx.shadowColor = "rgba(255,180,60,.9)"; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(d.x, d.y, 30 * pop, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "#fff3d6"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(d.x, d.y, 35 * pop, 0, Math.PI * 2); ctx.stroke();
  // Teal check badge at the ring's shoulder
  const bx = d.x + 25, by = d.y - 25;
  ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fillStyle = "#12c79b"; ctx.fill();
  ctx.strokeStyle = "#eafff8"; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(bx - 6, by); ctx.lineTo(bx - 1.5, by + 5); ctx.lineTo(bx + 6.5, by - 5.5); ctx.stroke();
  ctx.restore();
}

function drawHintRing(ctx, d, now) {
  const pulse = 34 + 9 * Math.sin(now / 130);
  ctx.save();
  ctx.strokeStyle = "#b45cff"; ctx.lineWidth = 4.5;
  ctx.setLineDash([10, 8]); ctx.lineDashOffset = -now / 28;
  ctx.shadowColor = "rgba(180,92,255,.95)"; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.arc(d.x, d.y, pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function drawWrong(ctx, mark, now) {
  const left = mark.until - now;
  if (left <= 0) return;
  ctx.save();
  ctx.globalAlpha = Math.min(1, left / 450);
  ctx.strokeStyle = "#ff4757"; ctx.lineWidth = 6; ctx.lineCap = "round";
  ctx.shadowColor = "rgba(255,71,87,.8)"; ctx.shadowBlur = 10;
  const s = 15;
  ctx.beginPath();
  ctx.moveTo(mark.x - s, mark.y - s); ctx.lineTo(mark.x + s, mark.y + s);
  ctx.moveTo(mark.x + s, mark.y - s); ctx.lineTo(mark.x - s, mark.y + s);
  ctx.stroke();
  ctx.restore();
}

function render(now = performance.now()) {
  for (const [canvas, base] of [[canvasLeft, baseLeft], [canvasRight, baseRight]]) {
    const ctx = canvas.getContext("2d");
    ctx.drawImage(base, 0, 0);
    for (const d of state.active) if (state.found.has(d.id)) drawMarker(ctx, d, now);
    if (state.hintId && now < state.hintUntil) {
      const d = state.active.find((item) => item.id === state.hintId);
      if (d && !state.found.has(d.id)) drawHintRing(ctx, d, now);
    }
    for (const mark of state.wrongMarks) drawWrong(ctx, mark, now);
  }
  if (state.ring.visible) {
    const ctx = canvasLeft.getContext("2d");
    ctx.save();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3;
    ctx.setLineDash([7, 6]);
    ctx.shadowColor = "rgba(0,0,0,.7)"; ctx.shadowBlur = 6;
    ctx.beginPath(); ctx.arc(state.ring.x, state.ring.y, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(state.ring.x - 8, state.ring.y); ctx.lineTo(state.ring.x + 8, state.ring.y);
    ctx.moveTo(state.ring.x, state.ring.y - 8); ctx.lineTo(state.ring.x, state.ring.y + 8);
    ctx.stroke();
    ctx.restore();
  }
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function updateHud(message) {
  $("remaining-count").textContent = remaining();
  $("timer").textContent = formatTime(Math.max(0, state.secondsLeft));
  $("timer").classList.toggle("danger", state.secondsLeft <= 30 && state.playing);
  $("score").textContent = state.score;
  $("streak").textContent = `×${state.streak}`;
  $("hints-left").textContent = `(${state.hintsLeft})`;
  $("hint-btn").disabled = state.hintsLeft <= 0 || !state.playing;
  $("name-left").textContent = scene().name;
  $("name-right").textContent = scene().name;
  const dots = $("progress-dots");
  dots.innerHTML = "";
  state.active.forEach((d, i) => {
    const dot = document.createElement("span");
    dot.className = "dot" + (i < state.found.size ? " found" : "");
    dots.appendChild(dot);
  });
  if (message) $("message").textContent = message;
  document.querySelectorAll(".scene-tab").forEach((btn, i) =>
    btn.classList.toggle("active", i === state.sceneIndex));
  document.querySelectorAll("[data-diff]").forEach((btn) =>
    btn.classList.toggle("active", btn.dataset.diff === state.difficulty));
}

function startRound(sceneIndex, difficulty, keepScore = false) {
  state.sceneIndex = sceneIndex;
  state.difficulty = difficulty;
  const cfg = DIFFICULTIES[difficulty];
  state.active = scene().differences.slice(0, cfg.count);
  state.found = new Set();
  state.hintsLeft = cfg.hints;
  state.hintId = null;
  state.wrongMarks = [];
  state.streak = 0;
  if (!keepScore) state.score = 0;
  state.secondsLeft = cfg.seconds;
  state.playing = true;
  state.startedAt = Date.now();
  $("overlay").hidden = true;
  paintBases();
  render();
  updateHud(`${scene().name} — ${scene().tagline}. Find ${cfg.count} differences before the clock runs out!`);
}

function endRound(won) {
  state.playing = false;
  const title = $("overlay-title");
  const text = $("overlay-text");
  if (won) {
    const timeBonus = state.secondsLeft * 5;
    state.score += timeBonus;
    playComplete();
    title.textContent = "🎉 Scene complete!";
    text.textContent = `You found all ${state.active.length} differences in ${scene().name} ` +
      `with ${formatTime(state.secondsLeft)} to spare. Time bonus +${timeBonus}. Score: ${state.score}.`;
  } else {
    playTimeUp();
    title.textContent = "⏰ Time's up!";
    text.textContent = `You found ${state.found.size} of ${state.active.length} differences in ` +
      `${scene().name}. The unfound ones are ringed in purple — study them, then try again!`;
    // Reveal what was missed so the player learns the scene.
    state.hintUntil = performance.now() + 60000;
    for (const d of state.active) {
      if (!state.found.has(d.id)) {
        drawHintRing(canvasLeft.getContext("2d"), d, performance.now());
        drawHintRing(canvasRight.getContext("2d"), d, performance.now());
      }
    }
  }
  updateHud();
  setTimeout(() => { $("overlay").hidden = false; }, won ? 650 : 1400);
}

function markAt(x, y) {
  if (!state.playing) return;
  const hit = state.active.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    const points = 100 + (state.streak - 1) * 25;
    state.score += points;
    if (state.hintId === hit.id) state.hintId = null;
    playFound(state.streak);
    render();
    if (remaining() === 0) {
      updateHud(`✔ ${hit.label}! That was the last one.`);
      endRound(true);
    } else {
      updateHud(`✔ ${hit.label}! +${points} points — ${remaining()} to go.`);
    }
  } else {
    const already = state.active.some((d) =>
      state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
    if (already) {
      updateHud("That one is already marked — keep hunting!");
      return;
    }
    state.streak = 0;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.wrongMarks.push({ x, y, until: performance.now() + 900 });
    playWrong();
    render();
    updateHud("✘ Not a difference — minus 5 seconds. Compare the twins again…");
    if (state.secondsLeft <= 0) endRound(false);
  }
}

function useHint() {
  if (!state.playing || state.hintsLeft <= 0) return;
  const unfound = state.active.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2800;
  state.score = Math.max(0, state.score - 40);
  playHint();
  render();
  updateHud(`💡 Hint: look inside the pulsing ring (−40 points). ${state.hintsLeft} hints left.`);
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

for (const canvas of [canvasLeft, canvasRight]) {
  canvas.addEventListener("pointerdown", (event) => {
    const p = canvasPoint(canvas, event);
    state.ring.visible = false;
    markAt(p.x, p.y);
  });
}

document.querySelectorAll(".scene-tab").forEach((btn) => {
  btn.addEventListener("click", () =>
    startRound(Number(btn.dataset.scene), state.difficulty, true));
});
document.querySelectorAll("[data-diff]").forEach((btn) => {
  btn.addEventListener("click", () =>
    startRound(state.sceneIndex, btn.dataset.diff, true));
});
$("hint-btn").addEventListener("click", useHint);
$("restart-btn").addEventListener("click", () =>
  startRound(state.sceneIndex, state.difficulty, true));
$("overlay-next").addEventListener("click", () =>
  startRound((state.sceneIndex + 1) % SCENES.length, state.difficulty, true));
$("overlay-replay").addEventListener("click", () =>
  startRound(state.sceneIndex, state.difficulty, true));

document.addEventListener("keydown", (event) => {
  const step = event.shiftKey ? 42 : 18;
  const moves = {
    ArrowLeft: [-step, 0], ArrowRight: [step, 0],
    ArrowUp: [0, -step], ArrowDown: [0, step],
  };
  if (moves[event.key]) {
    event.preventDefault();
    state.ring.visible = true;
    state.ring.x = Math.min(W - 10, Math.max(10, state.ring.x + moves[event.key][0]));
    state.ring.y = Math.min(H - 10, Math.max(10, state.ring.y + moves[event.key][1]));
    render();
  } else if (event.key === "Enter" || event.key === " ") {
    if (state.ring.visible) { event.preventDefault(); markAt(state.ring.x, state.ring.y); }
  } else if (event.key.toLowerCase() === "h") {
    useHint();
  } else if (event.key.toLowerCase() === "r") {
    startRound(state.sceneIndex, state.difficulty, true);
  } else if (["1", "2", "3"].includes(event.key)) {
    startRound(Number(event.key) - 1, state.difficulty, true);
  }
});

// One-second clock plus a light animation loop for marker pulses,
// hint rings and fading wrong marks.
let lastSecond = Date.now();
function tick(now) {
  if (state.playing && Date.now() - lastSecond >= 1000) {
    lastSecond = Date.now();
    state.secondsLeft -= 1;
    updateHud();
    if (state.secondsLeft <= 0) { endRound(false); }
  }
  if (state.found.size || state.hintId || state.wrongMarks.length) render(now);
  requestAnimationFrame(tick);
}

startRound(0, "classic");
requestAnimationFrame(tick);
