/* Sources: the great list, more book series, games and films, and the links "Go deeper" on other pages */
const WC = 'https://www.warhammer-community.com/en-gb/articles/', WUS = 'https://www.warhammer-community.com/en-us/articles/';
/* the official article about each Legion */
const LEGION_READ = {
  1: WC + 'duUqTQr1/legions-of-the-horus-heresy-do-everything-amazingly-with-the-dark-angels/', 3: WC + 'n9NCTAu5/legions-of-the-horus-heresy-no-ones-perfect-except-the-emperors-children/', 4: WC + 'r3URO0Mq/legions-of-the-horus-heresy-break-down-walls-with-the-iron-warriors/', 5: WC + 'cxkwauT7/legions-of-the-horus-heresy-the-white-scars-ride-like-the-wind/', 6: WC + 'nZoEiud5/legions-of-the-horus-heresy-the-space-wolves-are-the-best-boys-yes-they-are/',
  7: WUS + 'DyPr7J1s/legions-of-the-horus-heresy-plan-ahead-with-the-imperial-fists/', 8: WC + 'jCJJgfOU/legions-of-the-horus-heresy-the-night-lords-treat-every-day-like-its-halloween/', 9: WC + 'dMSkOM6f/legions-of-the-horus-heresy-find-beauty-in-battle-with-the-blood-angels/', 10: WC + 'e20Jxmbd/legions-of-the-horus-heresy-the-iron-hands-are-hard-as-nails/', 12: WC + 'prYsRNS5/legions-of-the-horus-heresy-the-world-eaters-are-the-angriest-astartes-around/',
  13: WC + 'sE68Ut3D/legions-of-the-horus-heresy-organise-the-ultramarines-into-an-unbeatable-force/', 14: WC + 'Q5O7YM0G/legions-of-the-horus-heresy-the-death-guard-trade-glory-for-guts-lots-of-guts/', 15: WC + 'CgKQT7yy/legions-of-the-horus-heresy-the-thousand-sons-know-more-than-you/', 16: WC + '71MXsCP4/legions-of-the-horus-heresy-the-sons-of-horus-are-the-real-first-legion/', 17: WC + 'HtuedR3Y/legions-of-the-horus-heresy-save-the-galaxys-soul-with-the-word-bearers/',
  18: WUS + 'qqkc4NwB/legions-of-the-horus-heresy-the-salamanders-are-the-only-good-guys-with-flamers-in-all-warhammer/', 19: WUS + 'VCdIEdQ3/legions-of-the-horus-heresy-raven-guard-are-the-new-black/', 20: WC + 'aIDlhCzn/legions-of-the-horus-heresy-the-alpha-legion-are-on-your-side-or-are-they/'
};
/* the novel about each Primarch in the series of the same name */
const PRIMARCH_READ = { 1: ['Lion El’Jonson: Lord of the First', 'David Guymer'], 3: ['Fulgrim: The Palatine Phoenix', 'Josh Reynolds'], 4: ['Perturabo: The Hammer of Olympia', 'Guy Haley'], 5: ['Jaghatai Khan: Warhawk of Chogoris', 'Chris Wraight'], 6: ['Leman Russ: The Great Wolf', 'Chris Wraight'], 7: ['Rogal Dorn: The Emperor’s Crusader', 'Gav Thorpe'], 8: ['Konrad Curze: The Night Haunter', 'Guy Haley'], 9: ['Sanguinius: The Great Angel', 'Chris Wraight'], 10: ['Ferrus Manus: The Gorgon of Medusa', 'David Guymer'], 12: ['Angron: Slave of Nuceria', 'Ian St. Martin'], 13: ['Roboute Guilliman: Lord of Ultramar', 'David Annandale'], 14: ['Mortarion: The Pale King', 'David Annandale'], 15: ['Magnus the Red: Master of Prospero', 'Graham McNeill'], 17: ['Lorgar: Bearer of the Word', 'Gav Thorpe'], 18: ['Vulkan: Lord of Drakes', 'David Annandale'], 19: ['Corax: Lord of Shadows', 'Guy Haley'], 20: ['Alpharius: Head of the Hydra', 'Mike Brooks'] };
/* one good official (or checked) article for an entry of the library */
const ENTRY_READ = {
  'adepta-sororitas': [['Starting an army of the Sisters: the official guide with its background', WC + 'PFyXcQCJ/starting-an-adepta-sororitas-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/'], ['Forty years of Warhammer: the return of the Sisters', WC + 'eYccOCuk/40-years-of-warhammer-all-praise-the-return-of-the-adepta-sororitas/']],
  drukhari: [['Starting an army of the Drukhari: the official guide', WC + 'fiqetk3h/starting-a-drukhari-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/']],
  aeldari: [['Starting an army of the Aeldari: the official guide', WC + 's9vyktok/starting-an-aeldari-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/'], ['Novels about the Aeldari', WC + 'zxxb5mab/explore-the-enigmatic-aeldari-with-these-black-library-classics/']],
  malys: [['Who exactly is Lady Malys?', WC + '5xxyhu35/so-who-exactly-is-lady-malys-again/']],
  'jain-zar': [['Who are the Phoenix Lords?', WC + 'ftkehldw/who-are-the-phoenix-lords-the-legendary-aeldari-heroes-explained/']],
  lesk: [['Minka Lesk, from the page to the figure', WC + 'rNOoBnfT/minka-lesk-charges-from-page-to-plastic-with-a-stunning-black-library-miniature/']],
  'ursula-creed': [['The fall of Cadia in the novels', WC + 'vChBAd5E/witness-the-fall-of-cadia-with-a-bonanza-of-astra-militarum-releases-from-black-library/']],
  'astra-militarum': [['The fall of Cadia in the novels', WC + 'vChBAd5E/witness-the-fall-of-cadia-with-a-bonanza-of-astra-militarum-releases-from-black-library/']],
  vahl: [['This High Lord prefers the battlefield', 'https://www.warhammer-community.com/2021/05/10/this-high-lord-of-terra-prefers-the-battlefield-to-the-boardroom/']],
  'custodes-f': [['Women among the Custodians, an article in Wargamer', 'https://www.wargamer.com/warhammer-40k/female-adeptus-custodes']],
  kesh: [['Women among the Custodians, an article in Wargamer', 'https://www.wargamer.com/warhammer-40k/female-adeptus-custodes'], ['Kesh on Lexicanum', 'https://wh40k.lexicanum.com/wiki/Calladayce_Taurovalia_Kesh']],
  scouring: [['The series The Scouring', WC + '8tc8lyjz/the-big-summer-preview-an-epic-new-series-from-black-library/'], ['A talk with Chris Wraight', WC + 'pzj94hyz/ashes-of-the-imperium-interview-chris-wraight-gets-stuck-into-the-scouring/'], ['The second book: Wrath of Terra', WC + 'n1s11hao/the-next-scouring-book-revealed-wrath-of-terra/']],
  yarrick: [['The new edition of 2026 and Armageddon', WC + 'ctdexme4/warhammer-40000-the-new-edition-is-revealed-at-adepticon-preview-2026/']],
  'space-marines': [['The new edition of 2026 and Armageddon', WC + 'ctdexme4/warhammer-40000-the-new-edition-is-revealed-at-adepticon-preview-2026/']],
  danica: [['The animated films, a guide by PC Gamer', 'https://www.pcgamer.com/movies-tv/its-worth-subscribing-to-warhammer-for-a-month-just-to-marathon-the-animations-then-cancel-your-sub']],
  'golden-throne': [['The Horus Heresy explained, official', WC + 'y7oihj6s/the-horus-heresy-explained-a-short-history-of-the-warmasters-betrayal/']]
};
/* more novels: series, writer, one line, the books in order */
const SERIES = [
  ['The Horus Heresy, told for each person', [
    ['The Primarchs', 'Several authors, 2016 to 2022', 'One short novel for each brother, from the time before the war. Read the one about your favourite.', ['Roboute Guilliman: Lord of Ultramar', 'Leman Russ: The Great Wolf', 'Magnus the Red: Master of Prospero', 'Perturabo: The Hammer of Olympia', 'Lorgar: Bearer of the Word', 'Fulgrim: The Palatine Phoenix', 'Ferrus Manus: The Gorgon of Medusa', 'Jaghatai Khan: Warhawk of Chogoris', 'Vulkan: Lord of Drakes', 'Corax: Lord of Shadows', 'Angron: Slave of Nuceria', 'Konrad Curze: The Night Haunter', 'Lion El’Jonson: Lord of the First', 'Alpharius: Head of the Hydra', 'Mortarion: The Pale King', 'Rogal Dorn: The Emperor’s Crusader', 'Sanguinius: The Great Angel']],
    ['Characters', 'Several authors', 'The same for people who are not Primarchs. The one about Valdor shows Terra before the Crusade.', ['Valdor: Birth of the Imperium', 'Luther: First of the Fallen', 'Sigismund: The Eternal Crusader', 'Garro: Knight of Grey']],
    ['The Scouring', 'Chris Wraight, John French and others, since 2025', 'What happens after the death of Horus. New, and still going on.', ['Ashes of the Imperium', 'Wrath of Terra']]]],
  ['Between the Heresy and today', [
    ['The Beast Arises', 'Several authors, 2016', 'The 32nd millennium: Orks above Terra. Twelve short novels, one story.', ['I Am Slaughter', 'Predator, Prey', 'The Emperor Expects', 'The Last Wall', 'Throneworld', 'Echoes of the Long War', 'The Hunt for Vulkan', 'The Beast Must Die', 'Watchers in Death', 'The Last Son of Dorn', 'Shadow of Ullanor', 'The Beheading']],
    ['Ahriman', 'John French', 'The sorcerer who destroyed his own Legion, on the search for forgiveness.', ['Exile', 'Sorcerer', 'Unchanged', 'Eternal', 'Undying']],
    ['Fabius Bile', 'Josh Reynolds', 'The most terrible doctor in the galaxy, told with black humour.', ['Primogenitor', 'Clonelord', 'Manflayer']],
    ['The Black Legion', 'Aaron Dembski-Bowden', 'How Abaddon collected the losers of the war.', ['The Talon of Horus', 'Black Legion']]]],
  ['The Imperium today: great events', [
    ['Dawn of Fire', 'Guy Haley and others, 2020 to 2024', 'The crusade of Guilliman through the torn galaxy, from the first day.', ['Avenging Son', 'The Gate of Bones', 'The Wolftime', 'Throne of Light', 'The Iron Kingdom', 'The Martyr’s Tomb', 'Sea of Souls', 'Hand of Abaddon', 'The Silent King']],
    ['Dark Imperium', 'Guy Haley', 'Guilliman against Mortarion, two brothers for the second time.', ['Dark Imperium', 'Plague War', 'Godblight']],
    ['Watchers of the Throne', 'Chris Wraight', 'A Custodian, a Silent Sister and an official on the day when daemons reach Terra. Tanau Aleya is one of the best voices in all of the books.', ['The Emperor’s Legion', 'The Regent’s Shadow']],
    ['Vaults of Terra', 'Chris Wraight', 'An Inquisitor and his young helper Spinoza look into the cellars of the Palace.', ['The Carrion Throne', 'The Hollow Mountain', 'The Dark City']],
    ['Primarchs in our time', 'Several authors', 'Those who have come back.', ['The Lion: Son of the Forest', 'Angron: The Red Angel', 'Dark Imperium']]]],
  ['Space Marines', [
    ['Ultramarines', 'Graham McNeill', 'Captain Uriel Ventris, who learns that the Codex is not always right.', ['Nightbringer', 'Warriors of Ultramar', 'Dead Sky, Black Sun', 'The Killing Ground', 'Courage and Honour', 'The Chapter’s Due', 'The Swords of Calth']],
    ['Blood Angels', 'Guy Haley and Darius Hinks', 'Dante, Baal and the man who conquered the Rage.', ['Dante', 'The Devastation of Baal', 'Darkness in the Blood', 'Mephiston: Blood of Sanguinius', 'Mephiston: The Revenant Crusade', 'Mephiston: City of Light']],
    ['Space Wolves', 'William King and Chris Wraight', 'Ragnar’s way from a boy to a hero, and a pack that is getting old.', ['Space Wolf', 'Ragnar’s Claw', 'Grey Hunter', 'Blood of Asaheim', 'Stormcaller', 'The Helwinter Gate']],
    ['The Night Lords', 'Aaron Dembski-Bowden', 'Many readers call it the best series about Chaos.', ['Soul Hunter', 'Blood Reaver', 'Void Stalker']],
    ['Carcharodons', 'Robbie MacNiven', 'Grey giants from the dark, hungry and polite.', ['Red Tithe', 'Outer Dark', 'Void Exile']],
    ['Single books', 'Several authors', 'One book each, no knowledge needed.', ['Helsreach', 'Spear of the Emperor', 'Wrath of Iron', 'Huron Blackheart: Master of the Maelstrom', 'Harrowmaster', 'The Lords of Silence', 'Kharn: Eater of Worlds', 'Lucius: The Faultless Blade', 'Renegades: Lord of Excess']]]],
  ['Ordinary people', [
    ['Gaunt’s Ghosts', 'Dan Abnett', 'A regiment without a home. Women and men, and nobody is safe.', ['First and Only', 'Ghostmaker', 'Necropolis', 'Honour Guard', 'The Guns of Tanith', 'Straight Silver', 'Sabbat Martyr', 'Traitor General', 'His Last Command', 'The Armour of Contempt', 'Only in Death', 'Blood Pact', 'Salvation’s Reach', 'The Warmaster', 'Anarch']],
    ['Ciaphas Cain', 'Sandy Mitchell', 'The funniest books in this universe, with footnotes by an Inquisitor.', ['For the Emperor', 'Caves of Ice', 'The Traitor’s Hand', 'Death or Glory', 'Duty Calls', 'Cain’s Last Stand', 'The Emperor’s Finest', 'The Last Ditch', 'The Greater Good', 'Choose Your Enemies', 'Vainglorious']],
    ['Astra Militarum', 'Several authors', 'Mud, courage and bad soup.', ['Honourbound', 'Cadia Stands', 'Cadian Honour', 'Creed: Ashes of Cadia', 'Deathworlder', 'Krieg', 'Dead Men Walking', 'Fifteen Hours', 'Steel Tread', 'Baneblade', 'Catachan Devil', 'Siege of Vraks']],
    ['Sisters of Battle', 'Several authors', 'Faith, doubt and fire.', ['Faith and Fire', 'Hammer and Anvil', 'Mark of Faith', 'The Rose at War', 'The Triumph of Saint Katherine', 'Celestine: The Living Saint', 'Requiem Infernal']],
    ['Warhammer Crime', 'Several authors', 'Detectives in the huge city Varangantua. Hardly any war at all.', ['Bloodlines', 'Flesh and Steel', 'No Good Men', 'Grim Repast', 'King of the Spoil', 'Broken City', 'Sanction and Sin']]]],
  ['Inquisitors, priests and machines', [
    ['Eisenhorn, Ravenor, Bequin', 'Dan Abnett', 'One long story about a teacher, his pupil and a young woman who does not know who she is.', ['Xenos', 'Malleus', 'Hereticus', 'The Magos', 'Ravenor', 'Ravenor Returned', 'Ravenor Rogue', 'Pariah', 'Penitent']],
    ['The Horusian Wars', 'John French', 'Inquisitors fight each other over the question whether a new god may be born.', ['Resurrection', 'Incarnation', 'Divination']],
    ['Forges of Mars', 'Graham McNeill', 'A priest of Mars flies over the edge of the galaxy to find a machine that makes suns.', ['Priests of Mars', 'Lords of Mars', 'Gods of Mars']],
    ['Titans and Knights', 'Several authors', 'What it is like inside a god of steel.', ['Titanicus', 'Imperator: Wrath of the Omnissiah', 'Kingsblade', 'Knightsblade', 'Assassinorum: Kingmaker']]]],
  ['The others', [
    ['Necrons', 'Robert Rath and Nate Crowley', 'Old, vain, sad and very funny.', ['The Infinite and the Divine', 'The Twice-Dead King: Ruin', 'The Twice-Dead King: Reign']],
    ['Orks', 'Mike Brooks and Nate Crowley', 'You will laugh, and afterwards you will be a little afraid of yourself.', ['Brutal Kunnin', 'Warboss', 'Ghazghkull Thraka: Prophet of the Waaagh!', 'Da Big Dakka']],
    ['Aeldari and Drukhari', 'Gav Thorpe, Andy Chambers and others', 'A dying people, and its relatives in the dark.', ['Path of the Warrior', 'Path of the Seer', 'Path of the Outcast', 'Jain Zar: The Storm of Silence', 'Asurmen: Hand of Asuryan', 'Path of the Renegade', 'Path of the Incubus', 'Path of the Archon', 'Lelith Hesperax: Queen of Knives']],
    ['T’au', 'Phil Kelly, Peter Fehervari', 'Hope, and what is hidden behind it.', ['Farsight: Crisis of Faith', 'Farsight: Empire of Lies', 'Shadowsun: The Patient Hunter', 'Fire Caste']],
    ['Cults, swarms and the Kin', 'Several authors', 'From the inside of a cult, and from the holds of the Votann.', ['Day of Ascension', 'Cult of the Warmason', 'Cult of the Spiral Dawn', 'High Kâhl’s Oath']],
    ['Warhammer Horror', 'Several authors', 'For nights when you do not want to sleep anyway.', ['The Wicked and the Damned', 'The Oubliette', 'The Bookkeeper’s Skull', 'The Reverie']]]]
];
/* the shelf of sources: [heading, one line, [[name, address, what you find there]]] */
const SOURCE_LIST = [
  ['How we work', 'What stands on this site, and how sure we are.', [
    ['The rule', '', 'The novels and the official rule books come first. If two official books disagree, we say so. All texts here are written in our own words.'],
    ['What is only a guess', '#theories', 'The chances in the arena, the personality test, most places on the map and all theories are ours or yours. They are never canon.'],
    ['You found a mistake?', '#ideas', 'Tell us, if possible with the name of the book. Mistakes are corrected.']]],
  ['Official: the beginning', 'Games Workshop itself. Free, and good for the first evening.', [
    ['The Horus Heresy explained', WC + 'y7oihj6s/the-horus-heresy-explained-a-short-history-of-the-warmasters-betrayal/', 'The whole betrayal in one article'],
    ['The world of the Horus Heresy', 'https://www.warhammer-community.com/en-gb/setting/warhammer-the-horus-heresy/', 'The official main page of the setting'],
    ['The Siege of Terra so far', 'https://warhammer-community.com/2023/02/15/the-end-and-the-death-volume-i-is-nearly-here-catch-up-on-the-siege-of-terra-so-far', 'All volumes up to the last three, in short'],
    ['The tragedy of the Dropsite Massacre', WC + '5b3wkzet/the-horus-heresy-the-tragic-tale-of-the-dropsite-massacre/', 'The blackest day of the Legions'],
    ['The deadliest battles', WC + 'wsq6pudg/legions-imperialis-how-to-recreate-some-of-the-deadliest-battles-of-the-horus-heresy/', 'From Isstvan to Beta-Garmon'],
    ['All 18 Primarchs, and how they were designed', WC + '0fLfQljL/we-asked-forge-world-how-they-designed-all-18-primarchs/', 'The makers of the figures tell their story'],
    ['The first loyal Primarch comes back', WC + 'o8hfXHxy/40-years-of-warhammer-the-first-loyalist-primarch-in-warhammer-40000/', 'Forty years of Warhammer: Guilliman'],
    ['The new edition of 2026', WC + 'ctdexme4/warhammer-40000-the-new-edition-is-revealed-at-adepticon-preview-2026/', 'Armageddon, Blood Angels, Orks']]],
  ['Official: one article for each Legion', 'Eighteen short portraits by Games Workshop.', Object.entries({ 1: 'Dark Angels', 3: 'Emperor’s Children', 4: 'Iron Warriors', 5: 'White Scars', 6: 'Space Wolves', 7: 'Imperial Fists', 8: 'Night Lords', 9: 'Blood Angels', 10: 'Iron Hands', 12: 'World Eaters', 13: 'Ultramarines', 14: 'Death Guard', 15: 'Thousand Sons', 16: 'Sons of Horus', 17: 'Word Bearers', 18: 'Salamanders', 19: 'Raven Guard', 20: 'Alpha Legion' }).map(([n, t]) => [t, LEGION_READ[n], ''])],
  ['Official: peoples and heroes', 'Background from the makers, for the 41st millennium.', [
    ['Sisters of Battle', WC + 'PFyXcQCJ/starting-an-adepta-sororitas-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/', 'From the first oath to the paint'],
    ['The return of the Sisters', WC + 'eYccOCuk/40-years-of-warhammer-all-praise-the-return-of-the-adepta-sororitas/', 'How fans waited twenty years for new figures'],
    ['Morvenn Vahl', 'https://www.warhammer-community.com/2021/05/10/this-high-lord-of-terra-prefers-the-battlefield-to-the-boardroom/', 'A High Lord who prefers the battlefield'],
    ['Aestred Thurga', 'https://www.warhammer-community.com/2021/04/26/this-battle-sister-has-it-all-faith-a-sword-and-an-absolutely-massive-banner/', 'A Battle Sister with a very large banner'],
    ['Drukhari', WC + 'fiqetk3h/starting-a-drukhari-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/', 'The dark city and its houses'],
    ['Lady Malys', WC + '5xxyhu35/so-who-exactly-is-lady-malys-again/', 'The rival of Vect'],
    ['Aeldari', WC + 's9vyktok/starting-an-aeldari-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/', 'Craftworlds and paths'],
    ['The Phoenix Lords', WC + 'ftkehldw/who-are-the-phoenix-lords-the-legendary-aeldari-heroes-explained/', 'Jain Zar, Asurmen and the others'],
    ['Minka Lesk', WC + 'rNOoBnfT/minka-lesk-charges-from-page-to-plastic-with-a-stunning-black-library-miniature/', 'From the novel to a figure'],
    ['The fall of Cadia', WC + 'vChBAd5E/witness-the-fall-of-cadia-with-a-bonanza-of-astra-militarum-releases-from-black-library/', 'The novels about it']]],
  ['Official: books', 'Black Library is the publisher of Games Workshop.', [
    ['Black Library', 'https://www.blacklibrary.com/', 'All novels, e-books and audio books'],
    ['The Scouring: the new series', WC + '8tc8lyjz/the-big-summer-preview-an-epic-new-series-from-black-library/', 'What comes after the Siege'],
    ['How the timeline of the Scouring was made', WC + 'xmlkha5o/the-scouring-timeline-how-the-warhammer-studio-worked-with-black-library-authors-on-the-new-series/', 'Authors and studio at one table'],
    ['A talk with Chris Wraight', WC + 'pzj94hyz/ashes-of-the-imperium-interview-chris-wraight-gets-stuck-into-the-scouring/', 'About Ashes of the Imperium'],
    ['Wrath of Terra', WC + 'n1s11hao/the-next-scouring-book-revealed-wrath-of-terra/', 'The second volume, November 2026'],
    ['Novels about the Aeldari', WC + 'zxxb5mab/explore-the-enigmatic-aeldari-with-these-black-library-classics/', 'A selection of the publisher']]],
  ['Films and series', 'Most of it is on Warhammer TV, which costs money. More on the shelf “Official videos”.', [
    ['Warhammer TV', 'https://warhammertv.com/', 'The official streaming service'],
    ['Animations of 2026', WC + 'ycxnwws6/the-first-three-new-warhammer-animations-confirmed-for-2026/', 'Among them one about the Sisters of Battle'],
    ['New animations', WC + 'ABkmQlLs/these-are-the-new-animations-coming-to-warhammer-tv/', 'What has been announced'],
    ['Which animations are worth it?', 'https://www.pcgamer.com/movies-tv/its-worth-subscribing-to-warhammer-for-a-month-just-to-marathon-the-animations-then-cancel-your-sub', 'An honest guide by PC Gamer'],
    ['Our own list', '#library-videos', 'Loremasters by subject, with the numbers of the episodes']]],
  ['Fan encyclopaedias', 'Written by fans, with the names of the books. Read them with the same care as us.', [
    ['Lexicanum', 'https://wh40k.lexicanum.com/', 'Strict. Names the page of the book for almost every sentence. We checked dates and numbers here'],
    ['Warhammer 40k Fandom', 'https://warhammer40k.fandom.com/', 'Longer and easier to read, but not as careful with sources'],
    ['Events of the 31st millennium', 'https://wh40k.lexicanum.com/wiki/31st_Millennium', 'The dates of the Heresy, with sources'],
    ['The people of the Heresy', 'https://wh40k.lexicanum.com/wiki/Horus_heresy_characters', 'More than a thousand names'],
    ['List of the novels', 'https://wh40k.lexicanum.com/wiki/List_of_Novellas', 'Every novel that ever appeared'],
    ['The battle of Isstvan V', 'https://wh40k.lexicanum.com/wiki/Battle_of_Issvtan_V', 'With the strength of the Legions'],
    ['The battle of Phall', 'https://wh40k.lexicanum.com/wiki/Battle_of_Phall', 'The greatest battle in space'],
    ['The flagships', 'https://wh40k.lexicanum.com/wiki/Gloriana_Class_Battleship', 'All known ships of the Gloriana class'],
    ['Wikipedia', 'https://en.wikipedia.org/wiki/Warhammer_40,000', 'The game itself, its history and its makers']]],
  ['What should I read?', 'Guides by people who have read very many of these books.', [
    ['The Horus Heresy: where to start and where to stop', 'https://www.pcgamer.com/games/the-horus-heresy-books-reading-order-where-to-start-and-where-to-stop-with-warhammer-40-000s-massive-prequel-series', 'PC Gamer'],
    ['The best novels', 'https://www.pcgamer.com/best-40k-books-novels/', 'PC Gamer'],
    ['Where to start reading', 'https://grimdarkmagazine.com/warhammer-40k-where-to-start-reading/', 'Grimdark Magazine'],
    ['Track of Words', 'https://www.trackofwords.com/', 'Reviews and many talks with the authors'],
    ['The new 40k, in reading order', 'https://www.trackofwords.com/2021/01/10/black-library-new-40k-reading-list/', 'Track of Words, up to 2021'],
    ['All books in order', 'https://www.tlbranson.com/warhammer-40k-books-in-order/', 'More than 400 titles, sorted by series'],
    ['Reading paths', 'https://warhammerguild.com/lore/40k-reading-order-complete/', 'If you like this, read that'],
    ['Books for beginners', 'https://spikeybits.com/best-warhammer-40k-books-beginners-guide/', 'Spikey Bits']]],
  ['To listen and to watch', 'Channels and podcasts by fans. Good for painting, driving and falling asleep.', [
    ['Luetin09', 'https://www.youtube.com/@Luetin09', 'Long, calm and dark. Many people’s favourite'],
    ['Arbitor Ian', 'https://www.youtube.com/@ArbitorIan', 'Lore and the real history of the game, with old magazines'],
    ['Adeptus Ridiculous', 'https://www.adeptusridiculous.com/', 'One explains, the other one is horrified'],
    ['Lorehammer', 'https://linktr.ee/Lorehammer40k', 'A podcast on one subject at a time'],
    ['Five good channels', 'https://www.grimdarkmagazine.com/top-5-warhammer-40k-lore-youtube-channels/', 'Chosen by Grimdark Magazine'],
    ['More channels', 'https://warhammerguild.com/guides/best-warhammer-lore-youtube', 'Oculus Imperia, Baldermort and others'],
    ['A list of podcasts', 'https://podcast.feedspot.com/warhammer_40000_podcasts/', 'Sorted by listeners']]],
  ['Women in this universe', 'About the heroines, and about the women who play, paint and write.', [
    ['Our page', '#women', 'All women of this site in one place'],
    ['Leading ladies of the lore', 'https://zatu.com/blogs/features/leading-ladies-of-the-lore-a-look-at-ten-warhammer-women', 'Ten portraits, Lotara Sarrin among them'],
    ['Notable women in the setting', 'https://warhammerguild.com/lore/40k-female-characters/', 'From Celestine to the Inquisition'],
    ['Women among the Custodians', 'https://www.wargamer.com/warhammer-40k/female-adeptus-custodes', 'What changed in 2024'],
    ['“I don’t play Warhammer 40k. But, suddenly, I really want to”', 'https://www.wargamer.com/warhammer-40k/never-played', 'What the new figures of 2026 mean to one reader'],
    ['Women of Warhammer show their finest work', 'https://www.vice.com/en/article/women-of-warhammer-show-us-their-finest-work/', 'Painters talk about their hobby']]],
  ['Games', 'Many people came to this story through a computer.', [
    ['All computer games', 'https://www.wargamer.com/warhammer-40k-games', 'A list by Wargamer'],
    ['The best ones', 'https://www.space.com/best-warhammer-40k-games-of-all-time', 'A ranking by Space.com'],
    ['What is coming', 'https://www.space.com/entertainment/space-games/upcoming-warhammer-40-000-games-space-marine-3-dawn-of-war-4-dark-heresy-and-more', 'Space Marine 3, Dark Heresy and others'],
    ['Our own list', '#library-games', 'Which game tells which part of the story']]],
  ['The fans themselves', 'Ask there. Somebody always knows the page.', [
    ['r/40kLore', 'https://www.reddit.com/r/40kLore/', 'The largest place for questions about the background'],
    ['Which Chapters are popular?', 'https://minisforwar.com/blog/most-popular-warhammer-40k-factions-community-trends/', 'A survey of 911 people in 2026. They had taken part in a competition, so it is only a hint'],
    ['Our debates', '#debates', 'Vote, argue, ask']]]
];
/* games, films and series: [name, kind and year, what it tells, link on this site, search words] */
const GAMES = [
  ['For the first time', [
    ['Space Marine 2', 'Action, 2024', 'Titus is back, a Sergeant again, and there are more Tyranids than one can count. The easiest way in: you see in ten minutes what this universe feels like.', 'lib-titus'],
    ['Rogue Trader', 'Role-playing game, 2023', 'A letter from the Emperor allows you to do almost everything. You make your own character, woman or man, and speak with priests, killers and an Aeldari. The best game for people who like to read.', 'lib-imperial-agents'],
    ['Darktide', 'Four players together, 2022', 'You are a prisoner who is allowed to die usefully. A huge city, a plague, and very good music.', 'lib-hive-city'],
    ['Boltgun', 'Shooter, 2023', 'Made like a game from the nineties, with chainsword and very many pixels.', 'lib-bolter']]],
  ['Strategy', [
    ['Dawn of War', 'Strategy, 2004, with three additions', 'The game through which a whole generation met the Blood Ravens. It is old, and it is still being played.', 'lib-blood-ravens'],
    ['Dawn of War II', 'Strategy, 2009', 'Smaller groups, more story, Tyranids and a traitor in one’s own Chapter.', 'lib-blood-ravens'],
    ['Dawn of War 4', 'Strategy, 2026', 'Back to large armies, on Kronus.', 'lib-blood-ravens'],
    ['Mechanicus and Mechanicus II', 'Tactics, 2018 and 2026', 'Priests of Mars in a Necron tomb. Praised above all for its music and its talks.', 'lib-adeptus-mechanicus'],
    ['Chaos Gate: Daemonhunters', 'Tactics, 2022', 'A squad of Grey Knights against the plague of Mortarion’s followers.', 'lib-grey-knights'],
    ['Battlesector', 'Tactics, 2021', 'Blood Angels and Sisters of Battle against Tyranids, turn by turn.', 'lib-blood-angels-c'],
    ['Gladius', 'Strategy, 2018', 'One planet, many peoples, and diplomacy does not exist.', 'lib-necrons'],
    ['Battlefleet Gothic: Armada 2', 'Battles in space, 2019', 'The thirteenth Black Crusade and the fall of Cadia, seen from the bridge.', 'lib-black-crusade']]],
  ['Older and special', [
    ['Space Marine', 'Action, 2011', 'Captain Titus on a forge world full of Orks. Here his trouble with the Codex begins.', 'lib-titus'],
    ['Inquisitor: Martyr', 'Role-playing game, 2018', 'A huge lost ship and one Inquisitor. For evenings when one wants to hit something.', 'lib-inquisition'],
    ['Necromunda: Hired Gun', 'Shooter, 2021', 'With a dog in the lowest levels of the hive city.', 'lib-hive-city'],
    ['Space Hulk: Tactics', 'Tactics, 2018', 'Terminators in narrow corridors, after the famous board game.', 'lib-terminator-armour'],
    ['Eisenhorn: Xenos', 'Adventure, 2016', 'The first novel as a game.', 'lib-eisenhorn'],
    ['Fire Warrior', 'Shooter, 2003', 'One day in the life of a young T’au soldier.', 'lib-tau-f']]],
  ['Coming', [
    ['Space Marine 3', 'Announced', 'The next part has been confirmed.', 'lib-titus'],
    ['Dark Heresy', 'Role-playing game, announced', 'By the makers of Rogue Trader. This time in the service of the Inquisition.', 'lib-inquisition'],
    ['Boltgun 2', 'Shooter, announced', 'A Sister of Battle can be seen in the trailer.', 'lib-adepta-sororitas'],
    ['Total War: Warhammer 40,000', 'Strategy, announced', 'Very large battles by the makers of the Total War series.', 'lib-space-marines']]],
  ['Films and series', [
    ['Astartes', 'Short film, 2018 to 2020', 'One man made these five short films alone at his computer. Many fans say: nobody has ever shown Space Marines better.', 'lib-space-marines'],
    ['Pariah Nexus', 'Series, 2023', 'A Sister of Battle and a Salamander on a world on which all feelings are going out.', 'lib-danica'],
    ['The Tithes', 'Series, since 2024', 'What it costs to keep the Imperium running. Each episode on a different world, and one with a woman of the Custodians.', 'lib-custodes-f'],
    ['Angels of Death', 'Series, 2021', 'Blood Angels, in black, white and red.', 'lib-blood-angels-c'],
    ['Hammer and Bolter', 'Series, 2021', 'Short stories from all corners, from funny to terrible.', 'lib-orks'],
    ['Interrogator', 'Series, 2022', 'A broken man of the Inquisition, told like an old crime film.', 'lib-inquisition'],
    ['The Exodite', 'Series, 2022', 'A hunter of the Aeldari against the T’au.', 'lib-aeldari'],
    ['Secret Level: And They Shall Know No Fear', 'One episode, 2024', 'Titus once again, on Prime Video.', 'lib-titus'],
    ['Adepta Sororitas: Penitence', 'Series, 2026', 'The Sisters of Battle get a series of their own.', 'lib-adepta-sororitas']]]
];
