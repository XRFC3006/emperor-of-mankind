/* The Emperor's own history. CHAPTERS build the home page, EMPEROR builds his dossier.
   l Primarchs in the chapter · see people · act: where to continue in the chronicle */
const CHAPTERS = [
  { w: 'About 8000 BC', t: 'The boy by the river', sc: 'anatolia', act: 'dawn', l: [], see: [],
    p: [`He is born in a village in Anatolia, before there are kings, before there is writing. His father is murdered. The boy touches the dead man’s skull, sees the killer, and it is his uncle. He walks over to him and stops his heart.`, `He does not feel anger. He feels that something was out of order, and that he has put it right. Then the years pass, everyone he knows grows old, and he does not.`] },
  { w: 'The ancient world', t: 'The king with many names', sc: 'colchis', act: 'dawn', l: [], see: ['ollanius', 'erda'],
    p: [`The other immortals know him as Neoth. He finds them one by one and asks them to join his plan for mankind. He builds armies. His first Warmaster is not Horus. It is a quiet man called Ollanius, and he is also the first to turn against him, at the Tower of Babel.`, `So he works alone, behind other faces. People say that he was Alexander, who cried because there was nothing left to conquer. People say that he was the knight who fought a dragon, and that the dragon is still buried on Mars.`] },
  { w: 'Dark Age of Technology', t: 'The bargain', sc: 'warp', act: 'dawn', l: [16], see: [],
    p: [`Humanity does not need him now. It has a million worlds and machines that think. But he has seen what lives behind the stars, and what will happen when people begin to be born with minds like his.`, `He goes to the planet Molech, walks through a gate into the realm of the four gods, and comes out with the knowledge to make demigods. The gods say that he promised them something for it. From that day they call him the Anathema.`] },
  { w: 'M25 to M30', t: 'He lets it burn', sc: 'oldnight', act: 'dawn', l: [], see: ['malcador'],
    p: [`The machines rebel. The Warp boils. For five thousand years mankind starves in the dark, and on Earth tyrants fight over the ruins. He is there the whole time. He could have ended it earlier. He waited until the storms were about to break, so that he would only have to do it once.`, `In a mountain fortress he finds an old man guarding the last treasures of history. The old man is called Malcador. He will be his friend for the rest of his life.`] },
  { w: '7th century to 712.M30', t: 'He takes the Earth', sc: 'unity', act: 'dawn', l: [1], see: ['valdor', 'custodes'],
    p: [`He puts a lightning bolt on a flag and walks out of history into the open. His Thunder Warriors break every kingdom on the planet. He offers bread, law and an end to gods. He means it. He also means the other part, for those who say no.`, `When the last battle is won, his own guards kill the Thunder Warriors. They were made for war, and he has no use for them in peace. Nobody who saw it is allowed to say so. Remember this. His sons will.`] },
  { w: 'Date disputed', t: 'Twenty sons', sc: 'scatter', act: 'dawn', l: [], see: ['erda'],
    p: [`Below the Himalayas he makes twenty children from himself. He wants them to be better than he is at everything except one thing: understanding him.`, `Then the wall of the world opens and they are gone. He has only their blood left. He builds the Space Marines from it, an army of grandsons, and sends them out to find their fathers.`] },
  { w: '798 to 981.M30', t: 'He finds them', sc: 'fleet', act: 'crusade', l: [16, 6, 10, 3, 18, 7, 13, 15, 9, 1, 4, 14, 17, 5, 8, 12, 19, 20], see: [],
    p: [`For two hundred years he crosses the galaxy with the greatest fleet ever built. He laughs with Horus. He drinks with Russ. He throws away a victory to save Vulkan’s life. He steals Angron from his dying friends and does not understand why the boy hates him.`, `These are his best years. He gives each son a Legion, a name, and a job. He does not give any of them the truth. Two of the sons are erased, and he forbids the others to ask.`] },
  { w: '963.M30 to 001.M31', t: 'What he did not say', sc: 'ullanor', act: 'crusade', l: [17, 16, 15], see: ['malcador'],
    p: [`Lorgar worships him, so he burns Lorgar’s city. Magnus wants to know, so he forbids it. Horus wants a father, so he gives him a title, and goes home. Each time there is a reason. Each time he keeps it to himself.`, `The reason is the Webway. If he can open that road, mankind will never again need the Warp, and the gods will starve. He believes that he needs only a few more years. He has never been so close.`] },
  { w: '004 to 013.M31', t: 'The door', sc: 'webway', act: 'heresy', l: [15, 16, 9, 13, 1], see: ['custodes', 'sisters', 'erebus'],
    p: [`Magnus breaks the door to warn him about Horus, and the daemons come through. The Emperor sits down on the Golden Throne to hold it closed. Above him half of his sons go to war with the other half. Everyone asks why he does not come. He cannot stand up.`, `He holds the door for years, while ten thousand of his guards die in the tunnels. Far away, three of his sons think that he is dead and crown another Emperor.`] },
  { w: '014.M31', t: 'He stands up', sc: 'court', act: 'siege', l: [16, 9, 7, 5, 18], see: ['malcador', 'ollanius', 'loken'],
    p: [`On the last day his oldest friend takes his place on the Throne, and burns. The Emperor goes up to the ship of Horus. He finds Sanguinius dead. He still tries to save the one who did it, and it costs him his arm, his face and his life.`, `At the end he sees his boy again, for one second. Then he does what he should have done an hour earlier, and could not. Dorn finds him on the floor.`] },
  { w: 'M31 to M41', t: 'The god he never wanted to be', sc: 'throne', act: 'after', l: [7, 13, 17], see: ['keeler'],
    p: [`They wire him into the Throne. He burned the last church on Earth, and now a million worlds build churches to him. The holy book was written by Lorgar. A soldier who fought on the walls of the Palace preaches that he is a god, and in the 32nd millennium it becomes the law.`, `Wars are fought in his name about the colour of candles. Every day about a thousand psykers are given to the machine, so that his light keeps burning. Nobody knows if he can hear them.`] },
  { w: '999.M41 to today', t: 'He is still awake', sc: 'greatrift', act: 'now', l: [13, 1, 14, 12, 4], see: ['cawl', 'custodes', 'abaddon'],
    p: [`The Throne is failing, and the priests of Mars do not know how to repair it. The sky has torn open. And after ten thousand years one of his sons stands in front of him again. Guilliman comes out pale. He says that he spoke to something that called him a tool.`, `But later, on a rotting world, Guilliman dies, and golden fire stands him up again. Saints walk. Statues bleed light. Something in that chair is getting stronger. The question is if it is still him.`] }
];

