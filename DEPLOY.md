# Deploy VocabApp Online to https://vocabapp.tech (starting from zero)

You need: an AWS account, the domain `vocabapp.tech` (get.tech), Windows PowerShell, and `vocabapp-online.zip`.
**PC** = PowerShell on your computer. **EC2** = on the server after `ssh`.

## 1. Launch the server (EC2 instance)

AWS Console → top-right region menu: pick one close to Uzbekistan, e.g. **Europe (Frankfurt) eu-central-1**.
Then EC2 → **Launch instance**:

| Setting | Choose |
|---|---|
| Name | `vocabapp` |
| AMI | **Amazon Linux 2023**, 64-bit (x86) |
| Instance type | **t3.micro** (Free tier eligible). 1 GB RAM is enough: the app used ~160 MB in our test (dictionary loaded, no players). |
| Key pair | **Create new key pair** → name `vocabapp-key`, RSA, `.pem` → it downloads. Keep it safe; never put it on GitHub. AWS can't give it to you again. |
| Network settings | **Create security group**, tick: *Allow SSH traffic from* → **My IP**; *Allow HTTPS traffic from the internet*; *Allow HTTP traffic from the internet* |
| Storage | 8 GiB gp3 (default) |

Click **Launch instance**. Wait until *Instance state* = Running and *Status check* = 2/2 passed.

## 2. Give it a fixed IP (Elastic IP)

The automatic public IP changes every time the instance stops and starts; the domain would then point to nothing.

EC2 → **Elastic IPs** → **Allocate Elastic IP address** → Allocate → select it → **Actions → Associate Elastic IP
address** → Instance `vocabapp` → Associate. Use this IP everywhere below (`YOUR_IP`).

## 3. Point the domain to it (get.tech)

get.tech → your domain → DNS management (the menu may be called "Manage DNS"):

1. Delete existing A/CNAME records for `@` and `www` (parking page).
2. **A** record, host `@` (or empty) → `YOUR_IP`.
3. **A** record, host `www` → `YOUR_IP`.

Check (**PC**): `nslookup vocabapp.tech` must show `YOUR_IP` (minutes, sometimes a few hours).

## 4. Connect

**PC**, in the folder with the key and the zip (Windows refuses keys that other users can read, so fix that once):

```powershell
icacls .\vocabapp-key.pem /inheritance:r
icacls .\vocabapp-key.pem /grant:r "$($env:USERNAME):(R)"
scp -i .\vocabapp-key.pem .\vocabapp-online.zip ec2-user@YOUR_IP:~
ssh -i .\vocabapp-key.pem ec2-user@YOUR_IP
```

Type `yes` the first time. If ssh times out: your IP changed (home Wi-Fi vs university) → security group → edit the
SSH rule → Source: My IP.

## 5. Install Node 22 and start the app

**EC2:**

```sh
sudo dnf install -y nodejs22 unzip cronie
node-22 --version                 # must be v22.13 or newer
unzip -o vocabapp-online.zip
sudo cp vocabapp-online/deploy/vocabapp.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now vocabapp
curl -s localhost:3000/api/subjects | head -c 200   # JSON with subject names = working
```

If not: `journalctl -u vocabapp -n 40`.

## 6. Install Caddy (HTTPS)

```sh
curl -L "https://caddyserver.com/api/download?os=linux&arch=amd64" -o caddy
chmod +x caddy && sudo mv caddy /usr/local/bin/
caddy version
sudo groupadd --system caddy
sudo useradd --system --gid caddy --create-home --home-dir /var/lib/caddy --shell /usr/sbin/nologin caddy
sudo mkdir -p /etc/caddy
sudo cp vocabapp-online/deploy/Caddyfile /etc/caddy/Caddyfile
sudo cp vocabapp-online/deploy/caddy.service /etc/systemd/system/
```

Start it **only after** `nslookup` from step 3 shows your IP:

```sh
sudo systemctl daemon-reload
sudo systemctl enable --now caddy
journalctl -u caddy -f      # wait for "certificate obtained successfully", then Ctrl+C
```

## 7. Test

- **https://vocabapp.tech** shows the padlock; `http://` and `www.` jump to it.
- Guest → Play → Quiz race → Bots: questions appear and bots answer = live updates work.
- Phone + computer: open a Friends room on one, join with the code on the other.

