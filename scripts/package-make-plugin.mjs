import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [outputDirectory, ...extra] = process.argv.slice(2);
if (!outputDirectory || extra.length) {
  console.error('Usage: node scripts/package-make-plugin.mjs <output-directory>');
  process.exit(1);
}

const source = fileURLToPath(new URL('../.agents/skills/make/', import.meta.url));
const root = resolve(outputDirectory, 'raula');
const marketplaceName = 'raula-plugins';
const identity = {
  name: 'raula',
  version: '0.1.0',
  license: 'MIT',
  description: 'Create and modify artifacts with Raula’s Laws of Making and theme presets.',
};

function writeManifest(relativeDirectory, manifest) {
  const directory = join(root, relativeDirectory);
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'plugin.json'), JSON.stringify(manifest, null, 2) + '\n', { flag: 'wx' });
}

mkdirSync(root);
cpSync(fileURLToPath(new URL('../LICENSE', import.meta.url)), join(root, 'LICENSE'));
cpSync(fileURLToPath(new URL('../README.md', import.meta.url)), join(root, 'README.md'));
cpSync(fileURLToPath(new URL('../docs/images/', import.meta.url)), join(root, 'docs', 'images'), { recursive: true });
cpSync(source, join(root, 'skills', 'make'), {
  recursive: true,
  filter: (path) => basename(path) !== '.DS_Store',
});

writeManifest('.', {
  $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
  ...identity,
});
writeManifest('.codex-plugin', { ...identity, skills: './skills/' });
writeManifest('.claude-plugin', identity);
const marketplaceDirectory = resolve(outputDirectory, '.agents', 'plugins');
mkdirSync(marketplaceDirectory, { recursive: true });
const claudeMarketplaceDirectory = resolve(outputDirectory, '.claude-plugin');
mkdirSync(claudeMarketplaceDirectory, { recursive: true });
writeFileSync(
  join(claudeMarketplaceDirectory, 'marketplace.json'),
  JSON.stringify({
    name: marketplaceName,
    owner: { name: 'toyamarinyon' },
    plugins: [{ name: identity.name, source: './raula', description: identity.description }],
  }, null, 2) + '\n',
  { flag: 'wx' },
);

const marketplace = {
  name: marketplaceName,
  interface: { displayName: 'Raula Local' },
  plugins: [{
    name: identity.name,
    source: { source: 'local', path: './raula' },
    policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' },
    category: 'Productivity',
  }],
};
writeFileSync(
  join(marketplaceDirectory, 'marketplace.json'),
  JSON.stringify(marketplace, null, 2) + '\n',
  { flag: 'wx' },
);
console.log(root);
