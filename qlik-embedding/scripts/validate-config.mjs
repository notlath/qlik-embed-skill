import { lstatSync, readFileSync } from 'node:fs'

// Deliberately limited block YAML. No tags, aliases, interpolation or coercion.
const schema = {
  deployment: {platform: ['qlik-cloud','windows','desktop'], approved_regions: 'list'},
  authentication: {approved_methods: 'list', anonymous_access: 'bool'},
  security: {require_tenant_isolation: 'bool', require_negative_access_tests: 'bool', allow_external_research: 'bool'},
  architecture: {preferred_framework: 'id', allow_legacy_for_new_projects: 'bool'},
  performance: {first_chart_p95_ms: 'ms', selection_p95_ms: 'ms'}
}
const id = /^(?!(?:true|false|null|yes|no|on|off|y|n)$)[a-z][a-z0-9-]{0,62}$/
function check(ok) {
  if (!ok) throw Error()
}
let line = 0
try {
  const path = '.qlik-embedding.yaml'
  const stat = lstatSync(path, {throwIfNoEntry:false})
  if (!stat) {
    console.log('No project policy')
    process.exit(0)
  }
  check(stat.isFile() && stat.size <= 16384)
  const result = {}
  let section, list
  for (const raw of readFileSync(path,'utf8').split(/\r?\n/)) {
    line++
    const value = raw.replace(/(^| +)#.*$/, '').replace(/ +$/, '')
    if (!value) continue
    const group = /^([a-z]+):$/.exec(value)?.[1]
    if (group) {
      check(Object.hasOwn(schema,group) && !Object.hasOwn(result,group))
      section = group
      result[group] = {}
      list = null
      continue
    }
    if (value.startsWith('    - ')) {
      const item = value.slice(6)
      check(list && id.test(item) && !list.includes(item))
      list.push(item)
      continue
    }
    const [,key,input] = /^  ([a-z_0-9]+):(?: ([^ ]+))?$/.exec(value) ?? []
    check(section && key && Object.hasOwn(schema[section],key) && !Object.hasOwn(result[section],key))
    const type = schema[section][key]
    list = null
    let parsed = input
    if (type === 'list') {
      check(input === undefined)
      parsed = list = []
    } else if (type === 'bool') {
      check(input === 'true' || input === 'false')
      parsed = input === 'true'
    } else if (type === 'ms') {
      check(/^[1-9][0-9]{0,8}$/.test(input))
      parsed = Number(input)
    } else check(input && (type === 'id' ? id.test(input) : type.includes(input)))
    result[section][key] = parsed
  }
  check(section)
  for (const group of Object.values(result)) {
    check(Object.keys(group).length && Object.values(group).every(v => !Array.isArray(v) || v.length))
  }
  console.log(JSON.stringify(result))
} catch {
  console.error('Invalid or unreadable project policy. Check structure near line ' + line)
  process.exitCode = 1
}
