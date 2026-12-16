# Caselaw MCP tool map

Server key: `caselaw` → runtime name `lawdiver_caselaw` → `https://lawdiver.com/mcp`.

| Tool | Call when |
|---|---|
| `search_cases` | Topic / doctrine / fact-pattern search (jurisdiction required) |
| `retrieve_case` | Resolve citation or name → metadata + `caseId` |
| `get_case` | Metadata for a known `caseId` |
| `get_opinion_text` | Full body; paginate with `offset` / `nextOffset` (maxChars up to 250000) |
| `get_good_law` | Good-law status for one case |
| `goodlaw_check` | Citing cases + treatment (`limit` 10/50/100/unlimited; `order` recent/negative) |
| `check_citation` | Batch verify case/statute/specialty cites (max 50) |
| `retrieve_statute` | Section text by Bluebook cite or `authorityKey` |
| `get_statute_citing_cases` | Cases citing a statute (`authorityKey`) |
| `browse_statute` | Neighbours / breadcrumbs |
| `list_jurisdictions` | Published jurisdiction codes |
| `view_case` | Interactive case viewer (MCP App) |
| `view_authority` | Interactive statute/rule viewer |
| `search_agency_decisions` | Immigration agency decisions/guidance lane |

## Boolean / connectors (`searchType: boolean`)

`AND`, `&`, `OR`, `NOT`, `BUT NOT`, `%`, `"phrase"`, `!`, `*`, `/s` (~25 words), `/p` (~80 words), `w/N`. `NOT`, `BUT NOT`, and `%` are one exclusion family. `keyword` is an alias for `boolean`.

## Jurisdiction object

```json
{ "type": "one_state", "state": "FL" }
{ "type": "federal_circuit", "circuit": "11" }
{ "type": "us_supreme_court" }
{ "type": "all_federal" }
{ "type": "all_states_and_federal" }
```

`type` enums: `all_states`, `all_states_and_federal`, `all_federal`, `one_state`, `one_state_plus_federal`, `federal_circuit`, `federal_district`, `us_supreme_court`.
