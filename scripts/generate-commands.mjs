/**
 * Turns `data/commands.json` (the bot's command reference) into the MDX pages in `content/docs/commands/`.
 * The pages are generated so they're plain MDX: indexed by search and served to LLMs like every other page.
 *
 *   yarn generate:commands
 *
 * Every command must be listed in a page below; the script fails on any it doesn't know, so none go missing.
 */
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = path.join(root, 'content/docs/commands');
const data = JSON.parse(await readFile(path.join(root, 'data/commands.json'), 'utf8'));

const PAGES = [
  {
    slug: 'member-actions',
    title: 'Member Actions',
    description: 'Warn, mute, kick, ban, quarantine, and act on many members at once.',
    icon: 'Gavel',
    commands: ['warn', 'unwarn', 'warnings', 'mute', 'unmute', 'kick', 'ban', 'softban', 'unban', 'quarantine', 'unquarantine', 'temprole', 'channelmute', 'massban', 'masskick'],
  },
  {
    slug: 'cases-and-lookups',
    title: 'Cases & Lookups',
    description: 'Cases, notes, member info, invites, the watchlist and mod stats.',
    icon: 'ClipboardList',
    commands: ['case', 'cases', 'note', 'user', 'invites', 'watch', 'modstats'],
  },
  {
    slug: 'channels-and-messages',
    title: 'Channels & Messages',
    description: 'Lock channels and delete messages, in one channel or everywhere.',
    icon: 'Hash',
    commands: ['lock', 'unlock', 'lockall', 'unlockall', 'purge', 'purgeall'],
  },
  {
    slug: 'protection-and-setup',
    title: 'Protection & Setup',
    description: 'Raid mode, verification, AutoMod tests, the security scan and the settings panel.',
    icon: 'ShieldCheck',
    commands: ['raid', 'verify', 'automod', 'security', 'settings', 'help'],
  },
  {
    slug: 'context-menus',
    title: 'Context Menus',
    description: 'Report Message and Report User, from the right-click menu.',
    icon: 'MousePointerClick',
    commands: ['Report Message', 'Report User'],
  },
];

const TYPE_LABELS = {
  string: 'Text',
  integer: 'Number',
  number: 'Number',
  boolean: 'True/False',
  user: 'User',
  member: 'Member',
  channel: 'Channel',
  role: 'Role',
  mentionable: 'User or role',
  attachment: 'File',
};

const commands = new Map(data.categories.flatMap((category) => category.commands).map((command) => [command.name, command]));
const listed = new Set(PAGES.flatMap((page) => page.commands));
const missing = [...commands.keys()].filter((name) => !listed.has(name));
const unknown = [...listed].filter((name) => !commands.has(name));
if (missing.length || unknown.length) {
  throw new Error(`Update PAGES in scripts/generate-commands.mjs. Not on a page: ${missing.join(', ') || 'none'}. Not in commands.json: ${unknown.join(', ') || 'none'}`);
}

/** Escapes text for MDX, leaving `inline code` as it is */
function text(value) {
  return String(value ?? '')
    .split(/(`[^`]*`)/)
    .map((part, index) => (index % 2
      ? part
      : part.replace(/\\/g, '\\\\').replace(/[{}]/g, (c) => `\\${c}`).replace(/</g, '&lt;').replace(/>/g, '&gt;')))
    .join('');
}

/** Ends a sentence that doesn't end with punctuation yet */
const sentence = (value) => (value && !/[.!?)]$/.test(value.trim()) ? `${value.trim()}.` : value);

/** Same as `text`, for a table cell */
const cell = (value) => text(value).replace(/\|/g, '\\|').replace(/\n+/g, ' ');

const slashName = (command, sub) => (command.type === 'slash' ? `/${command.name}${sub ? ` ${sub.name}` : ''}` : command.name);

function optionDetails(option) {
  const details = [];
  if (option.choices?.length) details.push(`One of: ${option.choices.map((choice) => `**${choice.name}**`).join(', ')}.`);
  if (option.minValue != null && option.maxValue != null) details.push(`From ${option.minValue} to ${option.maxValue}.`);
  else if (option.minValue != null) details.push(`At least ${option.minValue}.`);
  else if (option.maxValue != null) details.push(`At most ${option.maxValue}.`);
  if (option.default != null && option.default !== '') details.push(`Default: ${option.default}.`);
  return details;
}

function optionsTable(options) {
  if (!options?.length) return '';
  const rows = options.map((option) => {
    const type = option.choices?.length ? 'Choice' : (TYPE_LABELS[option.type] ?? option.type);
    const about = [sentence(option.description), ...optionDetails(option)].filter(Boolean).map(cell).join(' ');
    return `| \`${option.name}\` | ${type} | ${option.required ? 'Yes' : ''} | ${about} |`;
  });
  return ['| Option | Type | Required | |', '| --- | --- | --- | --- |', ...rows].join('\n');
}

