import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
const cli=new URL('../bin/api-webhook-dead-letter-doctor.js',import.meta.url).pathname;
test('cli passes good docs',()=>{const r=spawnSync(process.execPath,[cli,'examples/good.md','--min-score','90'],{encoding:'utf8'});assert.equal(r.status,0);assert.match(r.stdout,/api-webhook-dead-letter-doctor score/)});
test('cli supports json output',()=>{const r=spawnSync(process.execPath,[cli,'examples/good.md','--json'],{encoding:'utf8'});assert.equal(r.status,0);assert.ok(JSON.parse(r.stdout).score>=95)});
test('cli expect-fail inverts failure for fixtures',()=>{const r=spawnSync(process.execPath,[cli,'examples/bad.md','--min-score','90','--expect-fail'],{encoding:'utf8'});assert.equal(r.status,0)});
test('cli rejects missing file',()=>{const r=spawnSync(process.execPath,[cli],{encoding:'utf8'});assert.equal(r.status,2);assert.match(r.stderr,/Missing file/)});
