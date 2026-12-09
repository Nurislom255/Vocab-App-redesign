#!/bin/sh
# Copies the database to ~/vocabapp-backups with the date in the name. Safe while the server runs.
set -e
mkdir -p ~/vocabapp-backups
cd ~/vocabapp-online/data
sqlite3 vocabapp.db ".backup '$HOME/vocabapp-backups/vocabapp-$(date +%F-%H%M).db'" 2>/dev/null \
  || "$(command -v node-22 || command -v node)" -e "const {DatabaseSync}=require('node:sqlite');new DatabaseSync('vocabapp.db').exec(\"VACUUM INTO '$HOME/vocabapp-backups/vocabapp-$(date +%F-%H%M).db'\")"
ls -1t ~/vocabapp-backups | tail -n +15 | sed "s|^|$HOME/vocabapp-backups/|" | xargs -r rm --
echo "Backup saved in ~/vocabapp-backups"
