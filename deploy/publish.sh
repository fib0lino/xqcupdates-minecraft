#!/bin/sh
# Publishes ../site: the files at https://cdn.fibo.lol/xqcupdates/ first, then the pages at https://fibo.lol/xqcupdates/
#   sh publish.sh        both
#   sh publish.sh cdn    only the files; the pages people see do not change
set -e
cd "$(dirname "$0")"
version="$(node build.mjs)"
npx -y wrangler deploy -c cdn.jsonc
[ "$1" = cdn ] && exit 0
# Never point the pages at files that are not up yet
for try in 1 2 3 4 5 6; do
  curl -sfo /dev/null "https://cdn.fibo.lol/xqcupdates/$version/mine/licenses.txt?try=$try" && break
  [ "$try" = 6 ] && { echo "The CDN is not answering. The pages were not published."; exit 1; }
  sleep 5
done
npx -y wrangler deploy -c wrangler.jsonc
