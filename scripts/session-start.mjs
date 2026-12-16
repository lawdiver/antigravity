#!/usr/bin/env node
/**
 * SessionStart hook: remind the agent that LawDiver caselaw MCP is available.
 */
import { readFileSync } from 'node:fs';

let input = '';
try {
  input = readFileSync(0, 'utf8');
} catch {
  // empty stdin is fine
}

try {
  if (input.trim()) JSON.parse(input);
} catch {
  // ignore malformed stdin; still inject
}

const message = [
  'LawDiver caselaw plugin active: MCP server lawdiver_caselaw (https://lawdiver.com/mcp) with 14 eager tools.',
  'Always set jurisdiction for search_cases. Paginate get_opinion_text before quoting. Never invent citations.',
  'Authenticate via /mcp if tools return auth errors (/setup skill).',
].join(' ');

process.stdout.write(
  JSON.stringify({
    injectSteps: [{ userMessage: message }],
  }),
);
