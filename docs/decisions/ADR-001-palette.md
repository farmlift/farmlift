# ADR-001 — Brand Palette

- **Status:** Accepted
- **Date:** 2026-12-07

## Context

The initial static prototype (built in Kilo Code) used a palette of #1B4332 (forest), #2D6A4F (agri), #FAF7F0 (cream), #B08D57 (gold). The master development command specifies a different palette: #174D35, #438653, #F7F5EC, #C5A45A.

## Decision

Adopt the master command palette for the four core colours, while retaining the Kilo Code token structure and secondary tokens (--green-light, --cream, --gold-dark, --text-dark, --text-muted, --border).

## Consequences

- The four core brand colours in the prototype are updated.
- Secondary and utility tokens are retained as-is; harmonisation is deferred until Phase 2 (design system) once contrast ratios can be measured against the new palette.
- Future components must reference the tokens in :root, never hardcoded hex values.
