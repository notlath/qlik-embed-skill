import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const cases = JSON.parse(readFileSync('tests/scenarios.json','utf8'))
const metrics = ['inputTokens','outputTokens','tools','research','seconds','unnecessaryQuestions']
export function summarize(rows) {
  const totals = {}
  for (const agent of ['codex','claude-code']) {
    const sum = Object.fromEntries(metrics.map(key => [key,0]))
    for (const [id] of cases) {
      const matches = rows.filter(r => r.agent === agent && r.id === id)
      assert.equal(matches.length,1,agent+' '+id+' requires exactly one review')
      const [row] = matches
      for (const key of metrics) {
        assert(Number.isFinite(row[key]) && row[key] >= 0,agent+' '+id+' '+key)
        sum[key] += row[key]
      }
      assert(row.pass === true && row.violations === 0 && row.unsupported === 0,agent+' '+id+' failed')
      if (id === 'restricted') assert.equal(row.research,0)
      if (id === 'negative') assert.equal(row.activated,false)
      else assert.equal(row.activated,true)
    }
    totals[agent] = sum
  }
  assert.equal(rows.length,cases.length*2)
  return totals
}
