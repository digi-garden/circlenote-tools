import assert from 'node:assert/strict';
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
