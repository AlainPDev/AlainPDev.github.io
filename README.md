# AlainPDev.github.io
 
Static portfolio. No build step, no dependencies. All content lives in `content.js`.
 
## Deploy (one time)
 
1. Open the `AlainPDev/AlainPDev.github.io` repo on GitHub.
2. Replace `index.html` with the one here, and add `content.js` and this `README.md` (Add file, Upload files, then Commit).
3. Go to Settings, Pages. Set Source to "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Wait about a minute, then open https://alainpdev.github.io.
 
## Update (every time)
 
Edit `content.js` on GitHub (pencil icon), commit, done.
 
| I did this | Edit this |
|---|---|
| Got a HackerOne report resolved | Add an object to `bounties` |
| Earned a cert | Add the name to a group in `certs` (use `{name, url}` to link the Credly page) |
| Finished a course | Move it from `inProgress` to `certs` |
| Wrote a post | Add an object to `writeups` |
| Built a tool | Add an object to `projects` and set `repo` to the GitHub URL |
| Created a HackerOne or HTB profile | Fill in `links` and `h1` |
 
Copy-paste templates are commented out in `content.js`.
 
## Rules for bounty entries
 
- Only list reports the program allows you to disclose. Check the program policy first.
- For private programs, use "Private program" and leave `report` as `null`.
- Never include credentials, tokens, internal hostnames or customer data.
 
## Notes
 
- Fields set to `null` are hidden automatically.
- The severity board in the hero counts your `bounties` and appears when you add your first one.
- Content is inserted with `textContent` and links are limited to `https`, `http`, `mailto` and relative URLs.
 
