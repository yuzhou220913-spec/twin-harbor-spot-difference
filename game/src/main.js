// Twin Harbor game flow: levels, timer, scoring, hints, markers,
// keyboard ring, and the deterministic screenshot states (?shot=...).

import { LEVELS } from "./levels.js";
import { SCENES } from "./scenes.js";
import { playFound, playWrong, playHint, playWin, playLose, setSoundEnabled, isSoundEnabled } from "./audio.js";

const PANEL_W = 560, PANEL_H = 420;
const panels = [document.getElementById("panel-a"), document.getElementById("panel-b")];
const contexts = panels.map((p) => p.getContext("2d"));
const el = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const shotMode = params.has("shot");

const state = {
  levelIndex: 0, found: new Set(), score: 0, combo: 0, mistakes: 0,
  hintsLeft: 3, timeLeft: 0, playing: false, paused: false,
  hintPulse: null, wrongMarks: [], ring: { x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  lastTick: 0,
};

function level() { return LEVELS[state.levelIndex]; }
function remaining() { return level().differences.length - state.found.size; }

function startLevel(index, keepScore = true) {
  state.levelIndex = index;
  state.found = new Set();
  state.combo = 0; state.mistakes = 0; state.hintsLeft = 3;
  state.timeLeft = level().timeLimit;
  state.playing = true; state.paused = false;
  state.hintPulse = null; state.wrongMarks = [];
  if (!keepScore) state.score = 0;
  el("overlay").hidden = true;
  el("level-name").textContent = level().name;
  el("message").textContent = "Click a difference in either picture. Wrong clicks cost 5 seconds.";
  document.querySelectorAll("#level-select button").forEach((b, i) =>
    b.classList.toggle("active", i === index));
  updateHud(); draw();
}

function updateHud() {
  el("remaining-count").textContent = remaining();
  el("remaining-label").textContent = remaining() === 1 ? "difference left" : "differences left";
  const t = Math.max(0, Math.ceil(state.timeLeft));
  el("time-value").textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  el("time-value").classList.toggle("low", t <= 30 && state.playing);
  el("score-value").textContent = state.score;
  el("hints-value").textContent = state.hintsLeft;
  el("timer-bar").style.width = `${Math.max(0, state.timeLeft / level().timeLimit * 100)}%`;
  el("hint-button").disabled = state.hintsLeft === 0 || !state.playing;
}

function drawPanel(ctx, twin) {
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  SCENES[level().scene](ctx, twin);
  // rings on the differences already found, on both pictures
  for (const i of state.found) {
    const d = level().differences[i];
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
    ctx.strokeStyle = "#e83e6b"; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(d.x + d.r * 0.58, d.y - d.r * 0.58, 11, 0, Math.PI * 2);
    ctx.fillStyle = "#e83e6b"; ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(d.x + d.r * 0.58 - 5, d.y - d.r * 0.58);
    ctx.lineTo(d.x + d.r * 0.58 - 1, d.y - d.r * 0.58 + 4);
    ctx.lineTo(d.x + d.r * 0.58 + 6, d.y - d.r * 0.58 - 5);
    ctx.stroke();
  }
  if (state.hintPulse && performance.now() < state.hintPulse.until) {
    const d = state.hintPulse.difference;
    const phase = (performance.now() % 700) / 700;
    ctx.beginPath(); ctx.arc(d.x, d.y, 26 + phase * 46, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,217,138,${1 - phase})`; ctx.lineWidth = 5; ctx.stroke();
  }
  for (const mark of state.wrongMarks) {
    if (mark.twin !== twin) continue;
    ctx.strokeStyle = "#e83e6b"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(mark.x - 11, mark.y - 11); ctx.lineTo(mark.x + 11, mark.y + 11);
    ctx.moveTo(mark.x + 11, mark.y - 11); ctx.lineTo(mark.x - 11, mark.y + 11);
    ctx.stroke();
  }
  if (state.ring.visible) {
    ctx.beginPath(); ctx.arc(state.ring.x, state.ring.y, 24, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffd98a"; ctx.lineWidth = 3.5;
    ctx.setLineDash([7, 6]); ctx.stroke(); ctx.setLineDash([]);
  }
}
function draw() { drawPanel(contexts[0], false); drawPanel(contexts[1], true); }

function markAt(x, y, twin) {
  if (!state.playing || state.paused) return;
  const hit = level().differences.findIndex((d, i) =>
    !state.found.has(i) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit >= 0) {
    state.found.add(hit);
    state.combo += 1;
    const points = 100 + (state.combo - 1) * 25;
    state.score += points;
    playFound(state.combo);
    el("message").textContent =
      `Found it — ${level().differences[hit].label}. +${points} points, ${remaining()} to go.`;
    if (remaining() === 0) finishLevel(true);
  } else {
    state.combo = 0; state.mistakes += 1;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ x, y, twin, until: performance.now() + 650 });
    playWrong();
    el("message").textContent = "Not there — minus 5 seconds. Keep hunting.";
    if (state.timeLeft <= 0) finishLevel(false);
  }
  updateHud(); draw();
}

function finishLevel(won) {
  state.playing = false;
  const last = state.levelIndex === LEVELS.length - 1;
  if (won) {
    const bonus = Math.ceil(state.timeLeft) * 2;
    state.score += bonus;
    playWin();
    el("overlay-title").textContent = last ? "You cleared Twin Harbor!" : "Level complete!";
    el("overlay-text").textContent =
      `All 7 differences found with ${Math.ceil(state.timeLeft)} seconds to spare ` +
      `(+${bonus} time bonus). Score: ${state.score}.`;
    el("overlay-button").textContent = last ? "Play again" : "Next level";
  } else {
    playLose();
    el("overlay-title").textContent = "Out of time";
    el("overlay-text").textContent =
      `${remaining()} difference${remaining() === 1 ? "" : "s"} stayed hidden. ` +
      `Score so far: ${state.score}. The twins are patient — try again.`;
    el("overlay-button").textContent = "Retry level";
  }
  el("overlay").hidden = false;
  updateHud(); draw();
}

function useHint() {
  if (!state.playing || state.paused || state.hintsLeft === 0) return;
  const hidden = level().differences.filter((_, i) => !state.found.has(i));
  const difference = hidden[Math.floor(Math.random() * hidden.length)];
  state.hintsLeft -= 1;
  state.hintPulse = { difference, until: performance.now() + 2400 };
  playHint();
  el("message").textContent = "The gold ring is circling one difference — look closely.";
  updateHud();
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  el("pause-button").textContent = state.paused ? "Resume (P)" : "Pause (P)";
  el("message").textContent = state.paused ? "Paused. The twins wait." :
    "Click a difference in either picture. Wrong clicks cost 5 seconds.";
}

function tick(now) {
  const dt = Math.min(0.1, (now - state.lastTick) / 1000 || 0);
  state.lastTick = now;
  if (state.playing && !state.paused && !shotMode) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; finishLevel(false); }
    updateHud();
  }
  const before = state.wrongMarks.length;
  state.wrongMarks = state.wrongMarks.filter((m) => now < m.until);
  if (state.hintPulse || before !== state.wrongMarks.length) draw();
  requestAnimationFrame(tick);
}

panels.forEach((panel, index) => {
  panel.addEventListener("click", (event) => {
    const box = panel.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * PANEL_W;
    const y = (event.clientY - box.top) / box.height * PANEL_H;
    state.ring = { x, y, visible: false };
    markAt(x, y, index === 1);
  });
});
el("hint-button").addEventListener("click", useHint);
el("pause-button").addEventListener("click", togglePause);
el("restart-button").addEventListener("click", () => startLevel(state.levelIndex));
el("sound-button").addEventListener("click", () => {
  setSoundEnabled(!isSoundEnabled());
  el("sound-button").textContent = `Sound: ${isSoundEnabled() ? "on" : "off"}`;
});
el("overlay-button").addEventListener("click", () => {
  const won = remaining() === 0;
  if (won && state.levelIndex < LEVELS.length - 1) startLevel(state.levelIndex + 1);
  else if (won) startLevel(0, false);
  else startLevel(state.levelIndex);
});
document.querySelectorAll("#level-select button").forEach((button) =>
  button.addEventListener("click", () => startLevel(Number(button.dataset.level))));

window.addEventListener("keydown", (event) => {
  const step = event.shiftKey ? 6 : 22;
  const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
  if (moves[event.key]) {
    state.ring.x = Math.min(PANEL_W - 8, Math.max(8, state.ring.x + moves[event.key][0]));
    state.ring.y = Math.min(PANEL_H - 8, Math.max(8, state.ring.y + moves[event.key][1]));
    state.ring.visible = true;
    event.preventDefault(); draw();
  } else if (event.key === "Enter" && state.ring.visible) {
    markAt(state.ring.x, state.ring.y, true);
  } else if (event.key.toLowerCase() === "h") useHint();
  else if (event.key.toLowerCase() === "p") togglePause();
});

// Deterministic states for the maker's screenshots: ?shot=play&level=2&found=3
function applyShotState() {
  const shotLevel = Math.min(LEVELS.length - 1, Math.max(0, Number(params.get("level") || 1) - 1));
  startLevel(shotLevel, false);
  const foundCount = Math.min(7, Math.max(0, Number(params.get("found") || 0)));
  for (let i = 0; i < foundCount; i++) state.found.add(i);
  state.score = foundCount * 125;
  state.timeLeft = level().timeLimit * 0.62;
  el("message").textContent = foundCount === 7
    ? "All seven found. The twins match again — for now."
    : `Found ${foundCount} of 7 — ${remaining()} still hiding in plain sight.`;
  if (params.get("shot") === "complete") finishLevel(true);
  updateHud(); draw();
}

if (shotMode) applyShotState(); else startLevel(0, false);
requestAnimationFrame(tick);
