# LawDiver for Antigravity

Official [Google Antigravity](https://antigravity.google) plugin for [LawDiver](https://lawdiver.com): search and verify U.S. federal and state caselaw, statutes, and citations from the Antigravity App, CLI, and IDE.

## What's included

| Component | Path | Purpose |
|---|---|---|
| MCP server | `mcp_config.json` | `caselaw` → `https://lawdiver.com/mcp` (Streamable HTTP, OAuth). Runtime name `lawdiver_caselaw`. |
| Skills | `skills/` | `setup`, `caselaw-research`, `check-citation-good-law`, `retrieve-opinion`, `retrieve-statute`, `view-case-or-authority` |
| Agents | `agents/` | `legal-research-lead`, `caselaw-researcher` |
| Rules | `rules/` | Always-on `AGENTS.md` plus a jurisdiction rule |
| Hooks | `hooks.json` | `SessionStart` reminder (`scripts/session-start.mjs`) |

### MCP tools (14)

`search_cases`, `retrieve_case`, `get_case`, `get_opinion_text`, `get_good_law`, `goodlaw_check`, `check_citation`, `retrieve_statute`, `get_statute_citing_cases`, `browse_statute`, `list_jurisdictions`, `view_case`, `view_authority`, `search_agency_decisions`

Full catalog: https://lawdiver.com/mcp/toolspec.json

All tools are read-only. `view_case` and `view_authority` open LawDiver's interactive viewer (MCP App) in the Antigravity App.

## Install

From a clone of this repository:

```bash
git clone https://github.com/lawdiver/antigravity.git
agy plugin validate --strict ./antigravity
agy plugin install ./antigravity
agy plugin list
```

Once published in the Antigravity Marketplace:

```bash
agy plugin install lawdiver@antigravity-plugins-partners
```

## Authenticate

The plugin ships no API keys. LawDiver uses OAuth with Dynamic Client Registration.

1. Start a session: `agy`
2. Type `/mcp`, select `lawdiver_caselaw`, choose **Authenticate**.
3. Sign in at LawDiver in the browser and paste the code if prompted.
4. Start a **new** session so the model receives the tools.

In the Antigravity App: Customizations → Installed → MCP Servers → `lawdiver_caselaw` → Authenticate.

You need a LawDiver account: https://lawdiver.com

OAuth redirect URIs used by Antigravity (accepted by LawDiver):

- `https://antigravity.google/oauth-callback` (App, CLI, IDE)
- `https://antigravity.google.com/oauth/callback` (Remote Agents)

## Try it

> Using LawDiver, is Chevron still good law? Open the case in the viewer.

Or start on the research agent: `agy --agent legal-research-lead`

## Antigravity limits this plugin respects

| Limit | Value |
|---|---|
| Customization budget (skills, subagents, MCP tools) | 20,000 tokens shared |
| Skill body preload | 24 KB |
| Per-read ceiling | 800 lines / 45 KiB |
| `suggestedPrompts` | max 3 |
| MCP tool timeout | default 180 s; set to 600 s here |

All 14 tools are registered **eager**. If you hit the budget, remove `"eager": true` for low-use tools in `mcp_config.json`; they stay reachable through lazy `call_mcp_tool`.

## Development

```bash
node .github/scripts/validate.mjs     # structure checks (also run in CI)
agy plugin validate --strict .        # full validation (requires the agy CLI)
```

Bump `version` in `plugin.json` for every release so clients detect updates.

## Privacy and support

- Privacy: https://lawdiver.com/privacy
- Terms: https://lawdiver.com/terms
- Support: support@lawdiver.com
- Docs: https://lawdiver.com/connectors

The plugin stores no credentials. Antigravity keeps OAuth tokens in its own local MCP token store.

## License

MIT. See [LICENSE](./LICENSE).
