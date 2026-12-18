import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ACHIEVEMENTS, createProgress } from './progress.ts';

function memory(initial?: string) {
  const data = new Map<string, string>(initial ? [['game-progress', initial]] : []);
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

test('unlocks each achievement once and reports percent', () => {
  const progress = createProgress(memory());
  assert.equal(progress.unlock('hello'), true);
  assert.equal(progress.unlock('hello'), false);
  assert.equal(progress.percent(), 20);
  ACHIEVEMENTS.forEach((id) => progress.unlock(id));
  assert.equal(progress.percent(), 100);
});

test('inventory needs three different technologies', () => {
  const progress = createProgress(memory());
  assert.equal(progress.collect('Vue'), false);
  assert.equal(progress.collect('Vue'), false);
  assert.equal(progress.collect('Git'), false);
  assert.equal(progress.collect('SQL'), true);
  assert.equal(progress.has('inventory'), true);
});

test('keeps progress between visits and can reset', () => {
  const storage = memory();
  createProgress(storage).unlock('quest');
  const again = createProgress(storage);
  assert.equal(again.has('quest'), true);
  again.reset();
  assert.equal(createProgress(storage).percent(), 0);
});

test('ignores corrupt data, unknown ids and a storage that throws', () => {
  assert.equal(createProgress(memory('not json')).percent(), 0);
  assert.equal(createProgress(memory('{"done":["nope"],"techs":3}')).percent(), 0);
  const broken = {
    getItem: () => { throw new Error('blocked'); },
    setItem: () => { throw new Error('blocked'); },
  };
  assert.equal(createProgress(broken).unlock('sheet'), true);
});
