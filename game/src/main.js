// THE MEMORY ATLAS — game flow, input, timer, and the atlas frame.
// Two plates of one picture: the original memory and the altered one.
// Click a difference on either plate to restore it; restore every plate
// before its time runs out to complete the atlas.

import { SCENES, PLATE_W, PLATE_H, TOTAL_DIFFS } from './scenes.js';
import { judgeClick, remainingCount, comboMultiplier, findScore, stageBonus, rankFor, formatTime, selectDiffs } from './differences.js';
import { AtlasAudio } from './audio.js';
import { rr, fillRR, circ, ell, poly, line, star, text, paperGrain } from './paint.js';

const W = 1280;
const H = 720;
const PLATE_L = 32;
const PLATE_R = 656;
const PLATE_Y = 124;
const INK = '#182b35';
const PAPER = '#f3e8d2';
const GOLD = '#c5a36a';
const TEAL = '#548f83';
const WARN = '#c36e56';
const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = '"Segoe UI", "Helvetica Neue", Arial, sans-serif';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const audio = new AtlasAudio();
const params = new URLSearchParams(location.search);
const shotMode = params.get('shot');

const game = {
  screen: 'title',
  stageIndex: 0,
  diffs: [],
  runSeed: 1,
  found: new Set(),
  foundAt: new Map(),
  timeLeft: 0,
  stageTime: 0,
  hints: 2,
  hintDiff: null,
  hintUntil: 0,
  misses: 0,
  clicks: 0,
  chain: 0,
  chainUntil: 0,
  score: 0,
  stageScore: 0,
  totalMisses: 0,
  totalHints: 0,
  totalClicks: 0,
  maxChain: 0,
  elapsed: 0,
  ripples: [],
  sparks: [],
  message: '',
  messageUntil: 0,
  paused: false,
  relaxed: false,
  endless: false,
  endlessCount: 0,
  lastTickSecond: -1,
  buttons: [],
  hover: null,
  best: Number(localStorage.getItem('memory-atlas-best') || 0),
};

function scene() {
  return SCENES[game.stageIndex];
}

function announce(msg) {
  if (statusEl) statusEl.textContent = msg;
}

function say(msg, seconds = 2.4) {
  game.message = msg;
  game.messageUntil = performance.now() + seconds * 1000;
}

function startStage(index, keepScore = true, seed = null) {
  game.stageIndex = index;
  // Each expedition deals a fresh selection from the plate's candidate
  // pool; the seed makes the deal reproducible for verification.
  const dealSeed = seed ?? (game.runSeed * 131 + index * 17 + Math.floor(Math.random() * 100000));
  game.diffs = selectDiffs(scene(), dealSeed);
  game.found = new Set();
  game.foundAt = new Map();
  game.timeLeft = game.relaxed ? Infinity : scene().seconds;
  game.stageTime = scene().seconds;
  game.hints = 2;
  game.hintDiff = null;
  game.misses = 0;
  game.clicks = 0;
  game.chain = 0;
  game.stageScore = 0;
  game.ripples = [];
  game.sparks = [];
  game.paused = false;
  game.lastTickSecond = -1;
  if (!keepScore) {
    game.score = 0;
    game.totalMisses = 0;
    game.totalHints = 0;
    game.totalClicks = 0;
    game.maxChain = 0;
    game.elapsed = 0;
  }
  game.screen = 'play';
  audio.page();
  announce(`${scene().chapter}: ${scene().name}. ${game.diffs.length} differences to find.`);
}

function startCampaign() {
  game.endless = false;
  game.runSeed = 1 + Math.floor(Math.random() * 1000000);
  startStage(0, false, game.runSeed);
}

function startEndless() {
  game.endless = true;
  game.endlessCount = 0;
  game.runSeed = 1 + Math.floor(Math.random() * 1000000);
  startStage(Math.floor(Math.random() * SCENES.length), false, game.runSeed);
  say('Endless Expedition — the atlas keeps changing…', 3);
}

function activeAlt() {
  // Patch alpha per difference: 1 while unfound, then a short golden
  // fade as the found detail heals back into the painting.
  const alt = new Map();
  const now = performance.now();
  for (const d of game.diffs) {
    if (!game.found.has(d.id)) alt.set(d.id, 1);
    else {
      const age = now - (game.foundAt.get(d.id) || 0);
      if (age < 650) alt.set(d.id, 1 - age / 650);
    }
  }
  return alt;
}

function burst(x, y, plateX) {
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const sp = 40 + Math.random() * 90;
    game.sparks.push({ x, y, plateX, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 24, born: performance.now(), life: 650 + Math.random() * 350 });
  }
}

