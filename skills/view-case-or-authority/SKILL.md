---
name: view-case-or-authority
description: >-
  Open a U.S. case or statute/regulation/rule in LawDiver’s interactive MCP App
  viewer. Use when the user asks to see, open, view, or browse a case or
  authority. Still fetch text before quoting in chat.
---

# Open in LawDiver viewer

## Cases

1. `view_case` with `query` or `caseId`.
2. Metadata only — call `get_opinion_text` before quoting.
3. Good-law detail: `get_good_law` / `goodlaw_check`.

## Statutes / rules / constitutions

1. `view_authority` with section cite or `authorityKey`.
2. Quote tool text when present; never invent unavailable provisions.

Do not use `view_case` for statutes or `view_authority` for cases.
