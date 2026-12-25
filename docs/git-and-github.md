# Git and GitHub | Hariprabodham Commerce

## Everyday workflow

Use [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) for this project. Keep `master` ready for production and use a short-lived branch for each feature. Run commands from the repository root, one block at a time.

```text
Update master → create branch → edit → test → stage → review → commit
             → push branch → open PR → review and retest → merge
             → verify deployment → update local master
```

**For the responsive header, start at step 3.** The original seven commits through `d7f05ec` are already on GitHub. If you want this updated guide in the same PR, use the documentation example in step 2 first. The [cleanup case study](#how-to-bring-the-cleanup-into-the-responsive-header-branch) below is historical.

### 1. Start one feature

Check `git status --short --branch`. Account for local changes before switching. Follow [the branch creation steps](#next-time-you-start-a-feature) at the end of this guide. Choose a descriptive name such as `feature/homepage` or `fix/menu-focus`. If your work depends on the header, start from the updated `master` after the header merges.

### 2. Stage and commit one logical change

1. Review `git status --short` and `git diff`. Open untracked files separately. Keep credentials and personal editor settings out of the commit.
2. Test the behavior you changed. For frontend changes, run the lint and build commands in step 3. For documentation, check the links and preview the Markdown.
3. Stage related files by path. For mixed changes in a tracked file, `git add -p` lets you select individual sections.
4. Review the entire staged diff. If you staged the wrong file, `git restore --staged -- docs/git-and-github.md` unstages that example file and keeps your edits.

For example, to include this guide on the header branch, first confirm that the only staged change will be the guide.

```powershell
git status --short --branch
git diff -- docs/git-and-github.md
git add -- docs/git-and-github.md
git diff --cached --stat
git diff --cached --check
git diff --cached
```

If the staged diff matches your intention, commit and publish it.

```powershell
git commit -m "docs: add feature branch and pull request checklist"
git push
```

For a new branch's first push, use `git push -u origin HEAD` after confirming the branch name. Later pushes can use `git push`. If a push is rejected, fetch and inspect the difference before retrying. Avoid force-pushing shared work.

**Lesson from the header** — Use `feat` for new behavior, `fix` for a correction and `docs` for notes. Include dependencies with the change that first uses them. The announcement bar used `--color-on-primary` in `f53e0a2`, but its definition arrived in `ff9a755`. Next time, stage that part of `index.css` with the announcement bar. Leave the published history intact.

### 3. Review the full branch before opening a PR

```powershell
git fetch origin
git status --short --branch
git log --oneline origin/master..HEAD
git diff --stat origin/master...HEAD
git diff --check origin/master...HEAD
git diff origin/master...HEAD
npm --prefix frontend run lint
npm --prefix frontend run build
```

Check that the intended commits are pushed and the branch has no unexpected local changes. [Git's three-dot comparison](https://git-scm.com/docs/git-diff) shows what the feature branch changed since its common ancestor with `origin/master`. A plain `git diff` can be empty even when the PR is large.

**Agent review prompt** — Review the full diff from the merge base with origin/master. Check for unrelated files, missing dependencies and keyboard regressions. Report file and line numbers, distinguish tested results from predictions and make no changes.

### 4. Open the responsive header pull request

1. Check [existing pull requests](https://github.com/vaibhav-24hr/hariprabodham-commerce/pulls). If the header PR is already open, use it. Further pushes to the same branch update it.
2. Otherwise, [compare the header branch with master](https://github.com/vaibhav-24hr/hariprabodham-commerce/compare/master...feature/responsive-header). Verify **base** `master` and **compare** `feature/responsive-header`.
3. Review **Commits** and **Files changed**. Include the entire branch in the description. Use [Create pull request](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request) and adapt the example below. Mark checks only after running them on the version under review.

**Suggested title** — `feat: add responsive header and dismissible announcement bar`

```markdown
## Summary
Customers can navigate the storefront on desktop and mobile and dismiss the announcement.
The menu supports keyboard navigation, Escape and focus restoration.

## Scope
Includes header components, Lucide icons, responsive styles and learning notes.
Search, account and cart actions are placeholders. Destination pages are planned separately.

## Verification
- [ ] Lint and production build pass.
- [ ] Check 375px, 768px, 769px and desktop for wrapping and horizontal overflow.
- [ ] Open with Enter. Tab from Home to Shop and Shift+Tab back to Home.
- [ ] Press Escape on a link. Focus returns to the toggle. Enter reopens the menu.
- [ ] With the menu closed, Tab skips hidden links and Escape leaves focus alone.
- [ ] Dismiss the announcement and confirm the header remains usable.

## Evidence
Attach mobile and desktop screenshots. Identify anything still untested.
```

### 5. Review, merge and verify

- Review the diff yourself and invite a reviewer when available. Address feedback with focused commits on the same branch. Push, retest and resolve review conversations.
- Check the PR for conflicts, failing checks and outstanding required reviews. If no automated checks are configured, record your local results explicitly.
- For this branch, **Create a merge commit** preserves the individual commits for review. Follow the repository's rules if they specify another [merge method](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/about-merge-methods-on-github). Confirm the PR shows **Merged**.
- Since `master` feeds production, check the Cloudflare Pages deployment for the merged commit. Repeat the navigation and announcement checks on the [live storefront](https://hariprabodham-commerce.pages.dev). Record deployment status separately from merge status.

### 6. Sync locally and clean up

Once the PR is merged and your local work is accounted for, run these commands.

```powershell
git switch master
git pull --ff-only origin master
git log -1 --oneline
git branch --merged master
```

If `--ff-only` refuses, inspect the history before continuing. After confirming the feature branch is merged and has no unpublished work, optionally delete it on GitHub and run `git branch -d feature/responsive-header` locally. Run `git fetch --prune origin` to refresh remote-tracking references. A squash or rebase can leave different commit IDs. If Git refuses deletion, review the PR and branch differences before taking further action.

---

## How to bring the cleanup into the responsive header branch

**Historical case study** — The cleanup was merged in PR #1. Use these steps only when troubleshooting a similar branch or stash situation.

**Goal** — Keep the header work you started and bring in the cleanup, `AGENTS.md` and `docs/react-fundamentals.md`. Run the PowerShell commands from the repository root, one section at a time.

**If you already saved a stash or merged the pull request**, check the current state in step 1 and skip any completed steps. Keep this guide in Downloads until step 6 so it stays outside the stash.

### 1. Find the missing files

The Git history we saw before the merge looked like this. Newer commits are at the top.

```text
36595b9  Add AGENTS.md and React notes   ← chore/frontend-cleanup
   |
1ab4591  Remove unused starter files
   |
b518e38  Add root README                 ← master, origin/master
                                           feature/responsive-header (HEAD)
```

The header branch started at `b518e38`. GitHub had the two newer commits on the cleanup branch. Pushing that branch left `master` unchanged.

```powershell
git status --short --branch
git fetch origin
git log --oneline --graph --decorate --all -15
git ls-tree -r --name-only chore/frontend-cleanup -- AGENTS.md docs/
git ls-tree -r --name-only origin/master -- AGENTS.md docs/
git stash list
```

- `ls-tree` shows committed paths without switching branches. An empty result means that commit has no matching files.
- If the cleanup branch was deleted after merging, check `origin/master` for the files and confirm the pull request was merged.
- If the current branch is different from `feature/responsive-header`, check where your work is before proceeding.

### 2. Protect the unfinished header

Save your open files in VS Code. If you have unsaved Git changes on the header branch, run these commands. Skip this block if the working tree is clean.

```powershell
git stash push -u -m "WIP: responsive header implementation"
git stash list
git stash show --stat --include-untracked "stash@{0}"
git status
```

**Checkpoint** — Confirm the new stash has the expected message and files, and Git reports a clean working tree. The `-u` flag includes new, untracked files such as `Navigation.tsx`. Ignored files are excluded.

If Git says `No local changes to save`, it created no new stash. An older entry may occupy position zero. Never apply a stash based on its number alone.

### 3. Merge the cleanup on GitHub

1. Open **Pull requests** in the repository. Find the cleanup request or create one if needed.
2. Set **base** to `master` and **compare** to `chore/frontend-cleanup`.
3. Review **Files changed**. Check for the expected starter file removals, `AGENTS.md` and the React notes.
4. When the checks pass and the changes look right, merge the pull request and confirm GitHub shows **Merged**.

Leave the responsive header branch out of this pull request. If GitHub reports conflicts, resolve them before continuing.

### 4. Update both local branches

First update your local copy of `master`.

```powershell
git switch master
git pull --ff-only origin master
git ls-tree -r --name-only HEAD -- AGENTS.md docs/
```

Confirm that both missing files appear. Then bring the changes into the header branch.

```powershell
git switch feature/responsive-header
git merge --ff-only master
git status --short --branch
```

**Why use `--ff-only`?** It lets Git move the branch forward when it has no separate commits. If Git refuses, stop before restoring the stash. Check `git log --oneline --graph --decorate --all -15` for commits on both branches. Keep those commits and the stash intact while you decide how to combine them.

### 5. Restore the header work

Skip this step if you had no unfinished work. Find the stash you verified in step 2. Its position can change.

```powershell
git stash list
git stash show --stat --include-untracked "stash@{0}"
```

Replace `0` below if your header stash has another number. Keep the quotes in PowerShell. Confirm the active branch is `feature/responsive-header` before applying.

```powershell
git stash apply "stash@{0}"
git status
```

**If you see a conflict**, do not apply the stash again.

1. Run `git status` to find the affected files. Open each in VS Code.
2. Keep the intended changes from both versions. For example, if `App.tsx` conflicts, keep the new header import and remove the old `App.css` import if that stylesheet was deleted.
3. Remove any conflict markers and save. If Git could not restore a new file because a file with that name already exists, compare the two versions before overwriting anything.
4. Stage each resolved file individually. For example, use `git add -- frontend/src/App.tsx` if that file conflicted.
5. Run `git status` again and make sure there are no unmerged paths. Keep the stash until you verify the restored files.

### 6. Verify the result and add this guide

```powershell
git status --short --branch
git diff --check
git diff --cached --check
npm --prefix frontend run lint
npm --prefix frontend run build
npm --prefix frontend run dev
```

Open the local URL printed by Vite. Check that the brand and the four navigation links appear. Press `Ctrl+C` to stop Vite when finished.

- [ ] The current branch is `feature/responsive-header`.
- [ ] The repository root contains `AGENTS.md`.
- [ ] The `docs` folder contains `react-fundamentals.md`.
- [ ] The header changes and new files are present.
- [ ] Lint and build pass, and the browser shows the expected header.

Copy this guide into `docs/git-and-github.md`. To commit just this document, review the staged file list first.

```powershell
git add -- docs/git-and-github.md
git diff --cached --name-only
```

If other files are staged, the following path-specific commit leaves them out.

```powershell
git commit -m "docs: document the GitHub cleanup and header workflow" -- docs/git-and-github.md
```

This commit stays local until you push the branch. Keep the backup stash until you have verified and committed your header changes too.

## Quick interview Q&A

**Q1. Why did the files disappear when I switched branches?**

> Each branch points to a commit. My header branch started before I added the documents, so Git showed the older set of files.

**Q2. What is the difference between switching and merging?**

> I switch to choose the branch I want to work on. I merge to bring another branch’s changes into my current branch.

**Q3. Why did I use a stash with `-u`?**

> I wanted to save my unfinished work before updating the branch. The flag also saved new files that Git was not tracking yet.

**Q4. Why use `apply` instead of `pop`?**

> Both restore changes. Apply keeps the backup even after a successful restore. Pop removes the stash after a successful restore.

**Q5. Why did I pull after merging on GitHub?**

> The merge updated the remote branch. I pulled the changes into my local master, then updated my header branch from it.

## Next time you start a feature

Once the changes you depend on are merged and the working tree is clean, create the next branch from the updated master. For example, for a future product listing feature, run these commands.

```powershell
git switch master
git pull --ff-only origin master
git switch -c feature/product-listing
```
