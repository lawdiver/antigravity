#!/usr/bin/env node
/**
 * Structure checks for the LawDiver Antigravity plugin.
 * Mirrors the documented Marketplace rules; it does not replace `agy plugin validate --strict`.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(process.argv[2] ?? '.');
const errors = [];
const fail = (msg) => errors.push(msg);

function readJson(rel) {
  const p = join(root, rel);
  if (!existsSync(p)) {
    fail(`missing ${rel}`);
    return null;
  }
  try {
    return JSON.parse(readFileSync(p, 'utf8'));
  } catch (e) {
    fail(`${rel} is not valid JSON: ${e.message}`);
    return null;
  }
}

// plugin.json
const plugin = readJson('plugin.json');
if (plugin) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(plugin.name ?? '')) fail('plugin.json name must be kebab-case');
  for (const k of ['displayName', 'description', 'version', 'logo', 'author', 'suggestedPrompts']) {
    if (!plugin[k]) fail(`plugin.json missing ${k}`);
  }
  if (/^(antigravity|gemini|claude|cursor)/i.test(plugin.displayName ?? '')) fail('displayName must not start with a vendor name');
  if (/\b(plugin|mcp)$/i.test(plugin.displayName ?? '')) fail('displayName must not end with "Plugin" or "MCP"');
  if (!/^\d+\.\d+\.\d+/.test(plugin.version ?? '')) fail('version must be semver');
  if ((plugin.suggestedPrompts ?? []).length > 3) fail('suggestedPrompts max is 3');
  const len = (plugin.description ?? '').length;
  if (len < 120 || len > 160) fail(`description is ${len} chars; recommended 120-160`);
  if (plugin.logo && !existsSync(join(root, plugin.logo))) fail(`logo not found: ${plugin.logo}`);
  for (const u of [plugin.homepage, plugin.repository, plugin.author?.url]) {
    if (u && !u.startsWith('https://')) fail(`URL must be https: ${u}`);
  }
}

// mcp_config.json
const mcp = readJson('mcp_config.json');
if (mcp) {
  const servers = mcp.mcpServers ?? {};
  if (Object.keys(servers).length === 0) fail('mcp_config.json has no servers');
  for (const [name, s] of Object.entries(servers)) {
    if (!s.url && !s.serverUrl && !s.command) fail(`server ${name} needs url/serverUrl/command`);
    const u = s.url ?? s.serverUrl;
    if (u && !u.startsWith('https://')) fail(`server ${name} must use https`);
    if (u && /\/sse\/?$/.test(u)) fail(`server ${name} uses legacy SSE endpoint`);
    if (s.clientSecret || s.oauth?.clientSecret) fail(`server ${name} must not embed a clientSecret`);
    if (s.env && ('PLUGIN_ROOT' in s.env || 'PLUGIN_DATA' in s.env)) fail(`server ${name} must not duplicate PLUGIN_ROOT/PLUGIN_DATA in env`);
  }
}

// skills
const skillsDir = join(root, 'skills');
if (existsSync(skillsDir)) {
  for (const dir of readdirSync(skillsDir)) {
    const skillPath = join(skillsDir, dir, 'SKILL.md');
    if (!statSync(join(skillsDir, dir)).isDirectory()) continue;
    if (!existsSync(skillPath)) {
      fail(`skills/${dir} missing SKILL.md`);
      continue;
    }
    const text = readFileSync(skillPath, 'utf8');
    const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!m) {
      fail(`skills/${dir}/SKILL.md missing frontmatter`);
      continue;
    }
    const fm = m[1];
    const name = fm.match(/^name:\s*(.+)$/m)?.[1]?.trim();
    if (name !== dir) fail(`skills/${dir}: frontmatter name "${name}" must match folder`);
    const desc = fm.match(/^description:\s*(>-?\s*\r?\n)?([\s\S]*?)(?=\r?\n[a-z-]+:|$)/m)?.[2]?.replace(/\s+/g, ' ').trim() ?? '';
    if (!desc) fail(`skills/${dir}: missing description`);
    if (desc.length > 1024) fail(`skills/${dir}: description over 1024 chars`);
    if (Buffer.byteLength(text, 'utf8') > 24000) fail(`skills/${dir}: body over 24 KB`);
    if (text.split('\n').length > 500) fail(`skills/${dir}: over 500 lines`);
  }
}

// agents
const agentsDir = join(root, 'agents');
if (existsSync(agentsDir)) {
  for (const f of readdirSync(agentsDir).filter((x) => x.endsWith('.md'))) {
    const text = readFileSync(join(agentsDir, f), 'utf8');
    const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const name = fm.match(/^name:\s*(.+)$/m)?.[1]?.trim();
    if (!name) fail(`agents/${f}: missing name`);
    if (!/^description:/m.test(fm)) fail(`agents/${f}: missing description`);
    for (const s of fm.matchAll(/^\s+-\s+(skills\/[\w-]+)\s*$/gm)) {
      if (!existsSync(join(root, s[1], 'SKILL.md'))) fail(`agents/${f}: skill path not found: ${s[1]}`);
    }
  }
}

// rules
const rulesDir = join(root, 'rules');
if (existsSync(rulesDir)) {
  for (const f of readdirSync(rulesDir).filter((x) => x.endsWith('.md') && x !== 'AGENTS.md')) {
    const text = readFileSync(join(rulesDir, f), 'utf8');
    const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const trigger = fm.match(/^trigger:\s*(\S+)/m)?.[1];
    if (!['always_on', 'model_decision', 'glob', 'manual'].includes(trigger)) fail(`rules/${f}: invalid trigger`);
    if (trigger === 'model_decision' && !/^description:/m.test(fm)) fail(`rules/${f}: model_decision needs description`);
    if (trigger === 'glob' && /^globs:\s*\[/m.test(fm)) fail(`rules/${f}: globs must be a comma-separated string`);
  }
}

// hooks
const hooks = readJson('hooks.json');
if (hooks) {
  for (const [group, def] of Object.entries(hooks)) {
    for (const ev of ['SessionStart', 'PreInvocation', 'PostInvocation', 'Stop']) {
      for (const h of def[ev] ?? []) {
        const cmd = String(h.command ?? '');
        if (cmd.includes('${PLUGIN_ROOT}')) fail(`hooks.json ${group}.${ev}: use relative paths, not PLUGIN_ROOT`);
        const script = cmd.match(/\.\/[\w./-]+/)?.[0];
        if (script && !existsSync(join(root, script))) fail(`hooks.json ${group}.${ev}: script not found: ${script}`);
      }
    }
  }
}

// required files and secrets
for (const f of ['README.md', 'LICENSE']) if (!existsSync(join(root, f))) fail(`missing ${f}`);
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(json|md|mjs|yml|yaml)$/.test(e.name)) {
      const t = readFileSync(p, 'utf8');
      if (/(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|Bearer\s+[A-Za-z0-9._-]{30,})/.test(t)) fail(`possible secret in ${p.replace(root, '')}`);
    }
  }
}
walk(root);

if (errors.length) {
  console.error('Validation failed:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}
console.log('plugin structure OK');
