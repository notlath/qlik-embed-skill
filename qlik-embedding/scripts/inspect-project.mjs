import {lstatSync, readFileSync} from 'node:fs'

// Report only allowlisted names and simple version ranges, never registry URLs.
const packages = ['react','vue','svelte','@angular/core','next','nuxt','vite','@sveltejs/kit',
  '@qlik/embed-react','@qlik/embed-web-components','@qlik/api','@nebula.js/stardust','enigma.js']
const markers = ['package-lock.json','pnpm-lock.yaml','yarn.lock','bun.lock','angular.json',
  'next.config.js','next.config.mjs','next.config.ts','vite.config.ts','vite.config.js',
  'nuxt.config.ts','src','app','pages','Dockerfile','nginx.conf']
try {
  const file = 'package.json'
  const stat = lstatSync(file,{throwIfNoEntry:false})
  const dependencies = {}
  if (stat) {
    if (!stat.isFile() || stat.size > 1048576) throw Error()
    const manifest = JSON.parse(readFileSync(file,'utf8'))
    for (const name of packages) {
      const version = manifest.dependencies?.[name] ?? manifest.devDependencies?.[name]
      if (version !== undefined) dependencies[name] =
        typeof version === 'string' && /^[~^]?\d{1,5}(\.\d{1,5}){0,2}$/.test(version) ? version : 'present'
    }
  }
  console.log(JSON.stringify({manifest:!!stat,dependencies,markers:markers.filter(path => {
    const info = lstatSync(path,{throwIfNoEntry:false})
    return info?.isFile() || info?.isDirectory()
  })}))
} catch {
  console.error('Cannot inspect project safely. Check manifest size, type and syntax.')
  process.exitCode = 1
}
