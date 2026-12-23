/* Words that a newcomer may not know. The site explains them when you press them. m: how the word appears in the text */
const WORDS = [
  { id: 'warp', w: 'The Warp', m: ['the Warp', 'Warp'], d: 'Another dimension behind the real one, made of feelings and thoughts. Ships fly through it to travel faster than light. Things live in it.' },
  { id: 'chaos', w: 'Chaos and its four gods', m: ['Chaos Gods', 'Chaos', 'the four gods', 'Khorne', 'Tzeentch', 'Nurgle', 'Slaanesh'], d: 'Four powers in the Warp that feed on emotion: Khorne on rage, Tzeentch on ambition and change, Nurgle on despair, Slaanesh on excess. They want people, and they are patient.' },
  { id: 'daemon', w: 'Daemon', m: ['daemons', 'daemon'], d: 'A creature of the Warp, a small piece of one of the four gods. It can only stay in the real world for a while, unless someone lets it in.' },
  { id: 'psyker', w: 'Psyker', m: ['psykers', 'psyker', 'sorcery'], d: 'A person who can use the power of the Warp with the mind. Very useful and very dangerous, because the Warp looks back.' },
  { id: 'primarch', w: 'Primarch', m: ['Primarchs', 'Primarch'], d: 'One of the twenty sons that the Emperor made from himself. Each is a giant, a genius and the father of a Legion.', h: 'primarchs' },
  { id: 'marine', w: 'Space Marine', m: ['Space Marines', 'Space Marine'], d: 'A human who was changed as a boy into a very large, very strong soldier in heavy armour. He carries the genes of his Primarch.' },
  { id: 'legion', w: 'Legion', m: ['Legions', 'Legion'], d: 'An army of about a hundred thousand Space Marines with one Primarch as its leader. There were twenty.', h: 'legions' },
  { id: 'chapter', w: 'Chapter', m: ['Chapters'], d: 'What the Legions were cut into after the war: about a thousand Space Marines each, so that nobody can ever have too many again.' },
  { id: 'terra', w: 'Terra', m: ['Terra'], d: 'Earth, thirty thousand years from now. The Emperor lives there in a palace as large as a country.', h: 'world-terra' },
  { id: 'webway', w: 'The Webway', m: ['the Webway', 'Webway'], d: 'Secret tunnels between the stars, built by an old alien race. They are safe from the Warp. The Emperor wanted them for mankind more than anything else.' },
  { id: 'throne', w: 'The Golden Throne', m: ['the Golden Throne', 'Golden Throne', 'the Throne'], d: 'A machine under the Palace. It was built to open the Webway. Now it holds the door shut and keeps the Emperor from dying.' },
  { id: 'warmaster', w: 'Warmaster', m: ['Warmaster'], d: 'The commander of all armies of the Imperium. The Emperor gave this rank to Horus, and it was a mistake.', h: 'primarch-16' },
  { id: 'heresy', w: 'The Horus Heresy', m: ['the Heresy', 'the Horus Heresy'], d: 'The civil war in which Horus and half of the Legions turned against the Emperor. It lasted about seven years.' },
  { id: 'thunder', w: 'Thunder Warriors', m: ['Thunder Warriors'], d: 'The Emperor’s first gene-built soldiers. They conquered Earth for him. They were stronger than Space Marines, but they broke down quickly.' },
  { id: 'custodian', w: 'Custodians', m: ['Custodians', 'golden guards'], d: 'The Emperor’s own bodyguard: ten thousand golden warriors, each made by hand.', h: 'custodes' },
  { id: 'perpetual', w: 'Perpetual', m: ['Perpetual', 'immortals'], d: 'A very rare human who does not grow old and comes back after death. The Emperor is one. So is Vulkan.' },
  { id: 'eye', w: 'The Eye of Terror', m: ['the Eye of Terror', 'Eye of Terror', 'the Eye'], d: 'A giant wound in space where the Warp leaks into reality. The traitors fled into it after the war.', h: 'world-eye' },
  { id: 'aeldari', w: 'Aeldari', m: ['Aeldari'], d: 'An old alien race that once ruled the galaxy. Their endless parties created the god Slaanesh, who then ate most of them.' },
  { id: 'orks', w: 'Orks', m: ['Orks', 'Ork'], d: 'Green aliens who love war more than anything. They are funny until they arrive.' },
  { id: 'titan', w: 'Titan', m: ['Titans', 'Titan'], d: 'A walking war machine as tall as a cathedral.' },
  { id: 'fallen', w: 'The Fallen', m: ['the Fallen'], d: 'Dark Angels who turned on their own Primarch and were scattered through time. Their Legion hunts them in secret.', h: 'legion-1' },
  { id: 'mechanicum', w: 'The priests of Mars', m: ['tech-priests', 'tech-priest', 'priests of Mars'], d: 'People who worship machines and replace their own bodies with metal. They build the ships and weapons of the Imperium.', h: 'world-mars' },
  { id: 'blackrage', w: 'Black Rage', m: ['Black Rage'], d: 'A curse of the Blood Angels. They suddenly believe that they are Sanguinius on the day he died.', h: 'legion-9' },
  { id: 'astronomican', w: 'Astronomican', m: ['Astronomican', 'the light of Terra'], d: 'A light in the Warp that starts on Terra. Without it, no ship finds its way. The Emperor’s mind keeps it burning.' }
];
/* One plain sentence per chapter, for people who know nothing yet */
const PLAIN = {
  dawn: ['Before the year 30,000', 'An immortal man waits for thousands of years, conquers the Earth and creates twenty super-human sons. They are stolen from him as babies.'],
  crusade: ['29,798 to about 30,001', 'He travels through the galaxy, finds his grown-up sons and gives each of them an army. Together they conquer almost everything.'],
  heresy: ['30,004 to 30,014', 'Horus, his favourite, is poisoned by dark gods and starts a civil war. Nine sons fight for the father, nine against him.'],
  siege: ['30,014, only 55 days', 'The rebels reach Earth. The Emperor kills Horus and is nearly killed himself. He is put on a machine that will not let him die.'],
  after: ['30,014 to about 36,000', 'The armies are split up. One by one, the last loyal sons disappear. People begin to worship the Emperor as a god.'],
  now: ['About 41,000 to today', 'Ten thousand years later the galaxy tears open, and some of the sons come back. The Emperor is still on his throne.']
};
