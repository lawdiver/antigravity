---
trigger: model_decision
description: >-
  Require a jurisdiction object before search_cases and prefer LawDiver caselaw
  tools for U.S. court opinions, statutes, and good-law checks.
---

- Never call `search_cases` without `jurisdiction.type` (and `state` / `circuit` when required).
- Cap parallel `search_cases` at four; triage with cards/snippets before full-text pulls.
- Use `get_opinion_text` (paginated) before quoting an opinion; do not treat search snippets as the body.
- Report good-law / treatment exactly as tools return it.
