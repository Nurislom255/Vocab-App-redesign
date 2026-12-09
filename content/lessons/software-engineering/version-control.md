---
title: Version control and collaboration
word: version control
week: 7
topic: Git branching, pull requests, code review and issue tracking
tier: full
minutes: 6
---
## Core idea

A team of developers changing the same code at the same time needs a shared history: who changed what, when and why, and a way to combine work safely. **Version control** provides it. **Git** is the standard: every developer has a full copy of the repository's history, and hosting services such as GitHub and GitLab add pull requests, code review and issue tracking on top.

## Git basics

A **commit** is a snapshot of the project with a message, an author and a link to its parent commit(s). The everyday cycle:

```bash
git clone <url>                 # copy a remote repository
git switch -c feature/login     # create and switch to a new branch
git add login.py                # stage changes
git commit -m "Add login form"  # record a snapshot
git pull                        # fetch and merge others' commits
git push -u origin feature/login   # upload your branch
git log --oneline               # view history
```

Write small commits with clear messages ("Fix crash when cart is empty", not "stuff").

## Branches and merging

A **branch** is a movable pointer to a line of commits, so work can proceed in parallel. **Merging** combines branches. If `main` hasn't moved since the branch was created, Git can **fast-forward**: just move the pointer. Otherwise it creates a **merge commit** with two parents, or you **rebase** the branch to replay its commits on top of the new `main`. If both sides changed the same lines (or one deleted a file the other edited), Git reports a **merge conflict** that a human must resolve.

Common workflows: **GitHub flow** (short-lived feature branches merged into `main` through pull requests, `main` always deployable), **Git flow** (long-lived `develop` and `release` branches, suited to scheduled releases), **trunk-based development** (everyone integrates into `main` at least daily, unfinished features hidden behind flags), and the **forking workflow** of open-source projects.

## Pull requests and code review

A **pull request** (PR) proposes merging a branch. Teammates **review** it: they look for bugs, unclear code, missing tests and security issues, and suggest improvements. Automated checks (tests, linters) run too (week 11). Reviews spread knowledge and catch defects early; small PRs get faster, better reviews.

## Issues and versions

**Issue trackers** (GitHub Issues, Jira) record bugs, features and tasks; linking commits and PRs to issues ("Fixes #42") keeps a trail. Releases are tagged with **semantic versions** MAJOR.MINOR.PATCH: increment PATCH for bug fixes, MINOR for new backward-compatible features (resetting PATCH), and MAJOR for breaking changes (resetting both).

## Worked example

Version 2.4.1. A bug fix gives 2.4.2; a new optional API parameter gives 2.5.0; removing an endpoint clients use gives 3.0.0.

## Recap

- Commit = snapshot; branch = pointer; merge, fast-forward, rebase; conflicts need humans.
- Workflows: GitHub flow, Git flow, trunk-based, forking.
- PRs + code review + automated checks before merging.
- Issues track work; semantic versioning MAJOR.MINOR.PATCH.

## Check yourself

### What does `git commit` do?
- [ ] Uploads changes to GitHub
- [x] Records a snapshot of the staged changes in the local repository
- [ ] Downloads others' changes
Why: `git push` uploads.

### When does Git report a merge conflict?
- [x] When both branches changed the same lines differently
- [ ] Whenever two branches are merged
- [ ] When a commit message is too long
Why: Git can't decide which version is right.

### What is a pull request?
- [ ] A command that downloads code
- [x] A proposal to merge a branch, where the changes are reviewed and discussed
- [ ] A request to delete a repository
Why: It's the centre of code review on GitHub and GitLab.

## Final test

### Which Git command [[pick(t, "copies a remote repository to your computer", "records your staged changes as a snapshot", "uploads your local commits to the remote", "fetches teammates' commits and merges them into your branch", "creates a new branch and switches to it", "shows the history of commits")]]?
Given: t = 0..5
- [x] `[[pick(t, "git clone", "git commit", "git push", "git pull", "git switch -c", "git log")]]`
- [ ] `[[pick((t + 1) % 6, "git clone", "git commit", "git push", "git pull", "git switch -c", "git log")]]`
- [ ] `[[pick((t + 2) % 6, "git clone", "git commit", "git push", "git pull", "git switch -c", "git log")]]`
- [ ] `[[pick((t + 4) % 6, "git clone", "git commit", "git push", "git pull", "git switch -c", "git log")]]`
Why: clone copies, commit records, push uploads, pull downloads and merges, switch -c branches, log shows history.

### Since `feature` branched off, it has [[b]] new commit(s) and `main` has [[a]]. What happens when `feature` is merged into `main` with `git merge`?
Given: a = 0..3; b = 1..5; L = if(a == 0, 0, 1)
- [x] [[pick(L, "A fast-forward: main's pointer simply moves to feature's last commit", "A merge commit with two parents is created")]]
- [ ] [[pick(1 - L, "A fast-forward: main's pointer simply moves to feature's last commit", "A merge commit with two parents is created")]]
- [ ] The commits of main are deleted
- [ ] Git always reports a conflict
Why: [[pick(L, "main hasn't moved, so no merge commit is needed.", "Both branches have new commits, so their histories must be joined.")]]

