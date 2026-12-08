import { appendFileSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const [projectRoot, ...extra] = process.argv.slice(2);
if (!projectRoot || extra.length) {
  console.error('Usage: node add-ui-sdk-guidance.mjs <project-root>');
  process.exit(1);
}

const begin = '<!-- BEGIN:ui-sdk-agent-rules -->';
const end = '<!-- END:ui-sdk-agent-rules -->';

// Source: https://ui-sdk.dev/docs/agents/build-with-an-agent#give-it-the-docs
const guidance = `This project uses React and ui-sdk. Read
node_modules/@ui-sdk/react/docs/llms.txt to see what's available.

For a custom component, read the relevant sections of docs/core.md
and docs/rendering.md in the same package.`;

const file = resolve(projectRoot, 'AGENTS.md');
let existing;
try {
  existing = readFileSync(file, 'utf8');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  existing = '';
}

const lines = existing.split(/\r?\n/);
const beginIndex = lines.indexOf(begin);
const endIndex = lines.indexOf(end);
if (beginIndex !== -1 || endIndex !== -1) {
  if (beginIndex < 0 || endIndex <= beginIndex
      || lines.lastIndexOf(begin) !== beginIndex || lines.lastIndexOf(end) !== endIndex) {
    console.error(`Invalid UI SDK guidance markers in ${file}.`);
    process.exit(1);
  }
  process.exit(0);
}

const newline = existing.includes('\r\n') ? '\r\n' : '\n';
const separator = !existing || /\r?\n\r?\n$/.test(existing)
  ? ''
  : existing.endsWith('\n') ? newline : newline.repeat(2);
const block = [begin, '', guidance.replaceAll('\n', newline), '', end, ''].join(newline);
appendFileSync(file, separator + block, 'utf8');
