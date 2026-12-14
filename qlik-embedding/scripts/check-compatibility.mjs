import {readFileSync} from 'node:fs'
const data = readFileSync(new URL('../references/decisions.yaml',import.meta.url),'utf8')
const minimum = /^windows_minimum:\n  feature: qlik-embed\n  release: (\d{4}-\d{2})$/m.exec(data)?.[1]
const release = process.argv[2]
if (!minimum || !/^\d{4}-(0[1-9]|1[0-2])$/.test(release)) {
  console.error('Expected Windows release YYYY-MM and a known qlik-embed minimum')
  process.exitCode = 2
} else if (release < minimum) {
  console.log('Below qlik-embed minimum ' + minimum)
  process.exitCode = 1
} else console.log('Meets release floor only. Verify patch, UI, proxy and authentication.')
