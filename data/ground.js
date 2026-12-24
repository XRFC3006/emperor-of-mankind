/* The places of the arena. Every place has a rule. These rules belong to our game and are not canon.
   [picture, name, short name, whose home (number of the Primarch, or "b" for all who gave themselves to Chaos), rule, what it does, effects for the one at home, effects for his enemy, effects for both]
   Effects, 1 is normal: dmg all blows · crush the heavy blow · after a blow right after a step · skin how much hurts him · guard what a block costs · step what a step costs · air how fast breath comes back · foot how fast he loses his balance · gift how fast the ultimate charges
   and more: start the ultimate at the beginning · flow ultimate for each second · heal life for each second when he is badly hurt · leech life from his own blows · dark the enemy sees the signs late, now and then · fire how long a crush burns */
const GROUND = [
  ['caliban', 'The forests of Caliban', 'Caliban', 1, 'The forest hides him', 'He grew up alone among these trees. Now and then he disappears between them, and the other one sees his blows much later. He also hits harder here.', { dark: 1, dmg: 1.07 }],
  ['chemos', 'The works of Chemos', 'Chemos', 3, 'Nothing is wasted', 'Here he learned as a child to use everything twice. His ultimate charges much faster.', { gift: 1.5 }],
  ['olympia', 'The walls of Olympia', 'Olympia', 4, 'He drew these walls himself', 'Blocks cost him much less breath, and it is harder to bring him off balance.', { guard: .7, foot: .88 }],
  ['chogoris', 'The plains of Chogoris', 'Chogoris', 5, 'Nothing stands in his way', 'Grass up to the horizon. Every step costs him only half the breath, and he strikes harder.', { step: .5, after: 1.2, dmg: 1.1 }],
  ['fenris', 'The ice of Fenris', 'Fenris', 6, 'The ice knows him', 'He has been walking on it since he was a child. The other one has not, and he loses his balance faster.', {}, { foot: 1.18 }],
  ['inwit', 'The ice hives of Inwit', 'Inwit', 7, 'Cold teaches patience', 'He stands like a wall. It is hard to bring him off balance.', { foot: .8 }],
  ['nostramo', 'A roof on Nostramo', 'Nostramo', 8, 'There has never been light here', 'Everybody else is blind here. Again and again it gets dark, and the other one sees his blows too late.', { dark: 1 }],
  ['baal', 'The deserts of Baal', 'Baal', 9, 'The desert is thirsty', 'And so is he, although he never speaks about it. A part of what he takes from the other one gives him back his own life.', { leech: .11 }],
  ['medusa', 'The storms of Medusa', 'Medusa', 10, 'Iron does not feel the storm', 'Everything hurts him a little less.', { skin: .9 }],
  ['nuceria', 'The arena of Nuceria', 'Nuceria', 12, 'He knows this sand', 'He was a slave here, and he never lost. All his blows are harder.', { dmg: 1.1 }],
  ['macragge', 'The halls of Macragge', 'Macragge', 13, 'Everything is prepared', 'He has had a plan for this day for a long time. His ultimate is half charged when the fight begins, and he knows exactly where to hit.', { start: 50, dmg: 1.13 }],
  ['barbarus', 'The mountains of Barbarus', 'Barbarus', 14, 'Only he can breathe here', 'The air is poison. Your breath comes back much more slowly.', {}, { air: .72 }],
  ['prospero', 'The city of light on Prospero', 'Prospero', 15, 'The whole city thinks with him', 'A thousand minds help him. His ultimate charges by itself, even when he stands still, and his blows are harder.', { flow: 1.6, dmg: 1.09 }],
  ['cthonia', 'The tunnels of Cthonia', 'Cthonia', 16, 'The law of the gangs', 'Whoever hits first and hardest is right. His heavy blow is far stronger.', { crush: 1.35, dmg: 1.06 }],
  ['colchis', 'The temples of Colchis', 'Colchis', 17, 'A whole world prays for him', 'When he is badly hurt, the prayers slowly close his wounds.', { heal: .3 }],
  ['nocturne', 'The fire mountains of Nocturne', 'Nocturne', 18, 'The mountain is his forge', 'When his heavy blow hits, the other one burns twice as long.', { fire: 2, crush: 1.06 }],
  ['deliverance', 'The moon Deliverance', 'Deliverance', 19, 'He freed this moon', 'He knows every shadow. A blow right after a step is far stronger.', { after: 1.5, dmg: 1.08 }],
  ['hydra', 'A sea without a name', 'Somewhere', 20, 'He says that this is his home', 'Nobody knows whether it is true. He was here first and has prepared something: his ultimate is already half charged, and the other one is short of breath.', { start: 45, dmg: 1.08 }, { air: .85 }],
  ['istvaan5', 'The black sand of Isstvan V', 'Isstvan V', 0, 'Nobody stands firmly here', 'Soft black sand. Both lose their balance much faster.', 0, 0, { foot: 1.4 }],
  ['siege', 'The walls of Terra', 'Terra', 7, 'His own wall', 'Dorn built it, stone by stone. Blocks cost him much less breath, and he stands more firmly.', { guard: .7, foot: .88 }],
  ['court', 'The bridge of the Vengeful Spirit', 'Vengeful Spirit', 16, 'His own ship', 'Everybody on board obeys him. His ultimate is more than half charged when the fight begins.', { start: 60, gift: 1.15 }],
  ['ullanor', 'The field of triumph on Ullanor', 'Ullanor', 0, 'Everybody is watching', 'Eight million soldiers and all of the brothers. Both begin with an ultimate that is half charged.', 0, 0, { start: 50 }],
  ['prospero2', 'Burning Prospero', 'Prospero burns', 0, 'The whole city is burning', 'Every heavy blow that hits sets the other one on fire.', 0, 0, { fire: 1 }],
  ['webway', 'The door to the Webway', 'The Webway', 0, 'Something is pushing against the door', 'The Warp leaks out of it. The ultimates of both charge almost twice as fast.', 0, 0, { gift: 1.8 }],
  ['greatrift', 'Under the Great Rift', 'The Great Rift', 'b', 'The open sky feeds them', 'The daemon princes have no home world any more. Here they are at home. Their blows are harder, and their wounds close by themselves.', { dmg: 1.06, heal: .16 }],
  ['fleet', 'Between the ships', 'In space', 0, 'There is no ground', 'Whoever floats is light. Steps cost both of them only half the breath.', 0, 0, { step: .5 }]
];
const PLACES = [['', 'Surprise me'], ...GROUND.map(g => [g[0], g[1]])];
const Ground = {
  by: sc => GROUND.find(g => g[0] === sc),
  /* a daemon prince is no longer at home where the man grew up */
  owns: (g, id) => g[3] === 'b' ? /b$/.test(id) : g[3] > 0 && parseInt(id) === g[3] && !(/b$/.test(id) && g[0] !== 'court'),
  /* what both of them get. Against the Alpha Legion nobody is really sure whether he is still at home: half of the edge is gone */
  of(sc, a, b) {
    const g = Ground.by(sc); if (!g) return null; const ids = [a, b], at = ids.map(x => Ground.owns(g, x)), one = at[0] !== at[1] ? at[0] ? 0 : 1 : -1, soft = one >= 0 && parseInt(ids[1 - one]) === 20, half = e => Object.fromEntries(Object.entries(e || {}).filter(([k]) => !soft || k !== 'dark').map(([k, v]) => [k, !soft ? v : ['start', 'flow', 'heal', 'leech'].includes(k) ? v / 2 : (1 + v) / 2]));
    const fx = [{ ...g[8] }, { ...g[8] }]; if (one >= 0) { Object.assign(fx[one], half(g[6])); Object.assign(fx[1 - one], half(g[7])); } return { g, at, home: one, soft, fx, both: at[0] && at[1] };
  },
  /* how much it moves our guess about the winner */
  lean: (sc, a, b) => { const x = sc && Ground.of(sc, a, b); return !x || x.home < 0 ? 0 : (x.home ? -1 : 1) * (x.soft ? .17 : .34); }
};
if (typeof module !== 'undefined') module.exports = { GROUND, PLACES, Ground };
