---
title: Continuous integration and delivery
word: pipeline
week: 11
topic: CI/CD pipelines, GitHub Actions, build tools and Docker basics
tier: full
minutes: 6
---
## Core idea

If developers merge their work only once a month, every merge is a painful week of conflicts and surprises. **Continuous integration (CI)** means merging small changes into the main branch often, at least daily, with a server automatically building and testing every change. **Continuous delivery (CD)** goes further: every change that passes the pipeline is ready to release with one click; **continuous deployment** releases it automatically.

## The pipeline

A **pipeline** is a series of automated **stages**, each a set of **jobs**:

1. **Build**: fetch dependencies and compile (build tools such as Maven, Gradle, npm or pip).
2. **Test**: unit tests, then integration tests; linters and static analysis (week 12).
3. **Package**: produce an artifact, such as a JAR or a Docker image.
4. **Deploy**: to a staging environment, then to production.

Stages run in order and the pipeline stops at the first failure; jobs within a stage can run **in parallel**, so a stage takes as long as its slowest job. A red pipeline means "stop and fix it now".

## GitHub Actions

```yaml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12" }
      - run: pip install -r requirements.txt
      - run: pytest
```

The **workflow** is triggered by events (`on:`), runs **jobs** on fresh **runners**, and each job is a list of **steps**. Secrets (API keys) are stored in the repository settings, never in the code.

## Docker basics

