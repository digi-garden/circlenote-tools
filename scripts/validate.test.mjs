import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { loadTools, validate } from './validate.mjs';

const ok = { id: 'snap-redact', label: 'Snap-Redact', path: '/snap-redact/', description: '説明' };

test('tools.json が形の決まりを満たす', () => {
  assert.deepEqual(validate(loadTools()), []);
});

test('id の重複を見つける', () => {
  assert.match(validate({ tools: [ok, ok] }).join('\n'), /重複/);
});

test('path と id の食い違いを見つける', () => {
  assert.match(validate({ tools: [{ ...ok, path: '/other/' }] }).join('\n'), /path/);
});

test('空の項目と知らない項目を見つける', () => {
  const errors = validate({ tools: [{ ...ok, description: '', url: 'x' }] }).join('\n');
  assert.match(errors, /description/);
  assert.match(errors, /知らない項目 url/);
});

test('空の一覧を不合格にする', () => {
  assert.notDeepEqual(validate({ tools: [] }), []);
});

test('版が package.json、package-lock.json、CHANGELOG.md でそろっている', () => {
  const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
  const { version } = JSON.parse(read('package.json'));
  const lock = JSON.parse(read('package-lock.json'));
  assert.deepEqual([lock.version, lock.packages[''].version], [version, version]);
  assert.equal(read('CHANGELOG.md').match(/^## (\S+)/m)?.[1], version);
});
