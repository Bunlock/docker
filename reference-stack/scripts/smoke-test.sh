#!/bin/sh
set -eu

base_url="${BASE_URL:-http://localhost:8080}"

server_one_health="$(curl --fail --silent --show-error "$base_url/server-1/health")"
server_two_health="$(curl --fail --silent --show-error "$base_url/server-2/health")"

printf '%s' "$server_one_health" | grep -q '"serverId":"server-1"'
printf '%s' "$server_two_health" | grep -q '"serverId":"server-2"'

curl --fail --silent --show-error -X POST "$base_url/server-1/visits" >/dev/null
curl --fail --silent --show-error -X POST "$base_url/server-2/visits" >/dev/null

visits_from_one="$(curl --fail --silent --show-error "$base_url/server-1/visits")"
visits_from_two="$(curl --fail --silent --show-error "$base_url/server-2/visits")"

printf '%s' "$visits_from_one" | grep -q '"serverId":"server-1"'
printf '%s' "$visits_from_one" | grep -q '"serverId":"server-2"'
test "$visits_from_one" = "$visits_from_two"

printf 'Smoke test passed for %s\n' "$base_url"
