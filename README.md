# The Emperor of Mankind

The whole history of the Emperor from Warhammer 40,000, told as a website: twelve painted chapters, his twenty sons, their Legions, the people around him, a chronicle in strict order that you can also play slide by slide, and a personality test with 96 questions, twelve of them with pictures.

**Open it:** https://xrfc3006.github.io/emperor-of-mankind/

## What is inside

| Page | What it does |
| --- | --- |
| Home | The Emperor's history in twelve chapters, with links to everything else |
| Emperor | His names, powers, plan and mistakes |
| Chronicle | Every event in order. Search it, filter it by Legion, or play it |
| Primarchs, Legions, People | One page each, with two forms for the fallen sons |
| Compare | Two Primarchs side by side |
| Theories | Famous fan theories, with the case for and against. Visitors can add their own and edit the others in their browser, and suggest them for everyone through an issue here |
| Test | Who would you be? 39 possible results |

## Accepting a suggested theory

Suggestions arrive under **Issues**. To accept one, open `data/people.js`, find `const THEORIES`, and add or change an entry there. Then close the issue.

## How to change it

There is nothing to install or build. Open `index.html` in a browser.

- `data/` holds all the text: `emperor.js`, `story.js`, `primarchs.js`, `legions.js`, `people.js`, `test.js`
- `js/scenes.js` paints every picture from a short recipe
- `js/test.js` scores the personality test
- `js/app.js` builds the pages
- `css/` holds the look and the fonts (Cinzel and Barlow, both under the SIL Open Font License)

## Please note

This is an unofficial, non-commercial fan project with no ads and no donations. It is not made or approved by Games Workshop, which owns Warhammer 40,000 and all its names and characters. The text and the painted scenes were made for this site. Ratings and test results are for fun. Where the official books disagree, the site says so. Many small details were written from knowledge of the novels, so check them before you quote them.
