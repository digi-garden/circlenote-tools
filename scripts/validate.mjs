// tools.json の形を確かめる。CI（npm test）から呼ぶ
import { readFileSync } from 'node:fs';

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** 問題の一覧を返す（空なら合格） */
export function validate(data) {
  const errors = [];
  if (!data || !Array.isArray(data.tools) || data.tools.length === 0) {
    return ['tools は1件以上の配列にする'];
  }
  const allowed = new Set(['id', 'label', 'path', 'description']);
  const seen = new Set();
  data.tools.forEach((tool, i) => {
    const at = `tools[${i}]`;
    for (const key of Object.keys(tool)) {
      if (!allowed.has(key)) errors.push(`${at}: 知らない項目 ${key}`);
    }
    for (const key of allowed) {
      if (typeof tool[key] !== 'string' || tool[key].trim() === '') errors.push(`${at}: ${key} は空でない文字列にする`);
    }
    if (typeof tool.id === 'string') {
      if (!ID.test(tool.id)) errors.push(`${at}: id は小文字の英数字とハイフンにする（${tool.id}）`);
      if (seen.has(tool.id)) errors.push(`${at}: id が重複している（${tool.id}）`);
      seen.add(tool.id);
      if (tool.path !== `/${tool.id}/`) errors.push(`${at}: path は /${tool.id}/ にする（${tool.path}）`);
    }
  });
  return errors;
}

export function loadTools(url = new URL('../tools.json', import.meta.url)) {
  return JSON.parse(readFileSync(url, 'utf8'));
}
