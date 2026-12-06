// PostToolUse hook (Edit|Write): runs Prettier, then ESLint --fix, on the edited file.
// Reads the hook payload from stdin; cross-platform (no jq needed).
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { extname, relative, resolve } from 'node:path';

const root = resolve(process.env.CLAUDE_PROJECT_DIR ?? process.cwd());

let payload;
try {
  payload = JSON.parse(await new Response(process.stdin).text());
} catch {
  process.exit(0);
}

const filePath = payload?.tool_input?.file_path;
if (typeof filePath !== 'string') process.exit(0);

const file = resolve(filePath);
const rel = relative(root, file);
const ignored = /(^|[\\/])(node_modules|dist|\.angular|coverage)([\\/]|$)/;
if (rel.startsWith('..') || ignored.test(rel) || !existsSync(file)) process.exit(0);

// Run the local binaries directly with Node: no shell, no npx lookup.
const run = (bin, args) =>
  spawnSync(process.execPath, [resolve(root, 'node_modules', bin), ...args], {
    cwd: root,
    encoding: 'utf8',
  });

run('prettier/bin/prettier.cjs', ['--write', '--ignore-unknown', file]);

if (['.ts', '.html'].includes(extname(file))) {
  const lint = run('eslint/bin/eslint.js', ['--fix', file]);
  if (lint.status !== 0) {
    // Exit code 2 sends stderr back to Claude so it can fix what --fix could not.
    process.stderr.write(`ESLint errors in ${rel}:\n${lint.stdout}${lint.stderr}`);
    process.exit(2);
  }
}
