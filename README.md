# TrackMy Tech intern practice

Your own practice repository for the Git and GitHub labs in the intern dashboard.
Nothing here touches company code, so you can make every mistake you like.

## Set it up

1. Sign in to GitHub (create a free account first if you need one).
2. On this repository's page, click **Use this template**, then **Create a new repository**.
3. Owner: **your own account**. Name: anything, for example `intern-practice`. Visibility: **Public**.
4. Open the **Actions** tab of your new repository. If GitHub asks, click the button to enable workflows (Lab 3 needs them).
5. Clone your copy: `git clone https://github.com/<your-username>/<repo-name>.git`

The dashboard checks your pull requests in **your copy**, so always open them there, never here.

## The three labs

| Lab | What you do | Files |
|---|---|---|
| 1. Your first pull request | Add your profile on a branch and merge it with a pull request | `interns/` |
| 2. Resolve a merge conflict | Two branches change the same line; you merge both | `team-schedule.md` |
| 3. Fix a bug, let CI prove it | Fix `src/fees.js` until the tests pass on GitHub Actions | `src/`, `test/` |

The steps for each lab are in the dashboard, under **Practice**. Read `CONTRIBUTING.md` first.

## Run the tests

You need Node.js 20 or newer. There is nothing to install.

```bash
npm test
```
