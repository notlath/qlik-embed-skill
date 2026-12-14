import {summarize} from './reviews.mjs'
import {readFileSync} from 'node:fs'
console.table(summarize(JSON.parse(readFileSync('tests/reviews.json','utf8'))))
