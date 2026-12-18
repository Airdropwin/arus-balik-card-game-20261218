import { CARDS, byId, effective, attacks } from './cards.js';
import { DIFFICULTIES, mulberry32 } from './config.js';
export function shuffle(items, rng) {
  const deck = [...items];
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  return deck;
}
function sailor(life, deck) { return { life, maxLife: life, shield: 0, energy: 3, hand: [], deck, discard: [], fatigue: 0 }; }
export function createGame(seed = 1, difficulty = 'Normal') {
  const rng = mulberry32(seed), d = DIFFICULTIES[difficulty] || DIFFICULTIES.Normal;
  const pack = [...CARDS, ...['buih', 'buritan', 'tajam', 'penunjuk', 'balik', 'mutiara'].map(byId)];
  const s = { seed, difficulty, phase: 'play', turn: 'player', round: 1, tide: 'PASANG', maxEnergy: 3,
    player: sailor(d.life, shuffle(pack, rng)), enemy: sailor(d.enemyLife, shuffle(pack, rng)),
    table: [], log: ['The voyage begins. Your move.'], stats: { player: 0, enemy: 0, flips: 0 }, events: [], winner: null };
  draw(s, 'player', 6); draw(s, 'enemy', 6); s.events = [];
  return s;
}
export function draw(s, side, n = 1) {
  const a = s[side];
  for (let i = 0; i < n; i++) {
    if (a.deck.length) {
      const c = a.deck.pop();
      if (a.hand.length < 7) { a.hand.push(c); s.events.push({ type: 'draw', side }); }
      else { a.discard.push(c); s.events.push({ type: 'overdraw', side }); }
    } else { a.fatigue++; a.life = Math.max(0, a.life - a.fatigue); s.events.push({ type: 'damage', side, amount: a.fatigue, fatigue: true }); }
  }
}
export function finish(s) {
  if (s.player.life <= 0 || s.enemy.life <= 0) {
    s.phase = 'end'; s.winner = s.enemy.life <= 0 && s.player.life > 0 ? 'player' : 'enemy';
    s.events.push({ type: s.winner === 'player' ? 'win' : 'lose' });
  }
}
export function flip(s) { s.tide = s.tide === 'PASANG' ? 'SURUT' : 'PASANG'; s.stats.flips++; s.events.push({ type: 'tide' }); }
function heal(s, side, n) {
  const a = s[side], amount = Math.min(n, a.maxLife - a.life); a.life += amount;
  if (amount) s.events.push({ type: 'heal', side, amount });
}
export function play(s, side, index) {
  if (s.phase !== 'play' || s.turn !== side) return false;
  const a = s[side], other = side === 'player' ? 'enemy' : 'player', b = s[other], c = a.hand[index];
  if (!c || c.cost > a.energy) return false;
  s.events = []; a.energy -= c.cost; a.hand.splice(index, 1); a.discard.push(c); s.stats[side]++;
  if (c.type === 'flip') flip(s);
  const power = effective(c, s.tide);
  if (attacks(c.type)) {
    const blocked = c.type === 'pierce' ? 0 : Math.min(b.shield, power);
    b.shield -= blocked; const amount = Math.max(0, Math.min(b.life, power - blocked)); b.life = Math.max(0, b.life - (power - blocked));
    s.events.push({ type: 'damage', side: other, amount, blocked });
  }
  if (['ward', 'supply'].includes(c.type)) { a.shield += power; s.events.push({ type: 'shield', side, amount: power }); }
  if (c.type === 'bastion') { a.shield += 2; s.events.push({ type: 'shield', side, amount: 2 }); }
  if (['heal', 'mend'].includes(c.type)) heal(s, side, power);
  if (c.type === 'drain') heal(s, side, 2);
  // Resolve lethal before a bonus draw: sinking the rival is decisive.
  finish(s);
  if (s.phase === 'play' && ['scout', 'supply', 'mend'].includes(c.type)) { draw(s, side); finish(s); }
  s.table.push({ card: c, side, power, tide: s.tide }); s.table = s.table.slice(-3);
  s.log.unshift(`${side === 'player' ? 'You' : 'Kapten'} played ${c.name} · ${power} power`); s.log = s.log.slice(0, 8);
  return true;
}
export function endTurn(s) {
  if (s.phase !== 'play') return false;
  s.events = [];
  if (s.turn === 'player') { s.turn = 'enemy'; s.enemy.shield = 0; }
  else {
    s.turn = 'player'; s.round++; s.maxEnergy = Math.min(8, s.round + 2); flip(s);
    s.player.shield = 0; s.player.energy = s.maxEnergy; s.enemy.energy = s.maxEnergy;
    draw(s, 'player', 2); draw(s, 'enemy', 2); finish(s);
    s.log.unshift(`Round ${s.round} · ${s.tide} · both captains draw 2`); s.log = s.log.slice(0, 8);
  }
  return true;
}
export function composeShot(seed, mode) {
  const s = createGame(seed);
  s.round = 5; s.maxEnergy = 7; s.player.energy = 4; s.enemy.energy = 3;
  s.player.life = 14; s.enemy.life = 11; s.player.shield = 3; s.enemy.shield = 2;
  s.player.hand = ['pecah', 'buritan', 'balik', 'jangkar', 'penunjuk', 'mutiara', 'badai'].map(byId);
  s.enemy.hand = ['tajam', 'timur', 'utara', 'benteng', 'gelora', 'kompas', 'senja'].map(byId);
  s.player.deck = s.player.deck.slice(0, 15); s.enemy.deck = s.enemy.deck.slice(0, 14);
  s.player.discard = ['buih', 'layar', 'sutra', 'tirai', 'haluan', 'rasi', 'merah', 'senja'].map(byId);
  s.enemy.discard = ['buritan', 'buih', 'jangkar', 'pecah', 'sutra', 'tirai', 'merah', 'dasar', 'rasi'].map(byId);
  s.table = [{ card: byId('tirai'), side: 'player', power: 6, tide: 'PASANG' }, { card: byId('tajam'), side: 'enemy', power: 3, tide: 'PASANG' }, { card: byId('layar'), side: 'player', power: 6, tide: 'PASANG' }];
  s.stats = { player: 8, enemy: 9, flips: 4 };
  s.log = ['You played Layar Robek · 6 power', 'Kapten played Karang Tajam · 3 power', 'You played Tirai Air · 6 shield'];
  if (mode === 'end' || mode === 'loss') {
    s.phase = 'end'; s.winner = mode === 'end' ? 'player' : 'enemy'; s.round = 9;
    s.player.life = mode === 'end' ? 7 : 0; s.enemy.life = mode === 'end' ? 0 : 6;
    s.stats = { player: 17, enemy: 16, flips: 8 };
  }
  s.events = []; return s;
}