const EMPEROR = {
  /* the five numbers on the first page: number, what it is, one more line, which picture, where it leads */
  figures: [['50,000', 'years old, more or less', 'Each stroke is a thousand years. The white one is our own time.', 'years', 'emperor'], ['20', 'sons made', 'Two of them nobody may name.', 'sons', 'primarchs'], ['9', 'sons turned against him', 'And nine stayed.', 'war', 'heresy'], ['10,000', 'years on the Throne', 'Each stroke is a century. He has not said a word since.', 'throne', 'lib-golden-throne'], ['1,000', 'psykers a day to keep his light burning', 'Count them. Each spark is one person.', 'souls', 'lib-astronomican']],
  names: [
    ['Neoth', 'What the oldest immortals call him. Perhaps his real name, perhaps only the first one he used.'],
    ['Alexander', 'Horus tells a story that points at Alexander the Great. His flagship also has the name of Alexander’s horse. Horus is not a good witness.'],
    ['The dragon-slayer', 'A vision in the novel Mechanicum shows him as the knight from the legend of Saint George.'],
    ['Revelation', 'The name he gave to the last priest on Terra, on the night he burned his church.'],
    ['The Omnissiah', 'What Mars wanted to see in him. He did not correct them.'],
    ['The Anathema', 'What the Chaos Gods call him. It is the only name that they are afraid of.'],
    ['The Corpse Emperor', 'What the traitors shout.'],
    ['The God-Emperor', 'What everyone calls him today. He would have had them punished for it.']
  ],
  powers: [
    ['The strongest mind in the species', 'He can speak to a planet, burn an army, or stop a heart. The light of his soul can blind people who look at it.'],
    ['He does not die easily', 'He is a Perpetual. He does not age, and his body repairs what would kill anyone else. It has not repaired what Horus did.'],
    ['Nobody sees the same man', 'A soldier sees a soldier, a scholar sees a scholar. Several people have asked what he really looks like. He has never answered.'],
    ['He sees roads, not the future', 'He describes it like a coast in fog: he knows where he wants to land, but not every rock on the way.'],
    ['He made life', 'Custodians, Thunder Warriors, Space Marines, Primarchs. No one has fully repeated any of it.']
  ],
  plan: [
    ['Unite every human world', 'Mankind is slowly turning into a race of psykers. The Aeldari did that while they were careless, and a god ate them. He thinks he has a few centuries to get everyone under one roof.'],
    ['Starve the gods', 'The Chaos Gods live on feeling and worship. So he bans religion and calls it the Imperial Truth: there are no gods. He knows that this is a lie.'],
    ['Open the Webway', 'The real goal. A road between the stars that does not touch the Warp. With it, no Navigators, no daemons, no storms. The Crusade was only there to buy time for it.'],
    ['Tell nobody', 'He believes that knowing about the gods is the first step to serving them. So he warns his sons that the Warp is dangerous, and does not say that it can talk.']
  ],
  right: [
    ['He was right', 'The gods are real, and they did eat the Aeldari. Nobody else had a plan. He got mankind out of five thousand years of darkness in two centuries. And he came within a few years of ending the threat forever.'],
    ['He was wrong', 'He built the plan on people and treated them as parts. He punished the son who loved him, silenced the son who warned him and left the son who needed him. A single honest conversation could have stopped the war. He had fifty thousand years to learn how to have one.']
  ],
  now: [
    ['A corpse with a job', 'His body is dead or nearly dead. The mind works like a machine: hold the door, keep the light burning. This is how he seems to most who have stood in front of him.'],
    ['A god being born', 'Ten thousand years of prayer have made something. The miracles are getting stronger since the galaxy tore open. It may have his face and not much else.'],
    ['Something to be stopped', 'The Grey Knights are said to keep a sealed order from the Emperor: what to do if he ever stands up, and it is not him.']
  ],
  gear: [['The Emperor’s Sword', 'It burns. Guilliman carries it now.'], ['The Emperor’s Shield', 'Lost to the Warp for ten thousand years. The Lion found it and carries it today.'], ['The golden armour', 'Broken by Horus and melted down. Splinters of it are said to be inside the badges of every Terminator veteran.'], ['Bucephalus', 'His flagship during the Crusade.'], ['The Golden Throne', 'A machine he did not fully build himself. It opens the Webway, or keeps it shut.'], ['The Astronomican', 'The light that guides every ship through the Warp, sung into being by a choir of ten thousand psykers.']]
};
