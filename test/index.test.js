import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('.', import.meta.url);

function read(name) {
  return readFileSync(new URL(name, root), 'utf8');
}

const html = read('../index.html');
const md = read('../freebies.md');
const readme = read('../README.md');
const license = read('../LICENSE');

const requiredHtml = [
  'Free Reselling Tools Directory',
  'Listing templates',
  'Fee calculators',
  'Photo editors',
  'Price trackers',
  'Printable checklist',
  'Asdale Dynamics, LLC',
  'No account',
  'No API keys',
];

const requiredMd = [
  'Listing templates',
  'Fee calculators',
  'Photo editors',
  'Price trackers',
  'checklist',
  'Asdale Dynamics, LLC',
];

const requiredReadme = [
  'Usage',
  'open index.html',
  'python3 -m http.server',
  'Asdale Dynamics, LLC',
];

const requiredLicense = ['Copyright (c) 2026 Asdale Dynamics, LLC', 'MIT License'];

function contains(content, token) {
  return content.toLowerCase().includes(token.toLowerCase());
}

test('index.html contains all required categories and credits', () => {
  for (const token of requiredHtml) {
    assert.ok(contains(html, token), `index.html missing: ${token}`);
  }
});

test('freebies.md contains all required categories and credits', () => {
  for (const token of requiredMd) {
    assert.ok(contains(md, token), `freebies.md missing: ${token}`);
  }
});

test('README.md has a Usage section with copy-paste commands', () => {
  assert.ok(contains(readme, '## Usage'), 'README missing Usage section');
  for (const token of requiredReadme) {
    assert.ok(contains(readme, token), `README missing: ${token}`);
  }
});

test('LICENSE has exact copyright line', () => {
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
  assert.ok(license.includes('MIT License'), 'LICENSE missing MIT License');
});

test('HTML has printable checklist section', () => {
  assert.ok(html.includes('checklist'), 'index.html missing checklist');
  assert.ok(html.includes('@media print'), 'index.html missing print styles');
});

test('no stubs, TODOs, or placeholder content in source files', () => {
  for (const [name, content] of [
    ['index.html', html],
    ['freebies.md', md],
    ['README.md', readme],
    ['LICENSE', license],
  ]) {
    assert.ok(!content.includes('TODO'), `${name} contains TODO`);
    assert.ok(!content.includes('Lorem ipsum'), `${name} contains placeholder`);
    assert.ok(!content.includes('FIXME'), `${name} contains FIXME`);
    assert.ok(!content.includes('{{'), `${name} contains template placeholder`);
  }
});