function onPlateClick(px, py) {
  if (game.screen !== 'play' || game.paused) return;
  const { result, diff } = judgeClick(game.diffs, game.found, px, py);
  const now = performance.now();
  if (result === 'already') {
    say('Already restored — that detail is safe.');
    return;
  }
  game.clicks++;
  game.totalClicks++;
  if (result === 'found') {
    game.found.add(diff.id);
    game.foundAt.set(diff.id, now);
    game.chain = now < game.chainUntil ? game.chain + 1 : 1;
    game.chainUntil = now + 8000;
    game.maxChain = Math.max(game.maxChain, game.chain);
    const gained = findScore(game.chain, game.timeLeft);
    game.score += gained;
    game.stageScore += gained;
    burst(PLATE_L + diff.x, PLATE_Y + diff.y, PLATE_L);
    burst(PLATE_R + diff.x, PLATE_Y + diff.y, PLATE_R);
    audio.found(game.chain);
    const left = remainingCount(game.diffs, game.found);
    say(left > 0 ? `Restored: ${diff.label}.  +${gained}` : `Restored: ${diff.label}!`);
    announce(`Found ${diff.label}. ${left} remaining.`);
    if (game.hintDiff && game.hintDiff.id === diff.id) game.hintDiff = null;
    if (left === 0) stageCleared();
  } else {
    game.misses++;
    game.totalMisses++;
    game.chain = 0;
    if (!game.relaxed) game.timeLeft = Math.max(0, game.timeLeft - 5);
    game.ripples.push({ x: px, y: py, born: now });
    audio.miss();
    say(game.relaxed ? 'Nothing changed there.' : 'Nothing changed there.  −5 seconds');
    if (game.timeLeft <= 0) stageTimedOut();
  }
}

function useHint() {
  if (game.screen !== 'play' || game.paused) return;
  if (game.hints <= 0) {
    say('No hints left on this plate.');
    return;
  }
  if (!game.relaxed && game.timeLeft <= 10) {
    say('Too late for a hint — trust your eyes!');
    return;
  }
  const unfound = game.diffs.filter((d) => !game.found.has(d.id));
  if (!unfound.length) return;
  game.hints--;
  game.totalHints++;
  game.chain = 0;
  if (!game.relaxed) game.timeLeft -= 10;
  game.hintDiff = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintUntil = performance.now() + 2400;
  audio.hint();
  say(game.relaxed ? 'The atlas glows near a changed detail…' : 'The atlas glows near a changed detail…  −10 seconds');
}

function stageCleared() {
  const bonus = stageBonus(game.relaxed ? 0 : game.timeLeft, game.misses, 2 - game.hints);
  game.score += bonus;
  game.stageScore += bonus;
  game.screen = 'clear';
  audio.clear();
  announce(`Memory restored. Bonus ${bonus}.`);
}

function stageTimedOut() {
  if (game.screen !== 'play') return;
  game.screen = 'timeout';
  audio.unresolved();
  announce('Time ran out. The memory is unresolved.');
}

function nextStage() {
  if (game.endless) {
    game.endlessCount++;
    let next = Math.floor(Math.random() * SCENES.length);
    if (next === game.stageIndex) next = (next + 1) % SCENES.length;
    const keep = game.score;
    startStage(next, true, game.runSeed + game.endlessCount * 977);
    game.score = keep;
    return;
  }
  if (game.stageIndex + 1 < SCENES.length) {
    startStage(game.stageIndex + 1, true, game.runSeed + (game.stageIndex + 1) * 131);
  } else {
    game.screen = 'final';
    if (game.score > game.best) {
      game.best = game.score;
      localStorage.setItem('memory-atlas-best', String(game.best));
    }
    audio.fanfare();
  }
}

// ------------------------------------------------------------- drawing
function frame() {
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 820);
  g.addColorStop(0, 'rgba(84,143,131,0.14)');
  g.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(197,163,106,0.55)';
  ctx.lineWidth = 2;
  rr(ctx, 12, 12, W - 24, H - 24, 14);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(197,163,106,0.25)';
  rr(ctx, 18, 18, W - 36, H - 36, 11);
  ctx.stroke();
  for (const [x, y] of [[30, 30], [W - 30, 30], [30, H - 30], [W - 30, H - 30]]) {
    star(ctx, x, y, 7, GOLD, 0.85);
  }
}

function button(id, x, y, w, h, label, opts = {}) {
  const hover = game.hover === id;
  fillRR(ctx, x, y, w, h, 10, opts.primary ? (hover ? '#d8b87e' : GOLD) : hover ? 'rgba(243,232,210,0.18)' : 'rgba(243,232,210,0.08)');
  ctx.strokeStyle = opts.primary ? '#8a6d3f' : 'rgba(197,163,106,0.8)';
  ctx.lineWidth = 2;
  rr(ctx, x, y, w, h, 10);
  ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 1, opts.size || 21, opts.primary ? INK : PAPER, 'center', 700, SERIF);
  game.buttons.push({ id, x, y, w, h });
}

