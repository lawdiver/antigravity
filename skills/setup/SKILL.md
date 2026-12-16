---
name: setup
description: >-
  Authenticate the LawDiver caselaw MCP server bundled with this Antigravity
  plugin. Use when the plugin is new, tools return auth errors, or the user
  asks how to connect LawDiver.
---

# Set up LawDiver (Antigravity)

This plugin ships **no API keys**. Authenticate the remote MCP server with OAuth.

## Prerequisites

- LawDiver account: https://lawdiver.com
- Antigravity App, CLI, or IDE with this plugin installed

## Authenticate

### Antigravity App / IDE

1. Customizations → Installed → MCP Servers (or `/mcp` in CLI).
2. Select `lawdiver_caselaw` (`https://lawdiver.com/mcp`) if marked **Auth Needed** → **Authenticate**.
3. Complete LawDiver sign-in in the browser; paste the code if prompted.

### Antigravity CLI

```bash
agy plugin install ./plugins/antigravity-lawdiver
# then inside a session:
/mcp
```

Select `lawdiver_caselaw` → Authenticate.

## Verify

Ask: “Using LawDiver, is Chevron still good law? Open the case in the viewer.”

Expect `view_case` and/or `get_good_law`.

## Tools (14, all eager)

`search_cases`, `retrieve_case`, `get_case`, `get_opinion_text`, `get_good_law`, `goodlaw_check`, `check_citation`, `retrieve_statute`, `get_statute_citing_cases`, `browse_statute`, `list_jurisdictions`, `view_case`, `view_authority`, `search_agency_decisions`

Eager registration means Antigravity exposes them as native `mcp_lawdiver_caselaw_<tool>` calls.

## Do not

- Paste long-lived API keys into chat
- Claim tools work before OAuth succeeds
