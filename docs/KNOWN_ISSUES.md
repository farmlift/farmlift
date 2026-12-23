# Known issues and outstanding gates

Updated: 2026-12-23

## Integration and launch blockers

- The approved existing Supabase project is unknown. URL and publishable key are absent; migration has not run and staff access cannot be exercised.
- No Meta App secret, verify token, Cloud API access token, official phone-number ID or webhook subscription is configured. The `+1 555-937-0083` number has not been verified against Meta and has not been contacted.
- WhatsApp webhook, local inbox and outbound code have unit/build checks only. Database persistence and provider delivery remain untested. Media download/storage and notification delivery are not implemented.
- The local `codex/harden-send` branch has commits `e9eff56` and `53d0052` plus uncommitted current-turn webhook/inbox changes. GitHub push previously failed due network connectivity. Production was not deployed.
- Current CRM gaps include lead status/assignment/history workflows, public application intake, staff management, in-app/personal notifications, automation and date-filtered reporting/export. The dashboard has only current exact record counts, not analytical reports.

## Local checks

Latest checks after CRM and partnership additions: `pnpm run check` passed with zero accessibility violations/errors across 29 audited routes; `pnpm run build` passed; five webhook policy unit tests passed. These do not validate Supabase or Meta integration.

## Unrelated workspace files

Untracked `images/` and `artifacts/ui-rebuild/` content is preserved and excluded from CRM commits.
