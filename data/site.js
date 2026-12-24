/* Settings for the admins of the site.
   Visitor comments: without url and key, comments are posted through GitHub (a visitor needs a free GitHub account).
   To let everyone comment without an account, follow setup/COMMENTS.md and fill in both values.
   Visits: every page is counted by Abacus, a free counter without an account and without cookies. Only the number is kept, not who came.
   Set on to false to switch it off. Then everybody sees only their own visits. The counter only runs on the address in "home", so copies of this site do not count. */
const SITE = {
  repo: 'XRFC3006/emperor-of-mankind',
  comments: { url: '', key: '' },
  visits: { on: true, home: 'xrfc3006.github.io', space: 'xrfc3006.emperor-of-mankind', since: '24 December 2026' }
};
