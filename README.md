# VocabApp Online

A web app for 1st and 2nd year CS students to learn the vocabulary of their courses.
Team Atlas, CAU Computer Programming final project. This is the "future improvement" of the
C++ console version: same 15 subject libraries (852 words), plus the 30,000-word dictionary.

- **Home:** welcome, Spotlight search (Ctrl/⌘ K), dashboard (streak and daily goal, progress and next unlock,
  weakest subjects and words, recent games and weekly rank), leaderboard preview, Play / Learn tiles, library strip.
- **Play:** Quiz race, Card challenge, Matching, Mnemonics. Against bots, random players (bots fill empty seats after 10 s),
  or friends with a 4-letter room code.
- **Learn:** spaced-repetition flashcards (Leitner boxes) and a practice quiz that earns coins (hints cost coins).
- **Library:** 2 free first-year libraries, the rest unlocked with coins (100, then +50 each time).
- **Leaderboard:** weekly XP, multiplayer rating (Elo), words mastered, coins.
- **Accounts:** start as a guest; create an account later and keep all progress.

Server: Node.js 22.13 or newer (it has `node:sqlite` built in), no runtime packages.
Browser app: Svelte 5, built with Vite (`web/` → `web/dist`). Package manager: pnpm (via `corepack pnpm`).

## Run it on your computer

```sh
node --version            # must be v22.13 or newer
corepack pnpm install     # once, installs Svelte and Vite
corepack pnpm build       # builds web/ into web/dist
corepack pnpm start       # http://localhost:3000
```

While developing: `corepack pnpm dev` starts the API server and Vite together. Open http://localhost:5173;
changes to the app show up instantly.

The database file `data/vocabapp.db` is created on first start. Delete it to start from zero.

## Put it online at https://vocabapp.tech

Short version (the full walkthrough is in DEPLOY.md):
Launch a t3.micro (Amazon Linux 2023) → Elastic IP → DNS A records at get.tech → upload the zip → install nodejs22 → `vocabapp.service` (Node on 127.0.0.1:3000)
→ Caddy (`deploy/Caddyfile`, `deploy/caddy.service`) gets the HTTPS certificate and forwards to Node.

### Updating after a code change

```sh
./vocabapp-online/deploy/backup.sh       # keep player data safe first
unzip -o vocabapp-online.zip             # the zip has no .db file, so data is not overwritten
sudo systemctl restart vocabapp
```

### Backups

`./vocabapp-online/deploy/backup.sh` copies the database to `~/vocabapp-backups` (keeps the last 14).
Add it to cron to run every night: `crontab -e` → `0 3 * * * /home/ec2-user/vocabapp-online/deploy/backup.sh`.

## Security notes

- Served over HTTPS by Caddy, so passwords are encrypted on the way. If someone opens it over plain http
  (for example by IP), the sign-up page warns them. Passwords are stored as scrypt hashes with a random salt.
- Never commit the `.pem` key. `.gitignore` already skips `*.pem` and the database.

## How the games are scored

| Mode | Rule |
|---|---|
| Quiz race | 10 questions, 15 s each. Correct = 100 + up to 100 for speed. Wrong = 0. |
| Card challenge | Each player throws a card twice. First right answer 3, second 2, third 1. If nobody is right, the thrower gets 3. |
| Matching | 10 words in 60 s. +10 per match, −3 per wrong try (score never below 0), plus 1 point per second left if all 10 are matched. So 10 right in 10 s always beats 5 right in 4 s. |
| Mnemonics | Standard (10 words, 45 s to study, 4 choices) or Advanced (13 words, 60 s, 5 choices). Then pick the word for each meaning, 12 s each: 10 / 20 / 30 by level, +10 under 4 s, +5 under 8 s. Most right answers wins; ties go to the lower total time. |

Rewards: coins and XP depend on place and correct answers. Bot games give half and do not change rating.
Rating (Elo, K = 32) only changes between real players.

**Fair timing.** The browser measures the time from showing the question to the click. The server also measures
it, and every 4 s it measures the player's ping. If the device time fits inside the server time minus the ping
(with a 0.5 s margin), the device time is used, so slow internet does not punish anyone. If it doesn't fit
(for example a faked "1 ms" answer), the server's own time minus the ping is used.

## Code map

```
server.js            HTTP routes, static files, live event stream
server/words.js      loads words.json, oewn-extra.json + subjects.txt, search (exact + similar with typo distance), questions
server/db.js         SQLite tables and helpers
server/players.js    guests and accounts, coins, libraries, favourites, spaced repetition, dashboard, leaderboards
server/live.js       Server-Sent Events per player and ping measurement
server/games.js      matchmaking, lobbies, bots, the 3 multiplayer modes, solo practice quiz, fair timing
public/index.html    app shell
public/css/app.css   all styles (light and dark theme)
public/js/core.js    API calls, live stream, small DOM helper, router, icons
public/js/spotlight.js  the search dialog and word cards
public/js/app.js     top bar, welcome screen, routes
public/js/views/     home, play (setup + game table), learn, library, leaderboard, account
data/words.json      30,852 words with levels (dictionary + subject words); the ones games use
data/oewn-extra.json 42,605 more Open English WordNet 2025 words, dictionary only (scripts/import-oewn.js)
data/subjects.txt    the 15 subjects
deploy/              systemd services, Caddyfile, backup script
```

Parts of this code were drafted with help from Claude (AI) and reviewed and modified by the team, as noted in
the file headers.
