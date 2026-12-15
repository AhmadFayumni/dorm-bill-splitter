# Dorm Bill Splitter: a CI/CD learning project

Splits a bill equally among housemates, exact to the sen.
Each push is tested automatically, and each push to `main` that passes the tests goes live on GitHub Pages.

## Project structure

```
dorm-bill-splitter/
├── .github/workflows/ci-cd.yml   <- the pipeline (CI + CD)
├── public/                       <- the website (this is what gets deployed)
│   ├── index.html
│   └── split.js                  <- the logic
├── test/split.test.js            <- the tests (CI runs these)
└── package.json                  <- "npm test" = run tests
```

## Run locally (needs Node.js 20+)

```
npm test
```
To open the page itself, serve the folder, e.g. `npx serve public` or `python -m http.server -d public`.
Opening index.html straight from disk does not work, because browsers block ES module imports from file://.

---

## Lab 1: First green pipeline
1. Create a new **public** repo on GitHub named `dorm-bill-splitter` (Pages on private repos needs a paid plan).
2. Go to repo **Settings → Pages → Source: GitHub Actions**.
3. Push this folder:
   ```
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/dorm-bill-splitter.git
   git push -u origin main
   ```
4. Open the **Actions** tab. Watch `test`, then `deploy`.
5. When it's green, click the URL under the deploy job. The site is now live.

## Lab 2: Break it on purpose (the most important lab)
1. In `public/split.js`, change `Math.floor` to `Math.round`.
2. Commit and push.
3. Result: the `test` job fails ❌, `deploy` is skipped, and the **live site keeps the old working version**.
   This is the whole point of CI/CD: broken code can't reach users.
4. Revert the change and push. It goes green again.

> **Real lesson from building this:** the first version of the tests did NOT catch this bug.
> All the original test cases happened to round down, so `Math.round` and `Math.floor` gave the same answer.
> The test `RM200 / 3 adds up exactly` was added afterwards to catch it.
> A green ✅ only means "nothing the tests check is broken". It doesn't mean "no bugs".
> Try it: delete that test, break the code again, and watch CI pass a broken build.

## Lab 3: Pull request flow (how real teams work)
1. `git checkout -b feature/title-change`
2. Change the `<h1>` text in `index.html`, then commit and push the branch.
3. Open a Pull Request on GitHub. Only `test` runs; `deploy` is skipped.
4. Merge the PR. Now the push to `main` triggers test + deploy.

## Lab 4: Protect main
**Settings → Branches → Add rule → main → "Require status checks to pass" → pick `test`.**
After this, GitHub blocks merging any PR whose tests fail.

## Lab 5: Your turn (extend it)
- Add a feature: split by **days stayed** (someone away 10 days pays less). Write the tests first, then the code.
- Add a manual approval: Settings → Environments → `github-pages` → Required reviewers → yourself.
- Add a scheduled run: `schedule: - cron: "0 0 * * 1"` (every Monday 8am MYT = 00:00 UTC).

Branch protection enabled in Lab 4.
