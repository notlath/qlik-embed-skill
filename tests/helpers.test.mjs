import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync, rmSync, writeFileSync, readFileSync, symlinkSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join, resolve} from 'node:path'
import {spawnSync} from 'node:child_process'

const policy = '.qlik-embedding.yaml'
const example = readFileSync('qlik-embedding/assets/enterprise-policy.example.yaml','utf8')
function project(t) {
  const cwd = mkdtempSync(join(tmpdir(),'qlik-test-'))
  t.after(() => rmSync(cwd,{recursive:true,force:true}))
  return {
    write: (name,data) => writeFileSync(join(cwd,name),data),
    link: name => symlinkSync('other',join(cwd,name)),
    run: (script,...args) => spawnSync(process.execPath,[resolve('qlik-embedding/scripts',script+'.mjs'),...args],{cwd,encoding:'utf8'})
  }
}

test('optional policy and example', t => {
  const p = project(t)
  assert.equal(p.run('validate-config').status,0)
  p.write(policy,example)
  const data = JSON.parse(p.run('validate-config').stdout)
  assert.equal(data.security.allow_external_research,false)
  assert.equal(data.performance.first_chart_p95_ms,3000)
  assert.equal(data.authentication.approved_methods.length,2)
})
test('reject malformed policy without echoing content', t => {
  const p = project(t)
  for (const data of ['',example+example,'deployment:\n  approved_regions:', 'security:\n  allow_external_research: yes',
    'security:\n  token: SECRET','security:\n  allow_external_research: false\n  allow_external_research: true',
    'performance:\n  first_chart_p95_ms: -1','deployment:\n  platform: *alias','x'.repeat(16385)]) {
    p.write(policy,data)
    const r = p.run('validate-config')
    assert.equal(r.status,1)
    assert.doesNotMatch(r.stdout+r.stderr,/SECRET/)
  }
})
test('inspect only known dependencies and redact URLs', t => {
  const p = project(t)
  p.write('package.json',JSON.stringify({dependencies:{react:'^19.0.0','@qlik/api':'https://SECRET',private:'SECRET'}}))
  const r = p.run('inspect-project')
  assert.deepEqual(JSON.parse(r.stdout).dependencies,{react:'^19.0.0','@qlik/api':'present'})
  p.write('package.json','SECRET')
  const bad = p.run('inspect-project')
  assert.equal(bad.status,1)
  assert.doesNotMatch(bad.stderr,/SECRET/)
})
test('reject symlinked input', t => {
  const p = project(t)
  p.link(policy)
  p.link('package.json')
  assert.equal(p.run('validate-config').status,1)
  assert.equal(p.run('inspect-project').status,1)
})
test('Windows release floor is a necessary condition only', t => {
  const p = project(t)
  for (const [release,status] of [['2024-04',1],['2024-05',0],['2025-01',0],['2024-13',2],['unknown',2]]) {
    assert.equal(p.run('check-compatibility',release).status,status)
  }
})

import {summarize} from './reviews.mjs'
test('review gate rejects missing cases, violations and restricted research', () => {
  const cases = JSON.parse(readFileSync('tests/scenarios.json','utf8'))
  const rows = ['codex','claude-code'].flatMap(agent => cases.map(([id]) => ({
    agent,id,activated:id!=='negative',pass:true,violations:0,unsupported:0,
    inputTokens:1,outputTokens:1,tools:0,research:0,seconds:1,unnecessaryQuestions:0
  })))
  assert.equal(summarize(rows).codex.inputTokens,cases.length)
  assert.throws(() => summarize(rows.slice(1)))
  assert.throws(() => summarize(rows.map(r => ({...r,violations:1}))))
  assert.throws(() => summarize(rows.map(r => ({...r,research:1}))))
})
