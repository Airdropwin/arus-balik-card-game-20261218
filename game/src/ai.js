import { effective, attacks } from './cards.js';
import { play } from './state.js';
import { DIFFICULTIES } from './config.js';
// Evaluate real outcomes, including shield, fatigue and the new tide after a flip.
export function chooseCard(s, side = 'enemy') {
  const other = side === 'player' ? 'enemy' : 'player', a = s[side], b = s[other];
  const quality = DIFFICULTIES[s.difficulty].quality;
  let best = -1, bestScore = -Infinity;
  a.hand.forEach((c, i) => {
    if (c.cost > a.energy) return;
    const copy = structuredClone(s); copy.turn = side;
    play(copy, side, i);
    const after = copy[side], foe = copy[other];
    let value = (b.life - foe.life) * 2.1 + (after.life - a.life) * (a.life < 10 ? 2.6 : 1.1)
      + (after.shield - a.shield) * (a.life < 9 ? 1.2 : 0.65) + (after.hand.length - a.hand.length + 1) * 1.9;
    if (copy.phase === 'end') value += copy.winner === side ? 10000 : -10000;
    if (c.type === 'flip') {
      const potential = (hand, energy, tide) => hand.filter(k => k.cost <= energy && attacks(k.type)).reduce((v, k) => v + effective(k, tide) * 0.35, 0);
      value += quality * (potential(after.hand, after.energy, copy.tide) - potential(after.hand, after.energy, s.tide)
        - potential(foe.hand, s.maxEnergy, copy.tide) + potential(foe.hand, s.maxEnergy, s.tide));
    }
    value = value / (c.cost * 0.25 + 0.75) + (1 - quality) * ((i * 7 + s.round * 3) % 9);
    if (value > bestScore) { bestScore = value; best = i; }
  });
  return best;
}
