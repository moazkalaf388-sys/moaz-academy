#!/usr/bin/env bash
# Usage: ./deploy.sh <owner> <repo> <token-file>
set -euo pipefail
OWNER="$1"; REPO="$2"; TOKEN_FILE="$3"
TOKEN="$(cat "$TOKEN_FILE")"
git remote remove origin 2>/dev/null || true
git remote add origin "https://${OWNER}:${TOKEN}@github.com/${OWNER}/${REPO}.git"
git branch -M main
git push -u origin main --force
curl -s -X POST -H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/${OWNER}/${REPO}/pages" \
  -d '{"source":{"branch":"main","path":"/"}}' -o /tmp/pages.json -w 'pages:%{http_code}\n'
head -c 300 /tmp/pages.json
