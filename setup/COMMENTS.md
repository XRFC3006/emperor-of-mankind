# Visitor comments

Visitors can vote, comment, send theories and ask questions. This works in one of two ways. **Only the first one is switched on.**

## 1. With GitHub (this is how it works now)

A visitor writes a comment and presses "Post it". A GitHub page opens with the text already filled in, and the visitor presses "Create". The comment is then an Issue in this repository, and the site shows it to everyone. This costs nothing.

- A visitor needs a free GitHub account.
- To hide a comment, close its Issue. To delete it for good, delete the Issue.
- The site finds the comments by the end of the title, for example `[fight-9-12]`. Please don't change that part.

## 2. An idea for later: a small database (nobody needs an account)

This is **not** switched on, and nothing of this project is stored there. Look at the prices of the provider first. So far it only covers the comments in the arena and simple votes, not the visitors' own questions and theories.

1. Make a free account at supabase.com and create a project.
2. Open the SQL editor, paste everything from `comments.sql` and press Run.
3. In the project settings, find the project URL and the public key (it is called "publishable" or "anon"). Never use the secret key or the "service_role" key.
4. Open `data/site.js` on GitHub, press the pencil, and fill in both values:

   ```js
   comments: { url: 'https://YOUR-PROJECT.supabase.co', key: 'YOUR-PUBLIC-KEY' }
   ```

5. Save. The site changes to the database by itself a minute or two later.

New comments wait for you. In Supabase, open the table `comments` and set `ok` to `true` for each one that you want to show. Delete the bad ones.

The public key can be seen by anyone. That is normal: the rules in `comments.sql` let a visitor only add a comment and read approved ones.
