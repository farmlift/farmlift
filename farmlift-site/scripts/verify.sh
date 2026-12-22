#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-https://farmlift-site.vercel.app}"

request() {
  local method="$1"
  local url="$2"
  local data="${3:-}"
  if [[ "$method" == "POST" ]]; then
    curl -sS -X POST "$url" -H 'Content-Type: application/json' -H 'Accept: application/json' --data "$data" -w $'\n%{http_code}'
  else
    curl -sS -X "$method" "$url" -w $'\n%{http_code}'
  fi
}

split_response() {
  RESPONSE_STATUS="${1##*$'\n'}"
  RESPONSE_BODY="${1%$'\n'*}"
}

expect_status() {
  local label="$1"
  local status="$2"
  local expected="$3"
  if [[ "$status" != "$expected" ]]; then
    printf 'FAIL %s: expected HTTP %s, got HTTP %s\n%s\n' "$label" "$expected" "$status" "$RESPONSE_BODY" >&2
    exit 1
  fi
  printf 'PASS %s: HTTP %s\n' "$label" "$status"
}

for path in / /apply /verification /offer-response; do
  response="$(request GET "$BASE_URL$path")"
  split_response "$response"
  expect_status "GET $path" "$RESPONSE_STATUS" 200
done

response="$(request POST "$BASE_URL/api/send" '{"_honey":"x"}')"
split_response "$response"
expect_status 'honeypot returns success without sending email' "$RESPONSE_STATUS" 200
[[ "$RESPONSE_BODY" == *'"success":true'* ]] || { printf 'FAIL honeypot response: %s\n' "$RESPONSE_BODY" >&2; exit 1; }
printf 'PASS honeypot response: %s (no email sent)\n' "$RESPONSE_BODY"

response="$(request POST "$BASE_URL/api/send" '{"_subject":"Test apply","_replyto":"test@example.com","form_type":"apply","reference_id":"TEST-APPLY","full_name":"Test","full_text":"ping"}')"
split_response "$response"
expect_status 'minimal apply submission' "$RESPONSE_STATUS" 200
[[ "$RESPONSE_BODY" == *'"success":true'* ]] || { printf 'FAIL apply response: %s\n' "$RESPONSE_BODY" >&2; exit 1; }
printf 'Returned id: TEST-APPLY (reference_id; the API response intentionally exposes only success)\n'
printf "CHECK GMAIL INBOX FOR 'Test apply'\n"

response="$(request POST "$BASE_URL/api/send" '{"_subject":"Test verification","form_type":"verification","reference_id":"TEST-VERIFICATION","full_text":"ping"}')"
split_response "$response"
expect_status 'verification without invite' "$RESPONSE_STATUS" 403
[[ "$RESPONSE_BODY" == *'"success":false'* ]] || { printf 'FAIL invite response: %s\n' "$RESPONSE_BODY" >&2; exit 1; }

response="$(request GET "$BASE_URL/api/submissions.csv")"
split_response "$response"
expect_status 'removed submissions CSV endpoint' "$RESPONSE_STATUS" 404

headers="$(curl -sS -I "$BASE_URL/images/manifest.json")"
if [[ "$headers" != *'Cache-Control: public, max-age=31536000, immutable'* && "$headers" != *'cache-control: public, max-age=31536000, immutable'* ]]; then
  printf 'FAIL immutable image cache header missing\n%s\n' "$headers" >&2
  exit 1
fi
printf 'PASS HEAD /images/manifest.json: immutable Cache-Control present\n'

response="$(request GET "$BASE_URL/api/invites?check=INVALID")"
split_response "$response"
expect_status 'invalid invite lookup' "$RESPONSE_STATUS" 200
[[ "$RESPONSE_BODY" == *'"valid":false'* ]] || { printf 'FAIL invalid invite response: %s\n' "$RESPONSE_BODY" >&2; exit 1; }
printf 'PASS invalid invite response: %s\n' "$RESPONSE_BODY"
