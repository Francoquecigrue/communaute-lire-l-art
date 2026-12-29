#!/bin/bash
# Tous les tests, 4 à la fois. Nécessite Node et Playwright (Chromium).
cd "$(dirname "$0")" && python3 ../build.py || exit 1
mkdir -p .out && cp fixtures/* .out/ && cd .out && rm -f *.fail
for f in ../t*.js; do
  (t=$(basename "$f" .js); timeout 90 node "$f" >"$t.txt" 2>&1 && ! grep -q '^ECHEC' "$t.txt" && echo "ok    $t" || { echo "ECHEC $t"; touch "$t.fail"; }) &
  [ "$(jobs -r | wc -l)" -ge 4 ] && wait -n
done
wait
ls *.fail >/dev/null 2>&1 && exit 1 || echo "Tout passe."
