// Original cards: power is damage, restoration, or shield according to the effect.
const card = (id, name, suit, cost, power, type, text, rarity = 'common') => ({ id, name, suit, cost, power, type, text, rarity });
export const CARDS = [
  card('pecah', 'Ombak Pecah', 'ombak', 2, 4, 'strike', 'Deal power as damage.'),
  card('buih', 'Buih Laut', 'ombak', 1, 2, 'strike', 'Deal power as damage.'),
  card('balik', 'Arus Balik', 'ombak', 2, 3, 'flip', 'Flip the tide. Then deal power.', 'legendary'),
  card('gelora', 'Gelora Biru', 'ombak', 4, 7, 'strike', 'Deal power as damage.', 'rare'),
  card('tirai', 'Tirai Air', 'ombak', 2, 4, 'ward', 'Gain power as shield.'),
  card('muara', 'Muara Pulang', 'ombak', 3, 3, 'mend', 'Restore power hull. Draw 1.', 'rare'),
  card('buritan', 'Angin Buritan', 'angin', 1, 1, 'scout', 'Deal power. Draw 1.'),
  card('layar', 'Layar Robek', 'angin', 2, 4, 'strike', 'Deal power as damage.'),
  card('timur', 'Angin Timur', 'angin', 2, 2, 'supply', 'Gain power shield. Draw 1.', 'rare'),
  card('badai', 'Napas Badai', 'angin', 4, 6, 'pierce', 'Deal power. Ignore shield.', 'legendary'),
  card('sutra', 'Layar Sutra', 'angin', 2, 3, 'heal', 'Restore power hull.'),
  card('haluan', 'Haluan Baru', 'angin', 1, 1, 'flip', 'Flip the tide. Then deal power.', 'rare'),
  card('tajam', 'Karang Tajam', 'karang', 2, 4, 'strike', 'Deal power as damage.'),
  card('jangkar', 'Jangkar Berat', 'karang', 3, 5, 'bastion', 'Deal power. Gain 2 shield.', 'rare'),
  card('benteng', 'Benteng Karang', 'karang', 2, 5, 'ward', 'Gain power as shield.'),
  card('merah', 'Karang Merah', 'karang', 1, 2, 'strike', 'Deal power as damage.'),
  card('dasar', 'Dasar Samudra', 'karang', 4, 7, 'pierce', 'Deal power. Ignore shield.', 'legendary'),
  card('mutiara', 'Mutiara Senja', 'karang', 2, 4, 'heal', 'Restore power hull.'),
  card('penunjuk', 'Bintang Penunjuk', 'bintang', 1, 1, 'scout', 'Deal power. Draw 1.'),
  card('utara', 'Bintang Utara', 'bintang', 3, 4, 'drain', 'Deal power. Restore 2 hull.', 'rare'),
  card('rasi', 'Rasi Penjaga', 'bintang', 2, 4, 'supply', 'Gain power shield. Draw 1.'),
  card('senja', 'Cahaya Senja', 'bintang', 2, 3, 'mend', 'Restore power hull. Draw 1.'),
  card('purnama', 'Purnama Jatuh', 'bintang', 4, 7, 'strike', 'Deal power as damage.', 'legendary'),
  card('kompas', 'Kompas Terbalik', 'bintang', 2, 2, 'flip', 'Flip the tide. Then deal power.', 'rare')
];
export const byId = id => CARDS.find(c => c.id === id);
export function effective(card, tide) {
  const sea = card.suit === 'ombak' || card.suit === 'angin';
  return Math.max(0, card.power + ((tide === 'PASANG') === sea ? 2 : -1));
}
export const attacks = type => ['strike', 'flip', 'scout', 'pierce', 'bastion', 'drain'].includes(type);