function access(command) {
  const parts = [];
  if (command.memberPermissionsLabel) parts.push(`**${text(command.memberPermissionsLabel)}**`);
  if (command.staffAction) parts.push(`staff allowed to **${text(command.staffAction.label)}**`);
  if (!parts.length) return 'Anyone';
  return parts.join(', or ');
}

function renderCommand(command) {
  const lines = [`## ${slashName(command)}`, ''];
  if (command.description) lines.push(text(sentence(command.description)), '');
  const meta = [`**Who can use it:** ${access(command)}`];
  if (command.cooldownSeconds) meta.push(`**Cooldown:** ${command.cooldownSeconds}s`);
  lines.push(meta.join(' · '), '');
  if (command.behavior) lines.push(text(command.behavior), '');
  const table = optionsTable(command.options);
  if (table) lines.push(table, '');

  for (const sub of command.subcommands ?? []) {
    lines.push(`### ${slashName(command, sub)}`, '');
    if (sub.description) lines.push(text(sentence(sub.description)), '');
    if (sub.behavior) lines.push(text(sub.behavior), '');
    const subTable = optionsTable(sub.options);
    if (subTable) lines.push(subTable, '');
  }

  if (command.notes?.length) {
    lines.push('<Callout title="Good to know">', '', ...command.notes.map((note) => `- ${text(note)}`), '', '</Callout>', '');
  }
  return lines.join('\n');
}

function frontmatter(fields) {
  return ['---', ...Object.entries(fields).map(([key, value]) => `${key}: ${JSON.stringify(value)}`), '---', ''].join('\n');
}

const HEADER = '{/* Generated by scripts/generate-commands.mjs from data/commands.json. Edit those, not this file. */}';

await mkdir(outDir, { recursive: true });
for (const file of await readdir(outDir)) {
  if (file.endsWith('.mdx') || file === 'meta.json') await rm(path.join(outDir, file));
}

for (const page of PAGES) {
  const body = page.commands.map((name) => renderCommand(commands.get(name))).join('\n');
  await writeFile(path.join(outDir, `${page.slug}.mdx`), `${frontmatter({ title: page.title, description: page.description, icon: page.icon })}\n${HEADER}\n\n${body}`);
}

const conventions = data.meta?.conventions ?? {};
const overview = PAGES.map((page) => {
  const rows = page.commands.map((name) => {
    const command = commands.get(name);
    const anchor = slashName(command).toLowerCase().replace(/^\//, '').replace(/\s+/g, '-');
    return `| [${slashName(command)}](/guide/commands/${page.slug}#${anchor}) | ${cell(command.description ?? (command.type === 'context-message' ? 'Right-click a message → Apps' : 'Right-click a member → Apps'))} |`;
  });
  return [`## ${page.title}`, '', '| Command | |', '| --- | --- |', ...rows, ''].join('\n');
}).join('\n');

const index = `${frontmatter({ title: 'Commands', description: 'Every slash command and context menu Guard has.', icon: 'SquareTerminal' })}
${HEADER}

Guard has ${commands.size} commands. Most of what Guard does is configured in [\`/settings\`](/guide/getting-started/settings-panel), so
commands are mostly for moderating.

## Who can use them

Each command has a Discord permission, which decides who sees it by default (server admins can change that in
**Server Settings → Integrations**). Most moderation commands also work for [staff roles](/guide/moderation/staff)
allowed to do that action, even without the Discord permission.

## Common options

- **reason**: ${text(conventions.reason ?? '')}
- **duration**: ${text(conventions.duration ?? '')}
- **visible**: ${text(conventions.visible ?? '')}

${overview}`;

await writeFile(path.join(outDir, 'index.mdx'), index);
await writeFile(path.join(outDir, 'meta.json'), `${JSON.stringify({ title: 'Commands', icon: 'SquareTerminal', pages: ['index', ...PAGES.map((page) => page.slug)] }, null, 2)}\n`);

console.log(`Wrote ${PAGES.length + 1} pages for ${commands.size} commands to ${path.relative(root, outDir)}/`);
