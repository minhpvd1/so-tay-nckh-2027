#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

echo "[1/3] Rebuilding curriculum payload..."
/usr/bin/python3 scripts/build_curriculum.py

echo "[2/3] Checking JavaScript syntax..."
node --check js/store.js
node --check js/svg-diagrams.js
node --check js/app.js
node --check data/academy_curriculum.js

if [[ $# -ge 1 && -n "${1}" ]]; then
  echo "[3/3] Committing and pushing to origin/main..."
  git add -A
  if git diff --cached --quiet; then
    echo "No staged changes to commit."
  else
    git commit -m "$1"
  fi
  git push origin main
  echo "OK: Pushed. GitHub Pages updates automatically at https://minhpvd1.github.io/so-tay-nckh-2027/"
else
  echo "[3/3] Verification OK (no commit message supplied)."
  git status -sb
fi
