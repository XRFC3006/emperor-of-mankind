/* The music of the site. Every page has a tune (chords, a small melody, a voice) and air (wind, rain, fire ...). js/sound.js plays it.
   r: root note · m: scale · p: steps of the chords · s: seconds for one chord · v: voice of the melody · mel: [second, step of the scale] · k: how often single notes come when there is no melody
   beat: a far rhythm · call: something that you hear now and then · g: loudness, measured so that all of them are equally quiet */
const SCALES = { ion: [0, 2, 4, 5, 7, 9, 11], dor: [0, 2, 3, 5, 7, 9, 10], phr: [0, 1, 3, 5, 7, 8, 10], lyd: [0, 2, 4, 6, 7, 9, 11], mix: [0, 2, 4, 5, 7, 9, 10], aeo: [0, 2, 3, 5, 7, 8, 10], har: [0, 2, 3, 5, 7, 8, 11], hij: [0, 1, 4, 5, 7, 8, 10], pen: [0, 2, 4, 7, 9], whl: [0, 2, 4, 6, 8, 10] };
const TUNES = {
  /* the test */
  hall: { s: 10, k: .5, c: [[38, 45, 53, 60], [34, 46, 53, 62], [41, 48, 57, 60], [36, 43, 55, 62]], air: 'void', g: 1.12 },
  mirror1: { s: 10, k: .62, c: [[38, 45, 53, 60, 64], [34, 41, 53, 57, 62], [41, 48, 52, 57, 60], [36, 43, 55, 59, 62]], air: 'forest', g: 0.87 },
  mirror2: { s: 10, k: .56, c: [[40, 47, 55, 59], [36, 43, 55, 59], [45, 52, 55, 60], [38, 45, 54, 57]], air: 'wind', g: 0.85 },
  mirror3: { s: 11, k: .5, c: [[43, 50, 58, 62], [39, 46, 55, 58], [36, 48, 55, 63], [38, 45, 57, 62]], air: 'void', g: 0.9 },
  mirror4: { s: 11, k: .44, beat: 'far', c: [[36, 43, 51, 58], [32, 44, 51, 55], [41, 48, 56, 60], [31, 43, 50, 58]], air: 'hum', g: 1.1 },
  mirror5: { s: 12, k: .36, beat: 'far', c: [[38, 45, 50, 57], [34, 41, 50, 58], [31, 43, 50, 53], [33, 45, 49, 57]], air: 'warp', g: 1.01 },
  /* the six chapters of the history */
  dawn: { s: 12, k: .4, c: [[38, 45, 50, 57], [36, 43, 50, 55], [34, 46, 53, 57], [38, 45, 52, 57]], v: 'flute', mel: [[2, 4], [3.4, 3], [4.6, 0], [8, 1], [9.4, 0]], air: 'grass', g: 0.98 },
  crusade: { s: 9, k: .5, beat: 'march', c: [[41, 48, 57, 60], [38, 45, 57, 62], [34, 46, 53, 62], [36, 48, 55, 64]], v: 'horn', mel: [[1.5, 0], [2.6, 4], [5, 3]], air: 'void', g: 0.93 },
  heresy: { s: 10, k: .36, beat: 'far', c: [[38, 45, 53, 57], [34, 41, 50, 53], [31, 43, 46, 55], [33, 45, 49, 52]], v: 'low', mel: [[2, 4], [4, 2], [6, 1]], call: 'boom', air: 'storm', g: 1.04 },
  siege: { s: 9, k: .3, beat: 'march', c: [[36, 43, 51, 55], [32, 44, 48, 51], [41, 44, 48, 56], [31, 43, 47, 50]], v: 'low', mel: [[1.5, 0], [3, 1], [4.5, 2], [6, 0]], call: 'boom', air: 'storm', g: 1.17 },
  after: { s: 12, k: .5, c: [[45, 52, 57, 60], [41, 48, 57, 60], [36, 48, 55, 64], [40, 47, 55, 59]], air: 'ash', g: 0.96 },
  now: { s: 11, k: .4, c: [[40, 47, 54, 59], [36, 43, 52, 59], [33, 45, 52, 60], [35, 47, 54, 57]], v: 'choir', mel: [[3, 2], [7, 1]], air: 'warp', g: 1.19 },
  /* the other pages */
  throne: { r: 38, m: 'har', p: [0, 5, 3, 4], s: 12, v: 'choir', mel: [[2, 4], [5, 2], [8, 0]], call: 'bell', air: 'hum', g: 1.08 },
  riddle: { r: 40, m: 'whl', p: [0, 2, 1, 4], s: 11, v: 'glass', mel: [[1.5, 0], [2.3, 2], [3.4, 1], [7, 3]], call: 'star', air: 'warp', g: 0.93 },
  gate: { r: 35, m: 'phr', p: [0, 1, 0, 5], s: 12, v: 'choir', mel: [[3, 1], [6, 0]], call: 'glass', air: 'warp', g: 1.11 },
  family: { r: 41, m: 'ion', p: [0, 5, 3, 4], s: 10, v: 'piano', mel: [[1, 0], [2, 2], [3, 4], [5, 3], [7, 2]], call: 'horn', air: 'void', g: 1.09 },
  march: { r: 38, m: 'dor', p: [0, 3, 6, 0], s: 9, v: 'horn', mel: [[1, 0], [2.2, 4], [4, 3], [6, 2]], beat: 'march', air: 'wind', g: 0.98 },
  council: { r: 43, m: 'dor', p: [0, 3, 5, 4], s: 9, v: 'harp', mel: [[1, 0], [1.8, 2], [2.6, 4], [5, 5], [6, 4]], air: 'cave', g: 0.91 },
  library: { r: 43, m: 'lyd', p: [0, 1, 5, 4], s: 12, v: 'piano', mel: [[1.5, 4], [3, 2], [4.2, 1], [8, 0]], call: 'page', air: 'cave', g: 1.27 },
  stars: { r: 36, m: 'lyd', p: [0, 1, 0, 4], s: 13, v: 'glass', mel: [[2, 0], [4, 4], [7, 1]], call: 'star', air: 'void', g: 1.21 },
  forge: { r: 36, m: 'aeo', p: [0, 5, 0, 6], s: 9, v: 'low', mel: [[2, 0], [4, 2]], beat: 'engine', call: 'iron', air: 'hum', g: 1.13 },
  silence: { r: 40, m: 'aeo', p: [0, 0, 5, 0], s: 15, k: .12, thin: 1, air: 'void', g: 1.25 },
  faith: { r: 41, m: 'ion', p: [0, 3, 0, 4], s: 11, v: 'choir', mel: [[1, 2], [3.5, 1], [6, 0]], call: 'bell', air: 'cave', g: 0.93 },
  field: { r: 38, m: 'aeo', p: [0, 5, 6, 4], s: 10, v: 'low', mel: [[2, 0], [3.5, 2], [6, 1]], beat: 'march', call: 'boom', air: 'storm', g: 0.92 },
  lost: { r: 34, m: 'phr', p: [0, 1, 4, 0], s: 13, v: 'glass', mel: [[3, 1], [4.4, 0], [8, 4]], call: 'howl', air: 'warp', g: 0.91 },
  life: { r: 43, m: 'mix', p: [0, 6, 3, 0], s: 9, v: 'flute', mel: [[1, 0], [1.8, 1], [2.6, 2], [4.4, 4], [6.2, 2]], air: 'grass', g: 1.0 },
  arena: { r: 38, m: 'phr', p: [0, 1, 0, 6], s: 8, v: 'low', mel: [[1, 0], [2, 1], [3, 0], [5, 4]], beat: 'drums', call: 'drum', air: 'sand', g: 1.0 },
  /* the Legions and their fathers. b: after the fall */
  L1: { r: 38, m: 'dor', p: [0, 5, 3, 4], s: 12, v: 'low', mel: [[2, 0], [3.6, 1], [5.2, 2], [7.4, -1]], call: 'owl', air: 'forest', g: 1.01 },
  L2: { r: 40, m: 'aeo', p: [0, 0], s: 16, k: .08, thin: 1, air: 'void', g: 1.25 },
  L3: { r: 41, m: 'lyd', p: [0, 1, 4, 2], s: 8, v: 'harp', mel: [[.6, 0], [.95, 2], [1.3, 4], [1.65, 6], [4, 4], [4.4, 3], [4.8, 2]], call: 'glass', air: 'void', g: 0.98 },
  L3b: { r: 40, m: 'har', p: [0, 1, 5, 4], s: 9, v: 'harp', mel: [[.6, 6], [1.1, 4], [1.6, 2], [2.1, 0], [5, 1], [5.6, 0]], call: 'glass', air: 'warp', g: 1.1 },
  L4: { r: 36, m: 'phr', p: [0, 5, 0, 1], s: 11, v: 'low', mel: [[2, 0], [4, 0], [6, 1], [8, 0]], beat: 'engine', call: 'iron', air: 'storm', g: 1.02 },
  L4b: { r: 33, m: 'phr', p: [0, 1, 0, 1], s: 13, v: 'low', mel: [[2, 0], [6, 1]], beat: 'engine', call: 'iron', air: 'hum', g: 0.99 },
  L5: { r: 43, m: 'pen', p: [0, 3, 1, 4], s: 8, v: 'flute', mel: [[.8, 0], [1.4, 1], [2, 2], [3.2, 4], [4.6, 3], [5.6, 1]], beat: 'hoof', air: 'grass', g: 0.95 },
  L6: { r: 33, m: 'aeo', p: [0, 5, 6, 0], s: 11, v: 'low', mel: [[2, 0], [3.2, 2], [4.4, 4], [7, 2]], beat: 'far', call: 'howl', air: 'snow', g: 0.92 },
  L7: { r: 34, m: 'mix', p: [0, 6, 3, 0], s: 11, v: 'horn', mel: [[1.5, 0], [3, 2], [4.5, 4], [7.5, 0]], beat: 'march', call: 'bell', air: 'snow', g: 0.95 },
  L8: { r: 35, m: 'phr', p: [0, 0, 5, 1], s: 13, v: 'piano', mel: [[3, 4], [5.5, 1], [6.3, 0]], call: 'heart', air: 'rain', g: 0.97 },
  L9: { r: 38, m: 'lyd', p: [0, 4, 1, 0], s: 11, v: 'choir', mel: [[1.5, 4], [4, 3], [6.5, 2]], call: 'angels', air: 'sand', g: 1.0 },
  L10: { r: 40, m: 'aeo', p: [0, 5, 0, 4], s: 10, v: 'low', mel: [[2, 0], [4, 4]], beat: 'engine', call: 'iron', air: 'hum', g: 1.04 },
  L12: { r: 36, m: 'aeo', p: [0, 5, 0, 6], s: 9, v: 'low', mel: [[1.5, 0], [2.5, 1], [3.5, 2], [5.5, 0]], beat: 'heart', call: 'drum', air: 'sand', g: 1.03 },
  L12b: { r: 33, m: 'phr', p: [0, 1, 0, 5], s: 8, v: 'low', mel: [[1, 0], [2, 1], [3, 0]], beat: 'heart', call: 'drum', air: 'fire', g: 1.08 },
  L13: { r: 41, m: 'ion', p: [0, 4, 5, 3], s: 10, v: 'horn', mel: [[1, 0], [2.2, 2], [3.4, 4], [6.4, 3]], call: 'horn', air: 'sea', g: 0.85 },
  L14: { r: 37, m: 'phr', p: [0, 6, 0, 5], s: 14, v: 'low', mel: [[3, 0], [6, 1], [9, 0]], call: 'foghorn', air: 'fog', g: 1.07 },
  L14b: { r: 34, m: 'phr', p: [0, 1, 0, 1], s: 16, v: 'low', mel: [[4, 1], [8, 0]], call: 'foghorn', air: 'fog', g: 0.98 },
  L15: { r: 40, m: 'hij', p: [0, 3, 1, 0], s: 10, v: 'glass', mel: [[1, 0], [1.7, 1], [2.4, 2], [4.2, 4], [6, 2]], call: 'glass', air: 'sand', g: 0.91 },
  L15b: { r: 37, m: 'hij', p: [0, 1, 6, 0], s: 12, v: 'glass', mel: [[1.5, 4], [2.6, 2], [3.7, 1], [7, 0]], call: 'star', air: 'warp', g: 1.16 },
  L16: { r: 38, m: 'dor', p: [0, 6, 3, 4], s: 10, v: 'horn', mel: [[1.5, 0], [2.6, 2], [3.7, 3], [5.5, 4]], beat: 'far', call: 'drum', air: 'cave', g: 0.96 },
  L16b: { r: 35, m: 'phr', p: [0, 1, 5, 0], s: 11, v: 'horn', mel: [[1.5, 0], [3, 1], [4.5, 0]], beat: 'far', call: 'boom', air: 'warp', g: 1.12 },
  L17: { r: 38, m: 'hij', p: [0, 1, 3, 0], s: 12, v: 'choir', mel: [[1.5, 0], [4, 1], [6.5, 0]], call: 'chant', air: 'sand', g: 0.96 },
  L17b: { r: 36, m: 'hij', p: [0, 1, 0, 6], s: 13, v: 'choir', mel: [[2, 1], [5, 0]], call: 'chant', air: 'fire', g: 1.19 },
  L18: { r: 43, m: 'dor', p: [0, 3, 6, 0], s: 10, v: 'low', mel: [[1.5, 0], [3, 2], [4.5, 3], [6.5, 4]], call: 'anvil', air: 'fire', g: 0.85 },
  L19: { r: 45, m: 'dor', p: [0, 5, 3, 0], s: 11, v: 'piano', mel: [[2, 4], [3, 3], [5.5, 0]], call: 'wing', air: 'wind', g: 0.92 },
  L20: { r: 42, m: 'dor', p: [0, 4, 0, 5], s: 10, v: 'echo', mel: [[1.5, 0], [4, 3], [6.5, 1]], call: 'echo', air: 'sea', g: 0.93 }
};
/* the sound of the places that you see in the pictures */
const AIR_OF = { caliban: 'forest', olympia: 'wind', chogoris: 'grass', baal: 'sand', nuceria: 'sand', macragge: 'sea', colchis: 'sand', deliverance: 'wind', hydra: 'sea', palace: 'wind', throne: 'hum', gate: 'hum', cell: 'cave', anatolia: 'grass', fleet: 'void', void: 'void', chemos: 'ash', olympia2: 'hum', oldnight: 'storm', istvaan3: 'ash', ashes: 'ash', chemos2: 'warp', ullanor: 'wind', fenris: 'snow', inwit: 'snow', nostramo: 'rain', medusa: 'hum', nuceria2: 'fire', cthonia: 'cave', cthonia2: 'storm', colchis2: 'fire', nocturne: 'fire', siege: 'storm', court: 'warp', unity: 'storm', mars: 'hum', istvaan5: 'storm', calth: 'storm', greatrift: 'warp', barbarus: 'fog', barbarus2: 'fog', prospero: 'sand', prospero2: 'warp', golden: 'cave', warp: 'warp', lab: 'hum', scatter: 'warp', court2: 'cave', webway: 'void', secundus: 'sand' };
/* which tune belongs to which page, when it is not the one of a Legion */
const PLAYS = {
  home: ['dawn', 'L17', 'gate', 'heresy', 'crusade', 'family', 'crusade', 'march', 'gate', 'siege', 'faith', 'throne'],
  page: { women: 'faith', emperor: 'throne', primarchs: 'family', legions: 'march', people: 'council', compare: 'arena', debates: 'council', ideas: 'council', theories: 'riddle', library: 'library', map: 'stars', test: 'hall', heresy: 'heresy', arena: 'arena' },
  shelf: { factions: 'march', chapters: 'family', heroes: 'council', weapons: 'forge', words: 'riddle', books: 'library', games: 'arena', videos: 'crusade', sources: 'library' },
  lib: { 'adepta-sororitas': 'faith', celestine: 'faith', vahl: 'faith', dominica: 'faith', stern: 'faith', danica: 'silence', sabbat: 'faith', 'living-saint': 'faith', 'imperial-creed': 'faith', 'silent-sisters-today': 'silence', blank: 'silence', necrons: 'silence', szarekh: 'silence', trazyn: 'riddle', ctan: 'lost', tyranids: 'lost', swarmlord: 'lost', aeldari: 'after', eldrad: 'after', yvraine: 'after', ynnari: 'after', 'jain-zar': 'after', 'fall-of-the-eldar': 'after', drukhari: 'lost', lelith: 'arena', harlequins: 'riddle', orks: 'arena', ghazghkull: 'arena', waaagh: 'arena', 'custodes-f': 'throne', kesh: 'throne', 'golden-throne': 'throne', astronomican: 'throne', 'emperors-sword': 'throne', 'adeptus-mechanicus': 'forge', 'tau-f': 'life', farsight: 'life', shadowsun: 'life', kroot: 'life', 'death-guard-f': 'L14b', nurgle: 'L14b', 'world-eaters-f': 'L12b', khorne: 'L12b', 'thousand-sons-f': 'L15b', tzeentch: 'L15b', 'emperors-children-f': 'L3b', slaanesh: 'L3b', warp: 'lost', navigator: 'stars', webway: 'stars', 'battle-barge': 'stars', phalanx: 'L7', 'vengeful-spirit': 'L16b', exterminatus: 'after', grimdark: 'after', 'dark-age': 'dawn', perpetual: 'dawn', 'thunder-warriors': 'gate', titus: 'L13', calgar: 'L13', dante: 'L9', mephiston: 'L9', ragnar: 'L6', logan: 'L6', bjorn: 'L6', azrael: 'L1', cypher: 'L1', 'the-fallen': 'L1', scouring: 'heresy', 'war-of-the-beast': 'siege', gaunt: 'field', lesk: 'field', criid: 'field', raine: 'field', 'ursula-creed': 'field', creed: 'field', yarrick: 'field', 'astra-militarum': 'field' },
  world: { terra: 'throne', luna: 'stars', mars: 'forge', titan: 'silence', eye: 'lost', plague: 'L14b', medrengard: 'L4b', sicarus: 'L17b', sorcerers: 'L15b', molech: 'gate', davin: 'lost', isstvan3: 'heresy', isstvan5: 'heresy', nikaea: 'L15', ullanor: 'crusade', calth: 'heresy', sotha: 'stars', signus: 'lost', tsagualsa: 'L8', thessala: 'L3b', necromunda: 'forge', ophelia: 'faith', catachan: 'life', tau: 'life', rift: 'lost', maelstrom: 'lost', hadex: 'lost', khur: 'L17' },
  who: { malcador: 'throne', valdor: 'throne', custodes: 'throne', sisters: 'silence', krole: 'silence', emperor: 'throne', ollanius: 'dawn', erda: 'dawn', keeler: 'faith', garro: 'L14', loken: 'L16', sigismund: 'L7', cawl: 'forge', erebus: 'L17b', korphaeron: 'L17', abaddon: 'L16b', luther: 'L1', typhon: 'L14b', ahriman: 'L15b', kharn: 'L12b', bile: 'L3b', 'kelbor-hal': 'forge', euten: 'L13', sarrin: 'L12', sevatar: 'L8', kendel: 'silence', astarte: 'dawn', ravallion: 'L5', oliton: 'L16', sureka: 'gate', andromeda: 'stars', zeth: 'forge', dalia: 'forge', cyrene: 'L17', calliphone: 'L4' }
};