### Which workflow is described: [[pick(t, "short-lived feature branches merged into an always-deployable main through pull requests", "long-lived develop and release branches with hotfix branches for scheduled releases", "everyone integrates small changes into main at least daily, hiding unfinished features behind flags", "contributors copy the repository to their own account and send pull requests back")]]?
Given: t = 0..3
- [x] [[pick(t, "GitHub flow", "Git flow", "Trunk-based development", "Forking workflow")]]
- [ ] [[pick((t + 1) % 4, "GitHub flow", "Git flow", "Trunk-based development", "Forking workflow")]]
- [ ] [[pick((t + 2) % 4, "GitHub flow", "Git flow", "Trunk-based development", "Forking workflow")]]
- [ ] [[pick((t + 3) % 4, "GitHub flow", "Git flow", "Trunk-based development", "Forking workflow")]]
Why: Each workflow balances integration speed against release control differently.

### Two developers edit the same file. [[pick(t, "Both changed line 12 in different ways.", "One edited lines 1–5, the other lines 200–210.", "They edited different files only.", "One deleted the file; the other edited it.", "Both renamed the same variable on the same line to different names.", "One added a new function at the end; the other fixed a typo at the top.")]] What happens when the branches are merged?
Given: t = 0..5; L = pick(t, 0, 1, 1, 0, 0, 1)
- [x] [[pick(L, "A merge conflict that a person must resolve", "Git merges the changes automatically")]]
- [ ] [[pick(1 - L, "A merge conflict that a person must resolve", "Git merges the changes automatically")]]
- [ ] Git silently keeps only the newest change
- [ ] Both branches are deleted
Why: Git combines changes to different regions automatically; overlapping or contradictory changes need a human decision.

### The current version is [[x]].[[y]].[[z]]. What should the next version be after [[pick(t, "a bug fix", "adding a new, backward-compatible feature", "a change that breaks existing clients")]]?
Given: t = 0..2; x = 1..5; y = 0..9; z = 0..9
- [x] [[pick(t, x + "." + y + "." + (z + 1), x + "." + (y + 1) + ".0", (x + 1) + ".0.0")]]
- [ ] [[pick((t + 1) % 3, x + "." + y + "." + (z + 1), x + "." + (y + 1) + ".0", (x + 1) + ".0.0")]]
- [ ] [[pick((t + 2) % 3, x + "." + y + "." + (z + 1), x + "." + (y + 1) + ".0", (x + 1) + ".0.0")]]
- [ ] [[x + "." + (y + 1) + "." + (z + 1)]]
Why: PATCH for fixes, MINOR for compatible features (PATCH resets), MAJOR for breaking changes (both reset).

### What makes Git a distributed version control system?
- [ ] It runs on many servers only
- [x] Every clone has the full history, so most work happens locally
- [ ] Files are split across computers
- [ ] It needs the internet for every command
Why: Commits, branches and history work offline.

### What does a good commit message do?
- [ ] Lists every changed file
- [x] Says briefly what changed and why
- [ ] Contains only the date
- [ ] Is as short as possible, like "fix"
Why: History is read far more often than it's written.

### What is `git rebase` used for?
- [ ] Deleting a branch
- [x] Replaying a branch's commits on top of another branch for a linear history
- [ ] Creating a repository
- [ ] Undoing all commits
Why: Never rebase commits others have already pulled.

### Why are small pull requests better?
- [ ] They are never reviewed
- [x] They are reviewed faster and more thoroughly, and are easier to revert
- [ ] Git can't handle large ones
- [ ] They skip automated tests
Why: Reviewers lose focus on huge diffs.

### What does a code reviewer look for?
- [x] Bugs, unclear code, missing tests and security problems
- [ ] Only spelling
- [ ] The author's typing speed
- [ ] Nothing; reviews are a formality
Why: Reviews also spread knowledge of the codebase.

### What does "Fixes #42" in a commit or PR do on GitHub?
- [ ] Deletes issue 42
- [x] Links to issue 42 and closes it when merged into the default branch
- [ ] Assigns 42 reviewers
- [ ] Creates 42 commits
Why: It keeps a trail from issue to code.

### What is a branch in Git?
- [ ] A copy of all files
- [x] A movable pointer to a commit
- [ ] A remote server
- [ ] A tag for releases
Why: Creating one is cheap and instant.

### What does `git add` do?
- [x] Stages changes to be included in the next commit
- [ ] Commits the changes
- [ ] Adds a remote
- [ ] Creates a file
Why: Staging lets you choose exactly what goes into each commit.

### What is the main idea of trunk-based development?
- [ ] Branches live for months
- [x] Integrate small changes into main very often, using feature flags for unfinished work
- [ ] Never use branches or flags
- [ ] Only one developer commits
Why: Frequent integration avoids painful big merges.

### Why use an issue tracker?
- [ ] To store the source code
- [x] To record, prioritise and follow bugs, features and tasks
- [ ] To run tests
- [ ] To host the website
Why: It's the team's shared to-do list and history of decisions.
