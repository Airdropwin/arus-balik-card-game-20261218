export const DIFFICULTIES = {
  Santai: { life: 20, enemyLife: 17, quality: 0.45, note: 'A gentler crossing · rival has 17 hull' },
  Normal: { life: 20, enemyLife: 20, quality: 0.85, note: 'An even duel · rival has 20 hull' },
  Badai: { life: 20, enemyLife: 26, quality: 1, note: 'Weather the storm · rival has 26 hull' }
};
export const SUITS = {
  ombak: { name: 'Ombak', meaning: 'Wave', color: '#167a91', light: '#d0ecea' },
  angin: { name: 'Angin', meaning: 'Wind', color: '#5a806d', light: '#dce8d4' },
  karang: { name: 'Karang', meaning: 'Reef', color: '#b85b40', light: '#f0d4bd' },
  bintang: { name: 'Bintang', meaning: 'Star', color: '#78628c', light: '#e4dceb' }
};
export const RARITIES = { common: '#9b9e8c', rare: '#4da6b2', legendary: '#c99a45' };
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