A **container** packages an app with its exact dependencies, so it runs the same on a laptop, in CI and in production ("works on my machine" disappears). A `Dockerfile` describes the **image**:

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "app.py"]
```

`FROM` picks a base image, `RUN` executes commands at build time, `COPY` adds files, `CMD` is what runs when the container starts. Containers share the host's kernel, so they start much faster and are lighter than virtual machines.

## Measuring delivery

The **DORA metrics**: deployment frequency, lead time for changes (commit to production), **change failure rate** (failed deployments ÷ all deployments) and time to restore service.

## Worked example

Build takes 3 minutes; the test stage runs unit tests (6 min) and lint (2 min) in parallel; packaging takes 4. Pipeline time $= 3 + \max(6, 2) + 4 = 13$ minutes.

## Recap

- CI: integrate often, build and test every change automatically.
- Continuous delivery: always releasable; continuous deployment: released automatically.
- Stages in order, parallel jobs within; stop at the first failure.
- Docker images and containers; DORA metrics.

## Check yourself

### What is continuous integration?
- [x] Merging small changes often, with every change built and tested automatically
- [ ] Integrating once at the end of the project
- [ ] Writing code continuously without breaks
Why: Small, frequent merges avoid big painful ones.

### How does continuous deployment differ from continuous delivery?
- [ ] They are identical
- [x] Changes that pass the pipeline go to production automatically, without a manual step
- [ ] It skips testing
Why: Delivery keeps a human release decision.

### What does `FROM` do in a Dockerfile?
- [x] Chooses the base image
- [ ] Copies files
- [ ] Runs the app
Why: Every image builds on another image.

## Final test

### A pipeline runs [[a]] min of build, then a test stage with [[b]] min of unit tests and [[c]] min of linting in parallel, then [[d]] min of packaging. How long does it take [[pick(t, "if everything passes", "if the unit tests fail")]]?
Given: t = 0..1; a = 1..6; b = 3..15; c = 1..8; d = 1..8
Require: b != c
- [x] [[pick(t, a + max(b, c) + d, a + max(b, c))]] min
- [ ] [[pick(t, a + b + c + d, a + b + c)]] min
- [ ] [[pick(t, a + min(b, c) + d, a + max(b, c) + d)]] min
- [ ] [[pick(t, max(max(a, b), max(c, d)), a)]] min
Why: Stages run in sequence and parallel jobs take as long as the slowest; [[pick(t, "nothing fails, so all stages run", "the pipeline stops after the failing test stage, so packaging never runs")]].

### Last month a team deployed [[n]] times and [[f]] deployments caused a failure in production. What is the change failure rate?
Given: n = 20..120; f = 1..25
Require: f < n/3
- [x] [[round(100*f/n, 1)]] %
- [ ] [[round(100*(n - f)/n, 1)]] %
- [ ] [[round(100*f/(n - f), 1)]] %
- [ ] [[f]] %
Why: Change failure rate = failed ÷ all deployments = $[[f]]/[[n]] \approx [[round(100*f/n, 1)]]\%$.

### What does this Dockerfile line do: `[[pick(t, "FROM node:20-alpine", "RUN npm install", "COPY . /app", "CMD [“node”, “server.js”]", "WORKDIR /app", "FROM python:3.12-slim", "RUN pip install -r requirements.txt", "CMD [“python”, “app.py”]")]]`?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 4, 0, 1, 3)
- [x] [[pick(L, "Chooses the base image to build on", "Runs a command while the image is being built", "Copies files from the project into the image", "Sets the command run when a container starts", "Sets the working directory for later instructions")]]
- [ ] [[pick((L + 1) % 5, "Chooses the base image to build on", "Runs a command while the image is being built", "Copies files from the project into the image", "Sets the command run when a container starts", "Sets the working directory for later instructions")]]
- [ ] [[pick((L + 2) % 5, "Chooses the base image to build on", "Runs a command while the image is being built", "Copies files from the project into the image", "Sets the command run when a container starts", "Sets the working directory for later instructions")]]
- [ ] [[pick((L + 3) % 5, "Chooses the base image to build on", "Runs a command while the image is being built", "Copies files from the project into the image", "Sets the command run when a container starts", "Sets the working directory for later instructions")]]
Why: FROM = base, RUN = build-time command, COPY = add files, CMD = start command, WORKDIR = current directory.

### Which practice is described: [[pick(t, "every push to main is built and tested automatically, and developers merge daily", "every change that passes the pipeline sits in a release-ready state; a manager clicks to release", "every change that passes the pipeline goes to production with no human step", "developers merge small branches several times a day and fix a red build immediately", "the team can release any green build by pressing a button whenever business wants", "a passing commit is live for users about 15 minutes after it was pushed, automatically")]]?
Given: t = 0..5; L = t % 3
- [x] [[pick(L, "Continuous integration", "Continuous delivery", "Continuous deployment")]]
- [ ] [[pick((L + 1) % 3, "Continuous integration", "Continuous delivery", "Continuous deployment")]]
- [ ] [[pick((L + 2) % 3, "Continuous integration", "Continuous delivery", "Continuous deployment")]]
- [ ] Waterfall release
Why: CI = integrate and test often; delivery = always releasable, human decides; deployment = released automatically.

### In a GitHub Actions workflow, what is [[pick(t, "`on: [push, pull_request]`", "`runs-on: ubuntu-latest`", "`- run: pytest`", "`jobs:`")]]?
Given: t = 0..3
- [x] [[pick(t, "The events that trigger the workflow", "The kind of machine (runner) the job runs on", "A step that runs a shell command", "The list of jobs the workflow runs")]]
- [ ] [[pick((t + 1) % 4, "The events that trigger the workflow", "The kind of machine (runner) the job runs on", "A step that runs a shell command", "The list of jobs the workflow runs")]]
- [ ] [[pick((t + 2) % 4, "The events that trigger the workflow", "The kind of machine (runner) the job runs on", "A step that runs a shell command", "The list of jobs the workflow runs")]]
- [ ] [[pick((t + 3) % 4, "The events that trigger the workflow", "The kind of machine (runner) the job runs on", "A step that runs a shell command", "The list of jobs the workflow runs")]]
Why: Workflows have triggers (`on`), jobs, runners and steps.

### Where should an API key used by the pipeline be stored?
- [ ] In the source code
- [x] In the CI system's encrypted secrets
- [ ] In the README
- [ ] In a commit message
Why: Anything committed to the repository can leak.

### What should the team do when the main pipeline turns red?
- [ ] Ignore it until the end of the sprint
- [x] Fix it immediately, before merging more changes
- [ ] Disable the failing tests
- [ ] Delete the pipeline
Why: A broken main branch blocks everyone.

### How do containers differ from virtual machines?
- [ ] They are the same
- [x] Containers share the host's kernel, so they are lighter and start faster
- [ ] Containers include a full operating system each
- [ ] VMs can't run Linux
Why: A VM virtualises a whole machine.

### What problem does Docker solve?
- [ ] Slow CPUs
- [x] "Works on my machine": the app runs with the same dependencies everywhere
- [ ] Writing tests
- [ ] Code review
Why: The image contains the exact environment.

### What is a build tool like Maven or npm for?
- [x] Fetching dependencies, compiling, running tests and packaging the project
- [ ] Designing the UI
- [ ] Writing documentation by hand
- [ ] Monitoring production
Why: It makes builds repeatable with one command.

### Why integrate small changes often?
- [ ] To create more merge conflicts
- [x] Conflicts and bugs are found early, when they are small and easy to fix
- [ ] Because Git requires it
- [ ] To avoid testing
Why: Big infrequent merges are painful.

### What is a staging environment?
- [ ] The developer's laptop
- [x] A production-like environment where releases are tested before going live
- [ ] A Git branch
- [ ] A backup server
Why: It catches problems in realistic conditions.

### What does lead time for changes measure?
- [ ] Time spent in meetings
- [x] Time from a commit to that change running in production
- [ ] Number of commits per day
- [ ] Time to write a test
Why: It's one of the four DORA metrics.

### What is a pipeline artifact?
- [ ] An old bug
- [x] A built output such as a JAR file or Docker image
- [ ] A test failure message
- [ ] A Git tag
Why: Artifacts are deployed in later stages.

### Why do pipelines run on fresh runners?
- [x] So each build starts from a clean, known state
- [ ] To use more electricity
- [ ] Because runners can't be reused for security reasons only
- [ ] So the tests are slower
Why: Leftover files can hide or cause problems.
