import assert from 'node:assert/strict';
import { createGame, play, endTurn, composeShot, draw, finish } from '../game/src/state.js';
import { CARDS, byId, effective } from '../game/src/cards.js';
import { chooseCard } from '../game/src/ai.js';
assert.equal(CARDS.length, 24);
for (const c of CARDS) {
  const sea = ['ombak', 'angin'].includes(c.suit);
  assert.equal(effective(c, 'PASANG'), Math.max(0, c.power + (sea ? 2 : -1)));
  assert.equal(effective(c, 'SURUT'), Math.max(0, c.power + (sea ? -1 : 2)));
}
assert.deepEqual(createGame(42), createGame(42));
assert.notDeepEqual(createGame(42).player.deck, createGame(43).player.deck);
{
  const s = createGame(1); s.player.hand = [byId('balik')];
  assert.equal(play(s, 'enemy', 0), false);
  assert.equal(play(s, 'player', 0), true); assert.equal(s.tide, 'SURUT'); assert.equal(s.enemy.life, 18);
  assert.equal(s.player.energy, 1);
  endTurn(s); assert.equal(s.turn, 'enemy'); endTurn(s);
  assert.equal(s.round, 2); assert.equal(s.tide, 'PASANG'); assert.equal(s.player.energy, 4);
}
{
  const s = createGame(1); s.player.hand = [byId('badai')]; s.player.energy = 8; s.enemy.shield = 20;
  play(s, 'player', 0); assert.equal(s.enemy.life, 12); assert.equal(s.enemy.shield, 20);
}
{
  const s = createGame(1); s.player.hand = [byId('gelora')]; s.player.energy = 1;
  const before = structuredClone(s); assert.equal(play(s, 'player', 0), false); assert.deepEqual(s, before);
}
{
  const s = createGame(1); s.turn = 'enemy'; s.enemy.hand = [byId('sutra'), byId('pecah')]; s.enemy.energy = 2; s.enemy.life = 3; s.player.life = 6;
  assert.equal(chooseCard(s), 1, 'AI chooses lethal over healing');
  s.player.life = 20; s.enemy.hand = [byId('sutra'), byId('merah')]; assert.equal(chooseCard(s), 0, 'AI heals when near sinking');
}
{
  const s = createGame(1); s.player.deck = []; s.player.hand = [];
  draw(s, 'player', 2); assert.equal(s.player.life, 17); assert.equal(s.player.fatigue, 2);
  draw(s, 'player', 1); assert.equal(s.player.life, 14);
  draw(s, 'player', 4); finish(s); assert.equal(s.phase, 'end'); assert.equal(s.winner, 'enemy');
}
{
  const s = createGame(1); s.player.hand = Array(7).fill(byId('buih'));
  const remaining = s.player.deck.length; draw(s, 'player');
  assert.equal(s.player.hand.length, 7); assert.equal(s.player.discard.length, 1); assert.equal(s.player.deck.length, remaining - 1);
  s.player.shield = 5; s.enemy.shield = 4; endTurn(s);
  assert.equal(s.player.shield, 5); assert.equal(s.enemy.shield, 0);
  s.enemy.shield = 6; endTurn(s); assert.equal(s.player.shield, 0); assert.equal(s.enemy.shield, 6);
}
{
  const s = createGame(1); s.player.hand = [byId('sutra')]; s.player.life = 19;
  play(s, 'player', 0); assert.equal(s.player.life, 20, 'healing never exceeds maximum hull');
}
let maxRounds = 0, wins = 0;
for (let seed = 1; seed <= 50; seed++) {
  const s = createGame(seed, ['Santai', 'Normal', 'Badai'][seed % 3]);
  let actions = 0;
  while (s.phase === 'play' && actions++ < 1000) {
    const index = chooseCard(s, s.turn);
    if (index >= 0) assert(play(s, s.turn, index)); else endTurn(s);
    for (const side of ['player', 'enemy']) {
      assert(s[side].energy >= 0); assert(s[side].life >= 0); assert(s[side].life <= s[side].maxLife); assert(s[side].hand.length <= 7);
    }
  }
  assert.equal(s.phase, 'end', `seed ${seed} must terminate`); assert(actions < 1000);
  if (s.winner === 'player') wins++; maxRounds = Math.max(maxRounds, s.round);
}
for (const shot of ['play', 'end', 'loss']) {
  const s = composeShot(1, shot); assert.equal(s.player.hand.length, 7); assert.equal(s.enemy.hand.length, 7); assert.equal(s.table.length, 3);
  assert.equal(s.tide, 'PASANG'); assert.equal(s.winner, shot === 'play' ? null : shot === 'end' ? 'player' : 'enemy');
}
console.log(`PASS: tide, seeds, turn flow, legality, piercing, shield expiry, healing cap, overdraw, fatigue, AI priorities, shot scenes; 50/50 AI duels terminated (max ${maxRounds} rounds; Navigator wins ${wins}).`);
