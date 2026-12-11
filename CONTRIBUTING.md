# How we contribute

These are the same rules we follow on client projects.

## Branches

- Never commit straight to `main`. Every change starts on its own branch.
- Name branches `<type>/<short-description>`, for example `docs/add-my-profile` or `fix/late-fee-total`.
  Types: `feat`, `fix`, `docs`, `test`, `chore`.

## Commits

- One logical change per commit.
- The first line says what the commit does, in the imperative mood, in at most 72 characters:
  `Add Priya's intern profile`, not `Updated file` or `changes`.
- If the reason is not obvious, add a blank line and a short paragraph that explains **why**.

## Pull requests

- Fill in the pull request template: what changed, why, and how you checked it.
- Keep a pull request small enough to review in ten minutes.
- Wait for the checks to go green before you merge.
- Merge with **Create a merge commit** (the default) so the history shows what happened.