## 8. Nightly backup (once)

```sh
sudo systemctl enable --now crond
crontab -e     # press i, paste the line, Esc, type :wq, Enter
0 3 * * * /home/ec2-user/vocabapp-online/deploy/backup.sh
```

## Updating later

**PC:** `scp -i .\vocabapp-key.pem .\vocabapp-online.zip ec2-user@YOUR_IP:~` → **EC2:**

```sh
./vocabapp-online/deploy/backup.sh
unzip -o vocabapp-online.zip
sudo systemctl restart vocabapp
```

## Admin page (through SSH only)

The app also runs an admin page on port 3001, but **only inside the server** (127.0.0.1). It has no login and no
public address: Caddy forwards vocabapp.tech to port 3000 only, and the security group never opens 3001. You reach it
by opening an SSH tunnel with your key, so the key is the login.

**PC**, in the folder with the key (leave this window open while you use the page):

```powershell
ssh -i .\vocabapp-key.pem -N -L 3001:127.0.0.1:3001 ec2-user@YOUR_IP
```

Then open **http://localhost:3001** in your browser. Close the PowerShell window (or Ctrl+C) to close the tunnel.

What it does:
- **Dashboard**: counts, plus charts of players online (24 hours / 7 days), daily and monthly active players, games per
  day and sign-ups per day. History starts when this version was first deployed (older data had already been cleaned up).
- **Users**: search accounts and guests by name or @username; per user: details, devices, recent games;
  - Progress: **Gift or deduct** coins and XP with an optional message (XP changes only their all-time total, not the
    weekly ranks); **Set values** (exact rating, day streak, coins, total XP); **Libraries** (give one for free or take
    one away); **Reset progress** (tick the parts: word knowledge, lessons, rating and game history, XP and streak,
    coins, libraries, saved words, or everything; type RESET to confirm).
  - Account: **Rename** (name, and an account's username: they sign in with the new one); **Sign out everywhere**;
    **Reset password** (shows a temporary password once: give it to the player in person; they can change it in
    Settings); **Block** (signed out everywhere, can't sign in, hidden from the rankings, data kept; the optional
    reason is shown when they try to sign in) and **Unblock**; **Delete** (type the @username to confirm).
  - Each progress or account change has a **Tell the player** box (off by default) with an optional message.
- **Reports**: players who think a deduction or a change they were told about was a mistake. **Refund** gives coins and
  XP back and tells them; **Dismiss** / **Close** closes the report (put a change right by hand first if needed).
- **Admin log**: every change (passwords are never written down).

Players see a gift, a deduction or a change they're told about the next time they are on a menu page (Home, Play, Learn, Ranks, Profile, Settings),
never in the middle of a game or a lesson.

Never add port 3001 to the security group or the Caddyfile.

## Cost

Estimates from AWS's published prices, not a bill: a t3.micro running all month is roughly $8, the Elastic IP
$0.005/hour ≈ $3.60/month, 8 GB disk under $1. Accounts made after 15 July 2025 are on the **Free plan**: this is
paid from your free credits (up to $200), which last 6 months or until used up. Older accounts on the 12-month free
tier get 750 hours/month of t3.micro and of public IPv4 free. Either way: an Elastic IP **not attached** to a running
instance is always charged, so release it if you delete the server. Check Billing → Free Tier / Credits now and then.

## If something is wrong

| Symptom | Check |
|---|---|
| ssh: "UNPROTECTED PRIVATE KEY FILE" | redo the two `icacls` lines |
| ssh: timeout | SSH rule source = your current IP |
| Site doesn't open | `nslookup vocabapp.tech`; 80 and 443 rules; `systemctl status caddy` |
| "502 Bad Gateway" | `systemctl status vocabapp`; `journalctl -u vocabapp -n 40` |
| Caddy log: "challenge failed" | DNS not ready or port 80 closed → fix, `sudo systemctl restart caddy` |
| No live updates in games | `journalctl -u vocabapp -f` while playing; reload the page |
| Admin page doesn't open | the ssh tunnel window must stay open; `journalctl -u vocabapp -n 40` should show "Admin page on http://127.0.0.1:3001" |