function drawPlate(x, y, drawFn, alt, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  fillRR(ctx, -7, -7, PLATE_W + 14, PLATE_H + 14, 8, PAPER);
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.save();
  rr(ctx, 0, 0, PLATE_W, PLATE_H, 4);
  ctx.clip();
  drawFn(ctx, alt);
  ctx.restore();
  ctx.strokeStyle = 'rgba(138,109,63,0.85)';
  ctx.lineWidth = 2;
  rr(ctx, -7, -7, PLATE_W + 14, PLATE_H + 14, 8);
  ctx.stroke();
  ctx.restore();
}

function drawMarker(x, y, r, born, now) {
  const ageMs = now - born;
  const age = Math.min(1, ageMs / 420);
  const ease = 1 - Math.pow(1 - age, 3);
  const rad = r * (1.55 - 0.55 * ease);
  ctx.save();
  // a brief golden bloom on the moment of finding, then it settles
  if (ageMs < 900) {
    const glowA = 0.5 * (1 - ageMs / 900);
    const g = ctx.createRadialGradient(x, y, 2, x, y, rad * 1.9);
    g.addColorStop(0, `rgba(255,216,115,${glowA})`);
    g.addColorStop(1, 'rgba(255,216,115,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad * 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(255,216,115,${glowA + 0.25})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, rad + 5 + (ageMs / 900) * 14, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.35 + 0.65 * ease;
  ctx.strokeStyle = '#ffd873';
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.arc(x, y, rad + 2.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.stroke();
  // small check badge at the ring's shoulder
  const bx = x + rad * 0.74;
  const by = y - rad * 0.74;
  circ(ctx, bx, by, 9.5, TEAL);
  ctx.strokeStyle = '#fff8e6';
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 4.4, by);
  ctx.lineTo(bx - 1.3, by + 3.6);
  ctx.lineTo(bx + 4.8, by - 4);
  ctx.stroke();
  ctx.restore();
}

function markerOf(d) {
  return d.marker || { x: d.x, y: d.y, r: Math.min(30, d.r) };
}

function drawPlay(now) {
  const sc = scene();
  const left = remainingCount(game.diffs, game.found);
  // header
  text(ctx, 'THE MEMORY ATLAS', 44, 46, 25, GOLD, 'left', 700, SERIF);
  text(ctx, 'Every detail holds a memory.', 44, 74, 16, 'rgba(243,232,210,0.75)', 'left', 400, SERIF);
  text(ctx, sc.chapter, W / 2, 42, 17, GOLD, 'center', 700, SANS);
  text(ctx, sc.name, W / 2, 72, 31, PAPER, 'center', 700, SERIF);
  // time + remaining, big enough to read at thumbnail size
  const danger = !game.relaxed && game.timeLeft <= 30;
  text(ctx, game.relaxed ? 'RELAXED' : 'TIME LEFT', 1006, 30, 15, 'rgba(243,232,210,0.7)', 'center', 700, SANS);
  text(ctx, game.relaxed ? '∞' : formatTime(game.timeLeft), 1006, 60, 38, danger ? '#e88a72' : PAPER, 'center', 800, SANS);
  text(ctx, 'REMAINING', 1162, 30, 15, 'rgba(243,232,210,0.7)', 'center', 700, SANS);
  circ(ctx, 1162, 60, 23, left === 0 ? TEAL : WARN);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(1162, 60, 23, 0, Math.PI * 2); ctx.stroke();
  text(ctx, String(left), 1162, 62, 30, '#fff8e6', 'center', 800, SANS);
  // timer bar
  const frac = game.relaxed ? 1 : Math.max(0, game.timeLeft / game.stageTime);
  fillRR(ctx, 32, 90, W - 64, 9, 5, 'rgba(243,232,210,0.16)');
  fillRR(ctx, 32, 90, (W - 64) * frac, 9, 5, danger ? WARN : TEAL);
  // plate labels
  text(ctx, 'ORIGINAL MEMORY', PLATE_L + PLATE_W / 2, 108, 16, 'rgba(243,232,210,0.85)', 'center', 700, SANS);
  text(ctx, 'ALTERED MEMORY', PLATE_R + PLATE_W / 2, 108, 16, '#e8c98f', 'center', 700, SANS);
  // plates
  drawPlate(PLATE_L, PLATE_Y, sc.draw, new Set());
  drawPlate(PLATE_R, PLATE_Y, sc.draw, activeAlt());
  // Every effect that lives on a painting — hint glow, found markers,
  // miss ripples, golden sparks — is clipped to that plate's picture
  // area, so nothing ever spills onto the frame or the UI.
  game.ripples = game.ripples.filter((r) => now - r.born < 550);
  game.sparks = game.sparks.filter((s) => now - s.born < s.life);
  for (const ox of [PLATE_L, PLATE_R]) {
    ctx.save();
    rr(ctx, ox, PLATE_Y, PLATE_W, PLATE_H, 4);
    ctx.clip();
    if (game.hintDiff && now < game.hintUntil) {
      const pulse = 0.55 + 0.45 * Math.sin(now / 160);
      // A dark under-stroke keeps the gold dashes readable on the
      // bright garden and market plates, not only on night scenes.
      for (const [style, width, offset] of [['rgba(43,32,20,0.6)', 7.5, 9], ['#ffd873', 4, 0]]) {
        ctx.save();
        ctx.globalAlpha = 0.4 + 0.45 * pulse;
        ctx.strokeStyle = style;
        ctx.lineWidth = width;
        ctx.setLineDash([10, 8]);
        ctx.lineDashOffset = offset;
        ctx.beginPath();
        ctx.arc(ox + game.hintDiff.x, PLATE_Y + game.hintDiff.y, game.hintDiff.r + 22 + pulse * 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      circ(ctx, ox + game.hintDiff.x, PLATE_Y + game.hintDiff.y, game.hintDiff.r + 30, 'rgba(255,216,115,0.10)');
    }
    for (const d of game.diffs) {
      if (!game.found.has(d.id)) continue;
      const m = markerOf(d);
      drawMarker(ox + m.x, PLATE_Y + m.y, m.r, game.foundAt.get(d.id) || 0, now);
    }
    for (const r of game.ripples) {
      const age = (now - r.born) / 550;
      ctx.save();
      ctx.globalAlpha = 1 - age;
      ctx.strokeStyle = WARN;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.arc(ox + r.x, PLATE_Y + r.y, 8 + age * 26, 0, Math.PI * 2);
      ctx.stroke();
      line(ctx, ox + r.x - 7, PLATE_Y + r.y - 7, ox + r.x + 7, PLATE_Y + r.y + 7, WARN, 3);
      line(ctx, ox + r.x + 7, PLATE_Y + r.y - 7, ox + r.x - 7, PLATE_Y + r.y + 7, WARN, 3);
      ctx.restore();
    }
    for (const s of game.sparks) {
      if (s.plateX !== ox) continue;
      const t = (now - s.born) / 1000;
      const age = (now - s.born) / s.life;
      star(ctx, s.x + s.vx * t, s.y + s.vy * t + 60 * t * t, 5 * (1 - age) + 1.5, '#ffd873', 1 - age);
    }
    ctx.restore();
  }
  // message ribbon OUTSIDE the plates, so feedback never hides a detail;
  // when quiet it carries the controls reminder instead
  const ribbonY = PLATE_Y + PLATE_H + 10;
  const showing = game.message && now < game.messageUntil;
  const ribbonText = showing
    ? game.message
    : 'Click a changed detail on either plate · H hint · Esc pause · M mute';
  const rw = Math.max(430, ribbonText.length * 9.6);
  fillRR(ctx, W / 2 - rw / 2, ribbonY, rw, 28, 14, showing ? 'rgba(84,143,131,0.30)' : 'rgba(243,232,210,0.07)');
  ctx.strokeStyle = showing ? GOLD : 'rgba(197,163,106,0.4)';
  ctx.lineWidth = 1.8;
  rr(ctx, W / 2 - rw / 2, ribbonY, rw, 28, 14);
  ctx.stroke();
  text(ctx, ribbonText, W / 2, ribbonY + 15, showing ? 18 : 15.5, showing ? PAPER : 'rgba(243,232,210,0.66)', 'center', showing ? 600 : 400, SANS);
  // bottom bar: progress dots (lighting left to right), combo, score, actions
  const barY = 666;
  text(ctx, 'FOUND', 44, barY + 2, 14, 'rgba(243,232,210,0.7)', 'left', 700, SANS);
  game.diffs.forEach((d, i) => {
    const x = 118 + i * 32;
    const lit = i < game.found.size;
    circ(ctx, x, barY + 2, 11, lit ? TEAL : 'rgba(243,232,210,0.14)');
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(x, barY + 2, 11, 0, Math.PI * 2); ctx.stroke();
    if (lit) text(ctx, '✓', x, barY + 3, 14, '#fff8e6', 'center', 800, SANS);
  });
  const chainLive = now < game.chainUntil && game.chain > 1;
  if (chainLive) {
    const remain = Math.min(1, Math.max(0, (game.chainUntil - now) / 8000));
    fillRR(ctx, 452, barY - 24, 184, 50, 12, 'rgba(195,110,86,0.22)');
    ctx.strokeStyle = WARN;
    ctx.lineWidth = 2;
    rr(ctx, 452, barY - 24, 184, 50, 12);
    ctx.stroke();
    text(ctx, `COMBO ×${comboMultiplier(game.chain).toFixed(1)}`, 544, barY - 6, 22, '#ffd873', 'center', 800, SANS);
    fillRR(ctx, 468, barY + 12, 152 * remain, 6, 3, '#ffd873');
  } else {
    text(ctx, sc.place, 544, barY + 2, 18, 'rgba(243,232,210,0.72)', 'center', 400, SERIF);
  }
  text(ctx, 'SCORE', 696, barY - 14, 14, 'rgba(243,232,210,0.7)', 'center', 700, SANS);
  text(ctx, String(game.score), 696, barY + 14, 29, PAPER, 'center', 800, SANS);
  button('hint', 770, barY - 24, 168, 50, `✦ HINT × ${game.hints}`, { size: 20 });
  button('pause', 950, barY - 24, 128, 50, game.paused ? '▶ RESUME' : '❚❚ PAUSE', { size: 18 });
  button('mute', 1090, barY - 24, 146, 50, audio.muted ? 'SOUND OFF' : 'SOUND ON', { size: 17 });
  if (game.paused) {
    ctx.fillStyle = 'rgba(16,28,36,0.72)';
    ctx.fillRect(0, 0, W, H);
    text(ctx, 'PAUSED', W / 2, 300, 54, PAPER, 'center', 700, SERIF);
    text(ctx, 'The atlas holds its breath.', W / 2, 348, 20, 'rgba(243,232,210,0.8)', 'center', 400, SERIF);
    button('resume', W / 2 - 130, 392, 260, 56, 'RESUME', { primary: true });
    button('quit', W / 2 - 130, 462, 260, 52, 'BACK TO TITLE');
  }
}

function drawTitle(now) {
  // an open atlas: two plates peeking behind the title
  drawPlate(40, 318, SCENES[0].draw, new Set(), 0.6);
  drawPlate(884, 318, SCENES[4].draw, new Set(), 0.6);
  ctx.fillStyle = 'rgba(24,43,53,0.34)';
  ctx.fillRect(0, 0, W, H);
  text(ctx, '✦  ✦  ✦', W / 2, 84, 22, GOLD, 'center', 700, SERIF);
  text(ctx, 'THE MEMORY ATLAS', W / 2, 142, 72, PAPER, 'center', 700, SERIF);
  line(ctx, W / 2 - 240, 188, W / 2 + 240, 188, GOLD, 2.4);
  circ(ctx, W / 2, 188, 5, GOLD);
  text(ctx, 'Every detail holds a memory.', W / 2, 224, 27, '#e8c98f', 'center', 400, SERIF);
  text(ctx, 'Five plates of a travelling atlas have been quietly altered.', W / 2, 262, 20, 'rgba(243,232,210,0.88)', 'center', 400, SANS);
  text(ctx, `Compare each pair, click the ${TOTAL_DIFFS} changed details, and restore the world.`, W / 2, 292, 20, 'rgba(243,232,210,0.88)', 'center', 400, SANS);
  button('play', W / 2 - 150, 336, 300, 64, '▶  OPEN THE ATLAS', { primary: true, size: 24 });
  button('how', W / 2 - 150, 418, 300, 54, 'HOW TO PLAY', { size: 21 });
  button('collection', W / 2 - 150, 486, 300, 54, 'MEMORY COLLECTION', { size: 20 });
  button('relax', W / 2 - 150, 552, 300, 46, game.relaxed ? 'RELAXED MODE: ON ∞' : 'RELAXED MODE: OFF', { size: 17 });
  if (game.best > 0) text(ctx, `Best restoration: ${game.best} points`, W / 2, 578, 19, GOLD, 'center', 600, SANS);
  text(ctx, 'Mouse + keyboard · H hint · Esc pause · M mute · Enter confirm', W / 2, 664, 16, 'rgba(243,232,210,0.65)', 'center', 400, SANS);
  void now;
}

function drawHow() {
  text(ctx, 'HOW TO PLAY', W / 2, 76, 44, PAPER, 'center', 700, SERIF);
  line(ctx, W / 2 - 180, 112, W / 2 + 180, 112, GOLD, 2.4);
  drawPlate(64, 168, SCENES[0].draw, new Set(), 0.62);
  const alt = new Set(SCENES[0].pool.slice(0, SCENES[0].count).map((d) => d.id));
  drawPlate(848, 168, SCENES[0].draw, alt, 0.62);
  text(ctx, 'ORIGINAL', 64 + PLATE_W * 0.31, 150, 16, 'rgba(243,232,210,0.85)', 'center', 700, SANS);
  text(ctx, 'ALTERED', 848 + PLATE_W * 0.31, 150, 16, '#e8c98f', 'center', 700, SANS);
  const d0 = SCENES[0].pool[0];
  drawMarker(64 + d0.x * 0.62, 168 + d0.y * 0.62, 24, performance.now() - 1000, performance.now());
  drawMarker(848 + d0.x * 0.62, 168 + d0.y * 0.62, 24, performance.now() - 1000, performance.now());
  const lines = [
    ['COMPARE', 'Two near-identical plates.'],
    ['CLICK', 'Click a changed detail on either plate.'],
    ['RESTORE', 'Twin markers; the altered plate heals.'],
    ['HINT ×2', 'Press H for a guiding glow. −10 sec.'],
    ['CAREFUL', 'A wrong click costs 5 seconds.'],
    ['COMBO', 'Quick finds chain up to ×3 score.'],
  ];
  lines.forEach(([head, body], i) => {
    const y = 512 + i * 0; // replaced below
    void y;
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 92 + col * 392;
    const yy = 528 + row * 74;
    star(ctx, x, yy - 14, 8, GOLD);
    text(ctx, head, x + 20, yy - 14, 19, GOLD, 'left', 800, SANS);
    text(ctx, body, x + 20, yy + 14, 16.5, 'rgba(243,232,210,0.88)', 'left', 400, SANS);
  });
  button('back', W / 2 - 120, 648, 240, 50, 'BACK', { primary: true });
}

function statBlock(x, y, label, value) {
  text(ctx, label, x, y, 15, 'rgba(243,232,210,0.7)', 'center', 700, SANS);
  text(ctx, value, x, y + 34, 34, PAPER, 'center', 800, SANS);
}

function drawClear() {
  const sc = scene();
  text(ctx, 'MEMORY RESTORED', W / 2, 64, 46, PAPER, 'center', 700, SERIF);
  text(ctx, `${sc.chapter} · ${sc.name} — every detail is home again.`, W / 2, 104, 20, '#e8c98f', 'center', 400, SERIF);
  if (sc.story) text(ctx, `“${sc.story}”`, W / 2, 132, 17, 'rgba(243,232,210,0.85)', 'center', 400, SERIF);
  const scale = 0.8;
  drawPlate(W / 2 - PLATE_W * scale / 2, 150, sc.draw, new Set(), scale);
  for (const d of game.diffs) {
    const m = markerOf(d);
    drawMarker(W / 2 - PLATE_W * scale / 2 + m.x * scale, 150 + m.y * scale, m.r * scale, performance.now() - 1000, performance.now());
  }
  const y = 150 + PLATE_H * scale + 42;
  statBlock(300, y, 'TIME LEFT', game.relaxed ? '∞' : formatTime(game.timeLeft));
  statBlock(520, y, 'WRONG CLICKS', String(game.misses));
  statBlock(740, y, 'HINTS USED', String(2 - game.hints));
  statBlock(960, y, 'PLATE SCORE', String(game.stageScore));
  const last = !game.endless && game.stageIndex + 1 >= SCENES.length;
  button('next', W / 2 - 170, y + 72, 340, 58, last ? 'COMPLETE THE ATLAS ✦' : 'NEXT CHAPTER ▶', { primary: true, size: 23 });
}

function drawTimeout() {
  const sc = scene();
  const left = remainingCount(game.diffs, game.found);
  text(ctx, 'MEMORY UNRESOLVED', W / 2, 92, 48, PAPER, 'center', 700, SERIF);
  text(ctx, `${sc.name} faded with ${left} detail${left === 1 ? '' : 's'} still altered.`, W / 2, 140, 21, '#e8c98f', 'center', 400, SERIF);
  drawPlate(W / 2 - PLATE_W * 0.42, 176, sc.draw, activeAlt(), 0.84);
  ctx.fillStyle = 'rgba(24,43,53,0.35)';
  ctx.fillRect(W / 2 - PLATE_W * 0.42, 176, PLATE_W * 0.84, PLATE_H * 0.84);
  for (const d of game.diffs) {
    if (game.found.has(d.id)) {
      const m = markerOf(d);
      drawMarker(W / 2 - PLATE_W * 0.42 + m.x * 0.84, 176 + m.y * 0.84, m.r * 0.84, performance.now() - 1000, performance.now());
    }
  }
  text(ctx, `Found ${game.found.size} of ${game.diffs.length}`, W / 2, 176 + PLATE_H * 0.84 + 42, 24, PAPER, 'center', 700, SANS);
  button('retry', W / 2 - 260, 176 + PLATE_H * 0.84 + 72, 240, 56, '↻ TRY AGAIN', { primary: true, size: 22 });
  button('quit', W / 2 + 20, 176 + PLATE_H * 0.84 + 72, 240, 56, 'TITLE', { size: 22 });
}

function drawFinal() {
  text(ctx, '✦ ATLAS COMPLETE ✦', W / 2, 72, 50, PAPER, 'center', 700, SERIF);
  text(ctx, 'All five plates restored. The world remembers itself again.', W / 2, 114, 20, '#e8c98f', 'center', 400, SERIF);
  SCENES.forEach((sc, i) => {
    const x = 52 + i * 240;
    drawPlate(x, 152, sc.draw, new Set(), 0.36);
    text(ctx, sc.name.replace('THE ', ''), x + PLATE_W * 0.18, 152 + PLATE_H * 0.36 + 30, 15, GOLD, 'center', 700, SANS);
    text(ctx, `${sc.count} details ✓`, x + PLATE_W * 0.18, 152 + PLATE_H * 0.36 + 54, 15, 'rgba(243,232,210,0.8)', 'center', 400, SANS);
  });
  const accuracy = game.totalClicks ? (TOTAL_DIFFS / game.totalClicks) : 1;
  const y = 452;
  statBlock(220, y, 'TOTAL SCORE', String(game.score));
  statBlock(470, y, 'ACCURACY', `${Math.round(accuracy * 100)}%`);
  statBlock(700, y, 'BEST COMBO', `×${comboMultiplier(game.maxChain).toFixed(1)}`);
  statBlock(930, y, 'HINTS USED', String(game.totalHints));
  text(ctx, rankFor(game.score, accuracy), W / 2, y + 96, 30, '#ffd873', 'center', 700, SERIF);
  if (game.best > 0) text(ctx, `Best restoration: ${game.best}`, W / 2, y + 130, 17, 'rgba(243,232,210,0.75)', 'center', 400, SANS);
  button('again', 236, 624, 300, 56, '↻ NEW EXPEDITION', { primary: true, size: 21 });
  button('endless', 560, 624, 300, 56, '∞ ENDLESS EXPEDITION', { size: 20 });
  button('quit', 884, 624, 180, 56, 'TITLE', { size: 21 });
}

function drawCollection() {
  text(ctx, 'MEMORY COLLECTION', W / 2, 76, 42, PAPER, 'center', 700, SERIF);
  text(ctx, 'The five plates of the atlas, as they were first painted.', W / 2, 116, 19, '#e8c98f', 'center', 400, SERIF);
  SCENES.forEach((sc, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const scale = 0.44;
    const x = (W - 3 * PLATE_W * scale - 2 * 64) / 2 + col * (PLATE_W * scale + 64) + (row === 1 ? (PLATE_W * scale + 64) / 2 : 0);
    const y = 140 + row * (PLATE_H * scale + 42);
    drawPlate(x, y, sc.draw, new Set(), scale);
    text(ctx, `${sc.chapter} · ${sc.name}`, x + PLATE_W * scale / 2, y + PLATE_H * scale + 24, 15, GOLD, 'center', 700, SANS);
  });
  button('back', W / 2 - 120, 648, 240, 50, 'BACK', { primary: true });
}

// ---------------------------------------------------------------- input
function toLogical(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * W,
    y: ((ev.clientY - rect.top) / rect.height) * H,
  };
}

function pressButton(id) {
  audio.ensure();
  if (id === 'play' || id === 'again') startCampaign();
  else if (id === 'how') { game.screen = 'how'; audio.page(); }
  else if (id === 'collection') { game.screen = 'collection'; audio.page(); }
  else if (id === 'back' || id === 'quit') { game.screen = 'title'; game.paused = false; audio.page(); }
  else if (id === 'hint') useHint();
  else if (id === 'pause' || id === 'resume') { game.paused = !game.paused; audio.page(); }
  else if (id === 'mute') { audio.muted = !audio.muted; say(audio.muted ? 'Sound off.' : 'Sound on.'); }
  else if (id === 'next') nextStage();
  else if (id === 'relax') { game.relaxed = !game.relaxed; audio.page(); }
  else if (id === 'retry') startStage(game.stageIndex, true);
  else if (id === 'endless') startEndless();
}

canvas.addEventListener('pointerdown', (ev) => {
  audio.ensure();
  const { x, y } = toLogical(ev);
  for (const b of game.buttons) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      pressButton(b.id);
      return;
    }
  }
  if (game.screen === 'play' && !game.paused) {
    if (x >= PLATE_L && x <= PLATE_L + PLATE_W && y >= PLATE_Y && y <= PLATE_Y + PLATE_H) {
      onPlateClick(x - PLATE_L, y - PLATE_Y);
    } else if (x >= PLATE_R && x <= PLATE_R + PLATE_W && y >= PLATE_Y && y <= PLATE_Y + PLATE_H) {
      onPlateClick(x - PLATE_R, y - PLATE_Y);
    }
  }
});

canvas.addEventListener('pointermove', (ev) => {
  const { x, y } = toLogical(ev);
  game.hover = null;
  for (const b of game.buttons) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) game.hover = b.id;
  }
  canvas.style.cursor = game.hover ? 'pointer' : game.screen === 'play' ? 'crosshair' : 'default';
});

