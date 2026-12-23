# The Emperor of Mankind

The whole history of the Emperor from Warhammer 40,000, told as a website: twelve painted chapters, his twenty sons, their Legions, the people around him, a chronicle in strict order, a live show with sound, an arena where every brother fights every brother, a map with planets to turn in your hand, and a personality test with 96 questions, twelve of them with pictures.

**Open it:** https://xrfc3006.github.io/emperor-of-mankind/

## What is inside

| Page | What it does |
| --- | --- |
| Home | The Emperor's history in twelve chapters, with links to everything else |
| The show | Press "Play the story" on the home page. Sixteen scenes with movement, light and sound, about four minutes |
| Emperor | His names, powers, plan and mistakes |
| Chronicle | Every event in order. Search it, filter it by Legion, or play it |
| Primarchs, Legions, People | One page each, with two forms for the fallen sons |
| Map | A moving galaxy with 40 worlds. Press one to fly there, turn it, and read what happened |
| Compare | Two Primarchs side by side |
| Arena | 18 brothers in 28 forms, 153 pairs, 33 fights from the books. Watch, or fight yourself. Visitors can leave their theories |
| Search | The magnifying glass at the top, or the / key |
| Theories | Famous fan theories, with the case for and against. Visitors can add their own and edit the others in their browser, and suggest them for everyone through an issue here |
| Test | Who would you be? 39 possible results |

## Accepting a suggested theory

Suggestions arrive under **Issues**. To accept one, open `data/people.js`, find `const THEORIES`, and add or change an entry there. Then close the issue.

## Comments in the arena

See `setup/COMMENTS.md`. Right now comments arrive as Issues. Close an Issue to hide the comment. The same file explains how to let people comment without an account.

## How to change it

There is nothing to install or build. Open `index.html` in a browser.

- `data/` holds all the text: `emperor.js`, `story.js`, `words.js`, `primarchs.js`, `legions.js`, `people.js`, `fights.js`, `worlds.js`, `test.js`, and the picture questions with their drawings in `pictures.js`
- `data/site.js` has the settings for visitor comments
- `js/scenes.js` paints every picture from a short recipe, `js/globe.js` paints the planets, `js/map.js` the galaxy
- `js/show.js` runs the show, `js/arena.js` the fights, `js/sound.js` makes every sound live (there are no audio files)
- `js/talk.js` reads and posts comments
- `js/test.js` scores the personality test
- `js/app.js` builds the pages
- `css/` holds the look and the fonts (Cinzel and Barlow, both under the SIL Open Font License)

## Please note

This is an unofficial, non-commercial fan project with no ads and no donations. It is not made or approved by Games Workshop, which owns Warhammer 40,000 and all its names and characters. The text and the painted scenes were made for this site. Ratings and test results are for fun. Where the official books disagree, the site says so. Many small details were written from knowledge of the novels, so check them before you quote them.
