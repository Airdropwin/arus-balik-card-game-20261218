import { createGame, composeShot, play, endTurn } from './state.js';
import { chooseCard } from './ai.js';
import { render, cardHTML } from './render.js';
import { bindInput } from './input.js';
import { unlock, sound, toggleMute } from './audio.js';
const params = new URLSearchParams(location.search);
const rawSeed = Number(params.get('seed'));
const seed = params.has('seed') && Number.isFinite(rawSeed) ? rawSeed >>> 0 : Date.now() >>> 0;
const mode = params.get('shot');
let frozen = ['start', 'play', 'end', 'loss'].includes(mode);
const stage = document.querySelector('#stage'), fx = document.querySelector('#fx');
if (frozen) document.body.classList.add('shot');
let state = mode && mode !== 'start' && frozen ? composeShot(seed, mode) : { phase: 'title' };
const view = { difficulty: 'Normal', busy: false, hint: '' };
let generation = 0;
function resize() {
  const scale = Math.min(innerWidth / 1440, innerHeight / 900);
  stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
}
addEventListener('resize', resize); resize();
const paint = () => render(state, view);
function start() {
  generation++; frozen = false; document.body.classList.remove('shot'); fx.replaceChildren(); view.busy = false; view.hint = '';
  state = createGame(seed, view.difficulty); paint(); sound('tide');
}
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
function burst(side, amount, type) {
  if (frozen) return;
  const x = side === 'player' ? 1295 : 145, y = side === 'player' ? 440 : 345;
  const n = document.createElement('span'); n.className = `floating-number ${type}`; n.textContent = type === 'heal' ? `+${amount}` : type === 'shield' ? `◇ ${amount}` : amount ? `−${amount}` : 'BLOCKED';
  n.style.left = `${x}px`; n.style.top = `${y}px`; fx.append(n); setTimeout(() => n.remove(), 1300);
  for (let i = 0; i < 12; i++) {
    const dot = document.createElement('i'); dot.className = `particle ${type}`;
    dot.style.cssText = `left:${x}px;top:${y + 30}px;--dx:${Math.cos(i * 2.4) * (30 + i * 5)}px;--dy:${Math.sin(i * 2.4) * (25 + i * 5)}px;--delay:${i * 12}ms`;
    fx.append(dot); setTimeout(() => dot.remove(), 1100);
  }
  if (type === 'damage' && amount >= 6) { stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake'); }
}
function effects() {
  if (frozen) return;
  state.events.forEach(e => {
    sound(e.type);
    if (['damage', 'heal', 'shield'].includes(e.type)) burst(e.side, e.amount, e.type);
    if (e.type === 'draw') document.querySelector(`.${e.side === 'player' ? 'player' : 'enemy'}-hand`)?.lastElementChild?.classList.add('drawing');
    if (e.type === 'tide') document.querySelector('.tide-banner')?.classList.add('flipping');
    if (e.type === 'overdraw') view.hint = 'Hand full: the extra card went to discard.';
    if (e.fatigue) view.hint = 'Empty deck! Each missed draw deals increasing hull damage.';
  });
  state.events = [];
}
async function animatePlay(side, index) {
  const c = state[side].hand[index]; if (!c) return;
  const token = generation;
  const source = document.querySelector(`.${side === 'player' ? 'player' : 'enemy'}-hand [data-card-index="${index}"]`);
  const clone = document.createElement('div'); clone.className = 'flying-card'; clone.innerHTML = cardHTML(c, state.tide);
  const sourceRect = source?.getBoundingClientRect(), stageRect = stage.getBoundingClientRect(), scale = stageRect.width / 1440;
  clone.style.left = `${sourceRect ? (sourceRect.left - stageRect.left) / scale : 650}px`;
  clone.style.top = `${sourceRect ? (sourceRect.top - stageRect.top) / scale : (side === 'player' ? 660 : 105)}px`;
  fx.append(clone); sound('play');
  const animation = clone.animate([{ transform: 'translate(0,0) rotate(-5deg) scale(1)' }, { transform: `translate(${650 - parseFloat(clone.style.left)}px,${360 - parseFloat(clone.style.top)}px) rotate(6deg) scale(1.13)` }], { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 380, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'forwards' });
  await animation.finished; clone.remove(); if (token !== generation) return;
  play(state, side, index); paint();
  if (side === 'enemy') effects();
}
async function playerPlay(index) {
  if (frozen || state.phase !== 'play' || state.turn !== 'player' || view.busy) return;
  const c = state.player.hand[index]; if (!c) return;
  unlock();
  if (c.cost > state.player.energy) { view.hint = `${c.name} costs ${c.cost} energy. You have ${state.player.energy}. End your turn to refill.`; paint(); return; }
  view.busy = true; view.hint = ''; await animatePlay('player', index); view.busy = false; paint(); effects();
}
async function opponentTurn() {
  if (frozen || state.phase !== 'play' || state.turn !== 'player' || view.busy) return;
  unlock(); const token = generation; view.busy = true; view.hint = ''; endTurn(state); paint();
  await wait(650);
  for (let count = 0; count < 20 && state.phase === 'play'; count++) {
    if (token !== generation) return;
    const index = chooseCard(state); if (index < 0) break;
    await animatePlay('enemy', index); await wait(580);
  }
  if (token !== generation) return;
  if (state.phase === 'play') endTurn(state);
  view.busy = false; paint(); effects();
}
bindInput({ play: playerPlay, difficulty(d) { if (state.phase !== 'title') return; view.difficulty = d; paint(); }, action(name) {
  unlock();
  if (name === 'mute') { toggleMute(); paint(); return; }
  if (name === 'start' && state.phase === 'title') start();
  else if (name === 'end') opponentTurn();
  else if (name === 'rematch' && state.phase === 'end') start();
  else if (name === 'home') { if (state.phase === 'play') { view.hint = 'Finish this crossing first. Your rival is waiting.'; paint(); return; } generation++; state = { phase: 'title' }; view.busy = false; paint(); }
} });
paint(); document.documentElement.dataset.ready = 'true';
