# Git and GitHub | Hariprabodham Commerce

## How to bring the cleanup into the responsive header branch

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
