/* The Emperor in the arena. He is number 21, he stands beside the table of the brothers, and none of them can beat him.
   FATHER: what the arena needs in place of a Legion and a Primarch · FATHER_SAYS: one text for each son, and for the changed forms */
SHORT[21] = 'The Emperor';
const FATHER = { n: 21, l: { n: 21, r: '', name: 'Ten Thousand', c: '#d9a83a', ac: '#ffd76a', bg: '#120c06', sc: 'gate' }, p: { n: 21, name: 'The Emperor', after: null } };
MEN[21] = { l: 'In golden armour', w: 'sword', c: '#ffd76a', z: 1.28, mv: [5, 2, 4], g: 'sun', way: 'He does not hurry. He knows your next move, because he made you.', gift: ['The light', 'For one moment he stops hiding what he really is.'], gap: 'He loves his sons. So he always strikes one heartbeat too late.', more: 'Nobody beats him here. When he falls, he stands up again.' };
KIT[21] = { cut: .27, crush: .7, sweep: .31, d: [6.9, 15.6, 9.8], beat: [.3, .28, .32], w: .2, br: 31, nat: 'crown', fire: 1, book: ['cC.x', 'c.x', 's.C', 'fx', 'cCs', 'd.x', 'x.s'], gift: [['x', .7, .3], ['x', 1.05, .3], ['x', 1.45, .4]], rule: ['Kneel', 'Every few seconds he says one word, and whoever hears it goes down on his knees. If he falls himself, he stands up again.'], tip: 'You cannot beat him. Stay on your feet until he lowers his sword. When he says “Kneel”, step.' };
TUNE[21] = [1.35, .82];
const FATHER_SAYS = {
  1: 'The Lion waits for a mistake. His father has been waiting for thirty-eight thousand years longer, and he does not make one.',
  '1r': 'This time the old Lion puts down his shield before the first blow. He only wanted to see whether his father would still know him.',
  3: 'Fulgrim shows him a perfect cut. The Emperor looks at it the way one looks at a child’s drawing. He means it kindly, and that is worse.',
  '3b': 'Four arms, and each of them wants applause. But this light is without mercy: it shows Fulgrim what he has become.',
  4: 'Perturabo has calculated everything. For one second he only wants to hear that it was a good plan. That second decides it.',
  '4b': 'Iron can be melted. The Emperor does it without hurry, and right at the bottom he finds a boy who drew theatres.',
  5: 'The Khan rides, laughs and is everywhere. Then he notices that his father is already standing at every place where he arrives.',
  6: 'Russ has already lost this one, on Fenris, in front of his whole hall. He would lose it again tomorrow, for the beer afterwards.',
  7: 'Dorn does not step back, and his father does not ask him to. He takes down the wall stone by stone, and leaves the son standing.',
  8: 'Curze has seen this day too. He does not even hide. He closes his eyes, waits for the blow, and is angry when it does not come.',
  9: 'The Angel cannot lift the spear against him. When he has to, his hands shake. It is the shortest fight of them all, and nobody cheers.',
  10: 'Ferrus runs straight ahead, as always. The Emperor catches both iron hands, holds them, and waits until the anger is over.',
  12: 'Angron has wanted this since the day on the mountain. Hate makes him faster than ever. It is still not enough, and he hates that too.',
  '12b': 'Wings, fire and the rage of a god. In this light they burn away, and for a moment there is only a tired slave.',
  13: 'Guilliman has a plan. The first point says: talk to him. He has never been able to write the second point.',
  '13r': 'A son comes with his father’s own sword. The fire on the blade goes out by itself, as soon as it sees who is standing there.',
  14: 'Mortarion once walked through poison to kill a tyrant, and at the last step his father did it for him. He thinks of that with every blow.',
  '14b': 'Nothing can hurt him any more, except this light. It is clean, and he has not been clean for ten thousand years.',
  15: 'Two minds meet, and the sky stands still. Magnus learned everything from him. Nobody had told him that it was only the first lesson.',
  '15b': 'Magnus has a thousand answers now. His father has only one question, and it is the one that hurts.',
  16: 'He loved this one the most, so the fight takes longer than it has to. Horus notices it. That is the moment in which he lowers his mace.',
  '16b': 'Four gods against one man. It is the only fight on this page that he nearly lost. He wins it, and he never walks again.',
  17: 'Lorgar kneels first and fights afterwards. How do you hit a god whom you have invented yourself?',
  '17b': 'He wrote in a book that this man is a god. Now he finds out how right he was, and he does not like it.',
  18: 'Vulkan has lost to him before, because he let go of his victory to save a stranger. He would do it again. The stranger knows that.',
  19: 'No shadow is deep enough to hide from somebody who burns like this. So Corax steps into the light by himself.',
  '19r': 'Every shadow ends where the light begins. Nobody should know that better than a raven.',
  20: 'Alpharius sends one man after the other. The Emperor greets each of them by his right name.',
  21: 'He has been alone with himself for a very long time. He knows every trick, and he is tired of all of them.'
};
/* the two times when it happened in the books */
const FATHER_DUELS = [
  { a: 6, b: 21, fa: '6', fb: '21', win: 21, sc: 'fenris', at: 'Fenris, during the Crusade', bk: 'Told in the old books of the Space Wolves', t: 'A stranger in a grey cloak walks into the king’s hall. Russ eats more than he does, and drinks more than he does. Then they fight, and the stranger knocks him down with one blow of his fist. When Russ wakes up, he laughs with a broken tooth and swears loyalty to him.' },
  { a: 16, b: 21, fa: '16b', fb: '21', win: 21, sc: 'cthonia2', at: 'The Vengeful Spirit, 014.M31', bk: 'The End and the Death, Volume III', t: 'Horus has four gods in his blood. His father still hopes to save him, holds back, and is torn to pieces for it. An old soldier steps between them, alone. Then the Emperor gives up hope for his son. He kills him, body and soul, and will never stand up again.' }
];
/* all fights from the books, in order */
const BOOKED = (() => { const L = [FATHER_DUELS[0], ...DUELS], i = L.findIndex(d => d.a + d.b === 25 && (d.a === 16 || d.b === 16)); L.splice(i < 0 ? L.length : i + 1, 0, FATHER_DUELS[1]); return L; })();
