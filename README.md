# The Emperor of Mankind

The whole history of the Emperor from Warhammer 40,000, told as a website: twelve painted chapters, his twenty sons, the Horus Heresy battle by battle, a chronicle in strict order, a live show with sound, a duel game, a map with Terra in the middle, a library, a hard personality test, and a place where fans vote and argue.

**Open it:** https://xrfc3006.github.io/emperor-of-mankind/

## What is inside

| Page | What it does |
| --- | --- |
| Home | The Emperor's history in twelve chapters, with links to everything else |
| The show | Press "Play the story" on the home page. Sixteen scenes with movement, light and sound, about four minutes |
| Emperor | His names, powers, plan and mistakes |
| Chronicle | Every event in order. Search it, filter it by Legion, or play it |
| Heresy | 17 great battles, step by step. Seven of them have a plan that moves. Where every Legion was |
| Map | Terra is the middle. 52 worlds with their distance in light years and kilometres, before and after the Great Rift |
| Primarchs, Legions, People | One page each, with two forms for the fallen sons. Two Primarchs can be compared |
| Arena | 18 brothers in 28 forms. Watch 153 pairs and 33 fights from the books, or fight a real duel yourself |
| Debates | 20 questions to vote on, a question of the week, theories, and ideas for the site. Visitors can ask their own questions |
| Library | Factions, chapters, heroes, weapons, words, 64 Heresy novels, first books, official videos, sources |
| Test | Five chapters with eight questions, and a glimpse of somebody after each one. 39 possible results |
| Search | The magnifying glass at the top, or the / key. It forgives typing mistakes and shows what belongs together |

## What visitors send

Votes, comments, theories, questions and ideas arrive under **Issues**, and the site shows them to everybody. Nobody can change the site this way.

- To hide something, close its Issue. To bring it back, open it again.
- The site finds everything by the end of the title, for example `[debate-tau]` or `[theory-new]`. Please don't change that part.
- One GitHub account has one vote for each question. The newest one counts.

## Accepting a suggested theory

A theory from a visitor stands on the Theories page by itself. To make it one of the fixed ones, open `data/people.js`, find `const THEORIES`, and add or change an entry there. Then close the issue.

## Comments without an account

That would need a small database. It is not switched on. See `setup/COMMENTS.md`.

## How to change it

There is nothing to install or build. Open `index.html` in a browser.

- `data/` holds all the text: `emperor.js`, `story.js`, `words.js`, `primarchs.js`, `legions.js`, `people.js`, `more.js` (more events), `fights.js`, `duel.js`, `worlds.js`, `ties.js` (what connects the worlds), `heresy.js`, `library.js`, `debates.js`, and the test in `mirror.js`, `test.js` and `pictures.js`
- `data/site.js` has the settings for visitor comments
- `js/scenes.js` paints every picture from a short recipe, `js/globe.js` paints the planets, `js/map.js` the galaxy, `js/ties.js` finds the connections between worlds
- `js/show.js` runs the show, `js/duel.js` holds the rules of the duel, `js/arena.js` draws the fights, `js/glimpse.js` the scenes in the test, `js/sound.js` makes every sound and the quiet music live (there are no audio files)
- `js/test.js` scores the personality test
- `js/app.js` builds the pages
- `css/` holds the look and the fonts (Cinzel and Barlow, both under the SIL Open Font License)

## License

This project is licensed under **Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)**. You may share it unchanged, for free and with credit. You may not share changed versions. See [`LICENSE`](LICENSE) for details.

## Please note

This is an unofficial, non-commercial fan project with no ads and no donations. It is not made or approved by Games Workshop, which owns Warhammer 40,000 and all its names and characters. The text and the painted scenes were made for this site. Ratings and test results are for fun. Where the official books disagree, the site says so. Many small details were written from knowledge of the novels, so check them before you quote them.
