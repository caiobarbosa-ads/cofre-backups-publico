import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { DICT, has, t } from '../src/i18n.js';

const src = (f) => fs.readFile(new URL(`../src/${f}`, import.meta.url), 'utf8');

test('inglês e espanhol têm as mesmas chaves', () => {
  assert.deepEqual(Object.keys(DICT.en).sort(), Object.keys(DICT.es).sort());
});

test('todo texto do painel e toda mensagem do servidor tem tradução', async () => {
  const ui = await src('ui.js');
  const used = [...ui.matchAll(/\bt\('((?:[^'\\]|\\.)+)'/g)].map((m) => m[1].replace(/\\'/g, "'"));
  // mensagens que o servidor e o store mostram no painel
  const server = (await src('server.js')) + (await src('store.js'));
  const msgs = [...server.matchAll(/(?:loginPage|errorPage\(\d+,|new Error|HttpError\(404,)\s*\(?'([^']+)'/g)].map((m) => m[1]);
  assert.ok(used.length > 50 && msgs.length > 5);
  for (const key of [...used, ...msgs]) {
    for (const lang of ['en', 'es']) assert.ok(has(lang, key), `${lang}: ${key}`);
  }
});

test('mensagens com valor no meio também são traduzidas', () => {
  assert.equal(t('en', 'sem backup válido há mais de 26 h'), 'no valid backup for more than 26 h');
  assert.equal(t('es', 'Para excluir, digite exatamente "loja-1".'), 'Para eliminar, escribe exactamente "loja-1".');
  assert.equal(t('pt', 'há {n} h', { n: 3 }), 'há 3 h');
  assert.equal(t('en', 'texto sem tradução'), 'texto sem tradução');
});
