---
name: check-citation-good-law
description: >-
  Verify U.S. case, statute, or specialty citations against LawDiver and report
  match status plus good-law / treatment. Use when the user asks if a cite is
  real, still good law, or overruled. Do not invent treatment signals.
---

# Check citations and good law

Use LawDiver caselaw MCP tools only.

1. `check_citation` with `citation` or `citations` (max 50).
2. Report match vs no-match. Case statuses may be `overruled`, `overruled_in_part`, `reversed`, `reversed_in_part`, `superseded`, `abrogated` (and vacated variants). **Reversed** = reversed on appeal; **overruled** = later court rejected the precedent.
3. More depth: `retrieve_case`, `get_good_law`, `goodlaw_check`, or `view_case`.
4. Statute/rule hits with `authorityKey` → `retrieve_statute` / `view_authority`.

Never invent Shepard’s-style treatment or substitute a “similar” cite on no-match.
