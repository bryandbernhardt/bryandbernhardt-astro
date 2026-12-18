import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LOGOS } from './logos.ts';
import { siteContent } from './siteContent.ts';

const NAMES = ['.NET', 'Angular', 'Vue', 'TypeScript', 'Node.js', 'SQL Server', 'MySQL', 'PostgreSQL', 'Docker', 'Azure', 'Git', 'C#', 'GraphQL', 'Claude'];

test('has the 14 logos in inventory order', () => {
  assert.deepEqual(LOGOS.map((logo) => logo.name), NAMES);
});

test('every language lists exactly the technologies that have a logo', () => {
  for (const content of Object.values(siteContent)) assert.deepEqual([...content.stackHighlights], NAMES);
});

test('each logo has a square viewBox, one path and hex colors', () => {
  for (const logo of LOGOS) {
    assert.match(logo.box, /^0 0 (\d+) \1$/, logo.name);
    assert.match(logo.path, /^[Mm][MmLlHhVvCcSsQqTtAaZz0-9eE+\-., ]+$/, logo.name);
    assert.match(logo.color, /^#[0-9A-F]{6}$/, logo.name);
    assert.match(logo.dark, /^#[0-9A-F]{6}$/, logo.name);
  }
});
