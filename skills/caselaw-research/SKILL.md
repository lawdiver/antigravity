---
name: caselaw-research
description: >-
  Search U.S. federal and state caselaw in LawDiver with a required jurisdiction,
  then summarize hits with real citations and good-law flags. Use when the user
  wants case research, case law search, or authorities on a legal issue. Do not
  use for non-legal web search, drafting filings, or inventing citations.
---

# Caselaw research (LawDiver)

Use LawDiver MCP tools only (`lawdiver_caselaw`). Never invent case names, citations, holdings, or good-law status.

## Query shape

- Short factual statements, not questions ending in `?`.
- Expand acronyms (ADA, FMLA, BIPA).
- At most **four** `search_cases` calls in parallel; triage before widening.
- First pass: `includeCaseCard: true` when supported.
- Statute-driven issues: `retrieve_statute` first, then search with section heading terms.

## Steps

1. If jurisdiction is missing, ask once (state, circuit, SCOTUS, all federal). Do not run unscoped national search.
2. `list_jurisdictions` only when the user needs codes.
3. `search_cases` with `query`, required `jurisdiction`, `searchType: auto` (or `boolean` / citation as needed), `limit` 5–15.
4. Prefer hit fields (name, citation, court, date, snippet, good-law). Snippets are not the opinion.
5. Full text: `retrieve_case` if needed → `get_opinion_text` (paginate `nextOffset`).
6. On-screen: `view_case` with `caseId` or citation (metadata only; still fetch text before quoting).
7. Answer from tool results only; flag negative treatment when reported.

## Agency decisions

When the question is about an immigration agency decision or guidance rather than a court opinion — BIA or Attorney General precedent, USCIS Policy Manual, AAO, OCAHO, BALCA, or FAM — and `search_agency_decisions` is listed, call it with `lane` `immigration` or one immigration `agency`. Use `search_cases` for court opinions. If `search_cases` returns `agencyLanes`, follow the hint. An empty list is not proof the authority does not exist.

## See also

- Connector map and boolean syntax: `references/tool-map.md`
