# Notes for the admins

Everything that you need to look after the site. Visitors do not have to read this.

## What visitors send

Comments, theories, questions and ideas arrive under **Issues**, and the site shows them to everybody. Nobody can change the site this way.

- To hide something, close its Issue. To bring it back, open it again.
- The site finds everything by the end of the title, for example `[debate-tau]` or `[theory-new]`. Please don't change that part.

## Accepting a suggested theory

A theory from a visitor stands on the Theories page by itself. To make it one of the fixed ones, open `data/people.js`, find `const THEORIES`, and add or change an entry there. Then close the issue.

## Visits

Every page shows how often it was opened. The number comes from [Abacus](https://abacus.jasoncameron.dev), a free public counter without an account. It gets the name of the page, no cookies and no names. Like every server, it sees the IP address of the visitor for a moment. To switch it off, set `on: false` under `visits` in `data/site.js`. The counter is open, so the numbers are for fun and not proof.

## Votes with one click

Nobody needs an account to vote. Every answer has its own number at the same free counter, and a click adds one (`js/vote.js`). One vote for each browser. Whoever really wants to can cheat, so the numbers show a mood and prove nothing. You cannot delete a single vote.

**The Primarchs’ Cup** runs by itself. A new round begins every Monday, a new cup after five weeks. If two brothers have the same number of votes, the better one in our arena goes on.

## The pages for Google

Search machines cannot read the addresses with `#`. That is why the folder `read/` holds a simple copy of every page, and `sitemap.xml` lists them all. The Russian copies are in `read/ru/`. The copies do not change by themselves. After you have changed texts, make them again with `python3 setup/make-pages.py` (it needs Python, Playwright, Pillow and Google Chrome).

To tell Google about the site, open [Search Console](https://search.google.com/search-console), add the address of the site, prove that it is yours, and send in `sitemap.xml`.

## Comments without an account

That would need a small database. It is not switched on. See `COMMENTS.md`.

## The Russian site

The switch EN | RU at the top of every page chooses the language, and the browser remembers it. Somebody with a Russian browser sees Russian the first time. Votes, comments and visits are shared by both languages.

- A link that always opens in Russian: `https://xrfc3006.github.io/emperor-of-mankind/ru/`, or add `?lang=ru` before the `#` of any link
- **A Russian word is wrong?** Open `setup/ru/dictionary.json`, search for the Russian text, correct it, and make the Russian site again: `node setup/ru/make-ru.js`. Never change anything in `ru/js/` or `ru/data/` by hand, because that command writes these files new
- **You changed an English text?** The Russian site keeps the old text until you run the same command. It tells you which new texts have no Russian yet. Add them to `dictionary.json` and run it again
- The command needs [Node.js](https://nodejs.org), and one time `npm install` in the folder `setup/ru`
- `setup/ru/patches.js` holds the few places where the program itself has to work differently in Russian, `setup/ru/lang.js` the names, the word endings and the search
- Titles of books without a Russian edition that we are sure of stay in English on purpose

## How to change it

For English there is nothing to install or build. Open `index.html` in a browser.

- `data/` holds all the text: `emperor.js`, `story.js`, `words.js`, `primarchs.js`, `legions.js`, `people.js`, `more.js` (more events), `fights.js`, `duel.js`, `worlds.js`, `planets1.js` and `planets2.js` (the long texts of the worlds), `ties.js` (what connects the worlds), `heresy.js`, `library.js` with `deep1.js` to `deep3.js` (the long texts of the library), `sources.js` (books, games and links), `people2.js`, `tunes.js` (the music of each page), `debates.js`, and the test in `mirror.js`, `test.js` and `pictures.js`
- `data/arsenal.js` holds the big arsenal, `data/shelf1.js` and `data/shelf2.js` the pages of the books, games and videos, `data/people2.js` more people, `data/father.js` the Emperor in the arena, `data/ground.js` the 26 places where they fight, with the rule of each place and who is at home there
- `data/cites.js` lists the books in which each page can be checked. Is a book wrong or missing? Correct it there
- `data/eras.js` holds the fifteen steps of the time slider on the map, `js/time.js` moves it
- `js/guide.js` holds the page “Start here”, the page about how the site is made, the reading list and the picture of the test result
- `data/site.js` has the settings for visitor comments and for the visit counter
- `js/marks.js` counts visits and keeps the saved pages, `js/deeds.js` draws the five numbers on the first page
- `js/scenes.js` paints every picture from a short recipe, `js/globe.js` paints the planets, `js/map.js` the galaxy, `js/ties.js` finds the connections between worlds
- `js/show.js` runs the show, `js/duel.js` holds the rules of the duel, `js/arena.js` draws the fights, `js/glimpse.js` the scenes in the test, `js/sound.js` makes every sound and the quiet music live (there are no audio files)
- `js/test.js` scores the personality test
- `js/app.js` builds the pages
- `css/` holds the look and the fonts. English: Cinzel and Barlow. Russian (`fonts-ru.css`): Playfair Display SC, Sofia Sans and Sofia Sans Condensed. All are under the SIL Open Font License
