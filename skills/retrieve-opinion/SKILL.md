---
name: retrieve-opinion
description: >-
  Resolve a U.S. case citation or name in LawDiver and load full opinion text
  for quoting. Use for a known citation’s body or quotes. Not for free-form
  topic search (caselaw-research).
---

# Retrieve full opinion text

1. `retrieve_case` with citation or name.
2. If ambiguous, confirm `caseId` (or present candidates).
3. `get_opinion_text` with `caseId`; paginate with `nextOffset` while `truncated`.
4. Quote only returned text. Prefer this over search excerpts.
5. Optional: `get_good_law` / `goodlaw_check`; `view_case` to open the viewer (metadata only).

Never invent pin cites or claim a full retrieve if you stopped while truncated.