window.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  if (key === 'm') { audio.muted = !audio.muted; say(audio.muted ? 'Sound off.' : 'Sound on.'); }
  else if (key === 'h') useHint();
  else if (key === 'escape') {
    if (game.screen === 'play') game.paused = !game.paused;
    else if (game.screen === 'how' || game.screen === 'collection') game.screen = 'title';
  } else if (key === 'enter') {
    if (game.screen === 'title') startCampaign();
    else if (game.screen === 'clear') nextStage();
    else if (game.screen === 'timeout') startStage(game.stageIndex, true);
    else if (game.screen === 'final') startCampaign();
  }
});

function resize() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.width = Math.round(W * scale * (window.devicePixelRatio || 1));
  canvas.height = Math.round(H * scale * (window.devicePixelRatio || 1));
  canvas.style.width = `${Math.round(W * scale)}px`;
  canvas.style.height = `${Math.round(H * scale)}px`;
}
window.addEventListener('resize', resize);
resize();

// ------------------------------------------------------- screenshot poses
// Real game states, posed through the same rules a player uses, so the
// entry screenshots show genuine play: markers, counter, timer, hints.
function pose(stageIndex, foundIds, opts = {}) {
  startStage(stageIndex, false, 1);
  game.diffs = scene().pool.slice(0, scene().count);
  const now = performance.now();
  for (const id of foundIds) {
    game.found.add(id);
    game.foundAt.set(id, now - 900);
  }
  game.score = opts.score ?? 0;
  game.timeLeft = opts.timeLeft ?? scene().seconds - 37;
  game.hints = opts.hints ?? 2;
  game.chain = opts.chain ?? 0;
  game.chainUntil = now + 7000;
  if (opts.hintId) {
    game.hintDiff = game.diffs.find((d) => d.id === opts.hintId);
    game.hintUntil = now + 60000;
  }
  if (opts.message) say(opts.message, 600);
}

