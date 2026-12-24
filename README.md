# The Emperor of Mankind

The whole history of the Emperor from Warhammer 40,000, told as a website: twelve painted chapters, his twenty sons, the Horus Heresy battle by battle, a chronicle in strict order, a live show with sound, a duel game, a map with Terra in the middle and a long page for each world, a large library, a hard personality test, and a place where fans vote and argue.

**Open it:** https://xrfc3006.github.io/emperor-of-mankind/

## What is inside

| Page | What it does |
| --- | --- |
| Home | The Emperor's history in twelve chapters, with links to everything else |
| The show | Press "Play the story" on the home page. Sixteen scenes with movement, light and sound, about four minutes |
| Emperor | His names, powers, plan and mistakes |
| Chronicle | Every event in order. Search it, filter it by Legion, or play it |
| Heresy | 17 great battles, step by step. Seven of them have a plan that moves. Where every Legion was |
| Map | Terra is the middle. 52 worlds with their distance in light years and kilometres. Today the Great Rift cuts the Imperium in two: Sanctus in the south, Nihilus in the north |
| Worlds | One long page each: land and life, history, relation to Terra, people, neighbours and connections with a drawing, battles, who else speaks about it |
| Primarchs, Legions, People | One page each, with two forms for the fallen sons. Two Primarchs can be compared |
| Arena | 18 brothers in 28 forms, and the Emperor. Choose your fighters like in a fighting game, for example Fulgrim before the fall against daemon prince Fulgrim. Watch, or fight a real duel yourself. A table explains who beats whom, and why |
| Debates | 20 questions to vote on, a question of the week, theories, and ideas for the site. Visitors can ask their own questions |
| Library | 270 pages about factions, chapters, heroes, weapons and words, among them an arsenal with all flagships by name. A page for each of the 64 Heresy novels, for 33 series, 31 games and films and 70 official videos. 81 sources with links |
| Most visited | The pages of the library, ranked by visits |
| My saved pages | The star on every page saves it to read later. The list stays in the visitor's own browser and can be taken along as a link |
| All responses | Everything that visitors have sent, the newest first |
| Test | Five chapters with eight questions, and a glimpse of somebody after each one. 44 possible results |
| Sound | Organ, choirs, strings and war drums for every page, made live. When you change the page, one piece of music melts into the next. One button turns it off everywhere |
| Search | The magnifying glass at the top, or the / key. It forgives typing mistakes and shows what belongs together |

## What visitors send

Votes, comments, theories, questions and ideas arrive under **Issues**, and the site shows them to everybody. Nobody can change the site this way.

- To hide something, close its Issue. To bring it back, open it again.
- The site finds everything by the end of the title, for example `[debate-tau]` or `[theory-new]`. Please don't change that part.
- One GitHub account has one vote for each question. The newest one counts.

## Accepting a suggested theory

A theory from a visitor stands on the Theories page by itself. To make it one of the fixed ones, open `data/people.js`, find `const THEORIES`, and add or change an entry there. Then close the issue.

## Visits

Every page shows how often it was opened. The number comes from [Abacus](https://abacus.jasoncameron.dev), a free public counter without an account. It gets the name of the page, no cookies and no names. Like every server, it sees the IP address of the visitor for a moment. To switch it off, set `on: false` under `visits` in `data/site.js`. The counter is open, so the numbers are for fun and not proof.

## Comments without an account

That would need a small database. It is not switched on. See `setup/COMMENTS.md`.

## How to change it

There is nothing to install or build. Open `index.html` in a browser.

- `data/` holds all the text: `emperor.js`, `story.js`, `words.js`, `primarchs.js`, `legions.js`, `people.js`, `more.js` (more events), `fights.js`, `duel.js`, `worlds.js`, `planets1.js` and `planets2.js` (the long texts of the worlds), `ties.js` (what connects the worlds), `heresy.js`, `library.js` with `deep1.js` to `deep3.js` (the long texts of the library), `sources.js` (books, games and links), `people2.js`, `tunes.js` (the music of each page), `debates.js`, and the test in `mirror.js`, `test.js` and `pictures.js`
- `data/arsenal.js` holds the big arsenal, `data/shelf1.js` and `data/shelf2.js` the pages of the books, games and videos, `data/people2.js` more people, `data/father.js` the Emperor in the arena
- `data/site.js` has the settings for visitor comments and for the visit counter
- `js/marks.js` counts visits and keeps the saved pages, `js/deeds.js` draws the five numbers on the first page
- `js/scenes.js` paints every picture from a short recipe, `js/globe.js` paints the planets, `js/map.js` the galaxy, `js/ties.js` finds the connections between worlds
- `js/show.js` runs the show, `js/duel.js` holds the rules of the duel, `js/arena.js` draws the fights, `js/glimpse.js` the scenes in the test, `js/sound.js` makes every sound and the quiet music live (there are no audio files)
- `js/test.js` scores the personality test
- `js/app.js` builds the pages
- `css/` holds the look and the fonts (Cinzel and Barlow, both under the SIL Open Font License)

## License

This project is licensed under **Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)**. You may share it unchanged, for free and with credit. You may not share changed versions. See [`LICENSE`](LICENSE) for details.

## Please note

This is an unofficial, non-commercial fan project with no ads and no donations. It is not made or approved by Games Workshop, which owns Warhammer 40,000 and all its names and characters. The text and the painted scenes were made for this site. Ratings and test results are for fun. Where the official books disagree, the site says so. Many small details were written from knowledge of the novels, so check them before you quote them.
