'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const REPO_ROOT = __dirname;

test('core.js has no dynamic code execution, shell calls, or unbounded fetch', () => {
  const src = fs.readFileSync(path.join(REPO_ROOT, 'core.js'), 'utf8');
  assert.doesNotMatch(src, /\beval\s*\(|\bnew\s+Function\s*\(/);
  assert.doesNotMatch(src, /\bshell\s*:\s*true\b|\bexecSync\s*\(|\bfetch\s*\(/);
  assert.match(src, /text\.length>100000/);
  assert.match(src, /hits\.length>=20000/);
  assert.match(src, /new Map\(\)/);
});

test('index.html has no innerHTML, outerHTML, document.write, eval, or fetch', () => {
  const html = fs.readFileSync(path.join(REPO_ROOT, 'index.html'), 'utf8');
  assert.doesNotMatch(html, /\binnerHTML\b|\bouterHTML\b|document\.write\s*\(/);
  assert.doesNotMatch(html, /\beval\s*\(|\bnew\s+Function\s*\(|\bfetch\s*\(/);
});