if (shotMode === 'cover') {
  pose(4, ['f-lantern-ur', 'f-window-l', 'f-moon'], { score: 2450, timeLeft: 161, hints: 2, chain: 3, message: 'Restored: the moon over the roofs.  +175' });
} else if (shotMode === 'market') {
  pose(2, ['m-oranges', 'm-clock'], { score: 1180, timeLeft: 128, hints: 1, chain: 2, message: 'Restored: the clock face.  +150' });
} else if (shotMode === 'hint') {
  pose(1, ['g-can', 'g-pot-r'], { score: 960, timeLeft: 104, hints: 1, chain: 2, hintId: 'g-basket-l', message: 'The atlas glows near a changed detail…  −10 seconds' });
} else if (shotMode === 'final') {
  game.screen = 'final';
  game.score = 8240;
  game.best = Math.max(game.best, 8240);
  game.totalClicks = 44;
  game.totalHints = 3;
  game.maxChain = 5;
} else if (shotMode === 'how') {
  game.screen = 'how';
} else if (shotMode === 'collection') {
  game.screen = 'collection';
} else if (shotMode === 'clear') {
  pose(0, SCENES[0].pool.slice(0, SCENES[0].count).map((d) => d.id), { score: 1320, timeLeft: 64 });
  game.stageScore = 1320;
  game.screen = 'clear';
} else if (params.has('stage')) {
  const idx = Math.min(SCENES.length - 1, Math.max(0, Number(params.get('stage')) || 0));
  const n = Math.min(SCENES[idx].count - 1, Math.max(0, Number(params.get('found')) || 0));
  pose(idx, SCENES[idx].pool.slice(0, n).map((d) => d.id), { score: 900, chain: n > 1 ? 2 : 0 });
}

// ----------------------------------------------------------------- loop
let last = performance.now();
function tick(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (game.screen === 'play' && !game.paused && !shotMode && !params.has('stage')) {
    if (!game.relaxed) game.timeLeft -= dt;
    game.elapsed += dt;
    const whole = Math.ceil(game.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== game.lastTickSecond) {
      game.lastTickSecond = whole;
      audio.tick();
    }
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      stageTimedOut();
    }
  }
  game.buttons = [];
  frame();
  if (game.screen === 'title') drawTitle(now);
  else if (game.screen === 'how') drawHow();
  else if (game.screen === 'collection') drawCollection();
  else if (game.screen === 'play') drawPlay(now);
  else if (game.screen === 'clear') drawClear();
  else if (game.screen === 'timeout') drawTimeout();
  else if (game.screen === 'final') drawFinal();
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Exposed for the maker's own verification (not used by the game itself).
window.__atlas = { game, SCENES, startStage, onPlateClick, useHint, TOTAL_DIFFS, selectDiffs };
