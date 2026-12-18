# VocabApp Online

A web app for 1st and 2nd year Computer Science, Biomedical Engineering and Industrial Engineering students
to learn the vocabulary of their courses.
Team Atlas, CAU Computer Programming final project. This is the "future improvement" of the
C++ console version: same 15 Computer Science libraries (852 words), plus 20 Biomedical and Industrial
Engineering libraries (1,160 words) and the 30,000-word dictionary.

- **Home:** Play now (a 10-word Quiz with no setup), the daily goal with Review for words due again, streak,
  words mastered and coins. Search any word from the search bar under the greeting, the search button, or Ctrl/⌘ K
  (72,000+ words, typo-tolerant).
- **Play:** four games, each with only the options it needs.
  - **Quiz:** single player, 10 questions, word → meaning or meaning → word, filters by topic or course, difficulty
    and part of speech.
  - **Card challenge:** 4 seats, Classic (throw word cards at each other, with rare power cards) or Blitz.
  - **Matching:** match 10 words to their meanings in 90 s.
  - **Mnemonics:** study 10 or 13 words against the clock, then recall them from their meanings.
  - The last three can be played against bots, random players at your level who picked the same words in Preferences (once a second player is found, a 10 s countdown; bots take empty seats only if every player allows them in Preferences)
    or friends in a room (Play → Create a room: the host picks the game, game type, words and whether bots fill empty seats,
    and friends join with its 4-letter code); Matching and Mnemonics also alone. Who to play with is a choice in each game's Preferences (the gear on Play).
- **Learn:** your major's courses first (picked at sign-up, changeable in Settings), then other majors' courses;
  each course by syllabus week, with lessons (reading, math and code, then a final test with new
  numbers on every attempt) and a course Quiz. Saved words in folders. Unlock more courses with coins
  (2 free at the start, then 100, +50 each time).
- **Ranks:** XP today, this week, all time, and the longest streaks.
- **Accounts:** start as a guest (removed after 30 days unused); create an account later and keep all progress. A recovery code, shown once when the account is made, resets a forgotten password ("Forgot password?"); Settings makes a new one.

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
The admin page runs alongside at http://localhost:3001 (only on this computer).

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
- The admin page (`server/admin.js`) listens only on 127.0.0.1:3001 and is opened through an SSH tunnel (DEPLOY.md,
  "Admin page"). It has no login of its own and nothing about it appears in the app. It answers only requests
  addressed to localhost, refuses cross-site requests, and logs every change.

## How the games are scored

| Game | Rule |
|---|---|
| Quiz | 10 questions. 10 / 20 / 30 XP for A / B / C words, +5 for answering within 12 s. Wrong = 0. "Remove an option" costs 10 XP, at most 2 per question. A quiz never takes XP away. |
| Card challenge, Classic | 3 rounds; each round every player gets 3 word cards and 1 power card and throws 3. Others answer in 12 s: first right 30, second 20, third 10, plus 5 / 10 / 15 on A / B / C cards. Nobody right → the thrower gets 10 / 20 / 30. Powers: Twin (2 cards at once; only players right on both score, each who misses either gives the thrower 10), Duel, Lightning, Steal (20 from each player who misses), Safe throw. |
| Card challenge, Blitz | Nobody throws: everyone answers the same 4 words, 10 s each; first right 30, second 20, third 10. |
| Matching | 10 pairs in 90 s. 10 / 20 / 30 per pair by level; a wrong try costs nothing but locks that word. Time bonus: seconds left, only with at least 7 of 10 matched. |
| Mnemonics | Standard (10 words, 45 s to study, 4 choices) or Advanced (13 words, 60 s, 5 choices). Then pick the word for each meaning, 12 s each: 10 / 20 / 30 by level, +10 under 4 s, +5 under 8 s. Most right answers wins; ties go to the lower total time. |

Rewards: with others, XP = score + 40 / 30 / 20 / 10 for 1st–4th place; alone, XP = score. Coins = XP ÷ 10.
Replaying a pick whose words you have almost all mastered gives no coins or XP. Rating (Elo) only changes when
two or more people played.

**Fair timing.** The browser measures the time from showing the question to the click. The server also measures
it, and every 4 s it measures the player's ping. If the device time fits inside the server time minus the ping
(with a 0.5 s margin), the device time is used, so slow internet does not punish anyone. If it doesn't fit
(for example a faked "1 ms" answer), the server's own time minus the ping is used.

## Code map

```
server.js               HTTP routes, static files, live event stream
server/words.js         loads the dictionary and the course libraries, which major takes which course, search
server/libraries.js     reads the course libraries in data/libraries/ (stable word ids)
server/db.js            SQLite tables and helpers
server/players.js       guests and accounts, coins, libraries, saved-word folders, spaced repetition, dashboard, ranks
server/vocab.js         how well a player knows each word level; words picked at their level
server/live.js          Server-Sent Events per player and ping measurement
server/quiz.js          the Quiz, fair timing
server/rooms.js         what the multiplayer games share: rooms, matchmaking, bots, friends' room codes, rewards
server/wordsource.js    where a multiplayer game's words come from (general topics or courses)
server/cards.js         Card challenge (Classic and Blitz)
server/matching.js      Matching
server/mnemonics.js     Mnemonics
server/lessons.js       loads and checks the lessons in content/lessons/
server/template.js      lesson test problems with new numbers on every attempt
server/admin.js         the admin page's server (127.0.0.1:3001 only); server/admin/ holds its page
server/notices.js       gifts, deductions and other changes the player is told about, and players' reports of them
server/manage.js        the admin page's progress and account changes (reset, set values, libraries, rename, block)
server/stats.js         who is online, and the daily numbers behind the admin page's charts
web/src/App.svelte      app shell and routes
web/src/app.css         shared styles (light and dark theme, icon tiles, grouped lists, glass pills)
web/src/pages/          one file per page and game (Home, Play, setups, game boards, Learn, Course, Lesson, Ranks, ...)
web/src/components/     navigation, search, rules, save button, word-source picker, ...
web/src/lib/            API and live state per game, Lucide icon wrapper, Markdown renderer
content/lessons/        the lessons, one Markdown file each, by course
data/words.json         30,852 words with levels (dictionary + course words); the ones games use
data/oewn-extra.json    42,605 more Open English WordNet 2025 words, search only (scripts/import-oewn.js)
data/subjects.txt       all 35 courses (name, year, semester, elective)
data/curricula.txt      which major takes which course, in which year and semester
data/libraries/         one word library per Biomedical / Industrial course (word, part of speech, definition, example)
scripts/check-libraries.js  checks those libraries (corepack pnpm check:libraries)
deploy/                 systemd services, Caddyfile, backup script
```

Parts of this code were drafted with help from Claude (AI) and reviewed and modified by the team, as noted in
the file headers.
