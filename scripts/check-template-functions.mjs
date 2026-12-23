#!/usr/bin/env node
/*
 * Diffs the template function list published at /template-functions.json against the
 * functions the bot actually registers.
 *
 * This formalizes the check that has been done by hand at every release sync: a function
 * added to the bot but missing from functions.md is undocumented, and a function in the
 * docs that the bot no longer registers will send people down a dead end.
 *
 * Run it manually during a release sync. It is deliberately NOT wired into CI, which has
 * no checkout of the bot.
 *
 *   node scripts/check-template-functions.mjs [path-to-yagpdb-checkout]
 *
 * Defaults to ../yagpdb. Requires `npm run build` to have been run first, since it reads
 * the generated public/template-functions.json rather than re-implementing the extraction.
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, resolve, relative } from 'node:path'

const botRoot = resolve(process.argv[2] ?? '../yagpdb')
const listPath = resolve('public/template-functions.json')

function fail(message) {
  console.error(`error: ${message}`)
  process.exit(2)
}

if (!existsSync(botRoot)) fail(`no such directory: ${botRoot}`)
if (!existsSync(join(botRoot, 'common/templates/context.go'))) {
  fail(`${botRoot} does not look like a yagpdb checkout (common/templates/context.go missing)`)
}
if (!existsSync(listPath)) {
  fail(`${listPath} not found. Run 'npm run build' first.`)
}

/** Every .go file in the bot, excluding tests and vendored code. */
function* goFiles(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === '.git' || entry === 'vendor' || entry === 'node_modules') continue
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) yield* goFiles(full)
    else if (entry.endsWith('.go') && !entry.endsWith('_test.go')) yield full
  }
}

// The bot registers template functions four ways:
//   1. as keys of the StandardFuncMap literal in common/templates/context.go
//   2. as keys of another map[string]any that is merged in with
//      maps.Copy(StandardFuncMap, ...) -- this is how math.go contributes
//   3. via c.addContextFunc("name", ...)
//   4. via ctx.ContextFuncs["name"] = ... , which is how plugins extend the set
const registered = new Map() // name -> source location
const mapLiterals = new Map() // var name -> [{name, location}]
const mergedIntoStandard = new Set(['StandardFuncMap'])

function record(name, file, line) {
  if (!registered.has(name)) {
    registered.set(name, `${relative(botRoot, file)}:${line}`)
  }
}

for (const file of goFiles(botRoot)) {
  const lines = readFileSync(file, 'utf8').split('\n')
  let currentMap = null

  lines.forEach((line, i) => {
    const lineNo = i + 1

    // Track every map[string]any literal so the merge pass below can resolve names.
    const mapStart = line.match(/^(?:var\s+)?\s*([A-Za-z0-9_]+)\s*=\s*map\[string\]any\{/)
    if (mapStart) {
      currentMap = mapStart[1]
      if (!mapLiterals.has(currentMap)) mapLiterals.set(currentMap, [])
      return
    }
    if (currentMap) {
      if (/^\}/.test(line)) {
        currentMap = null
        return
      }
      const entry = line.match(/^\s*"([A-Za-z0-9_]+)"\s*:/)
      if (entry) mapLiterals.get(currentMap).push({ name: entry[1], location: `${relative(botRoot, file)}:${lineNo}` })
      return
    }

    const merge = line.match(/maps\.Copy\(\s*StandardFuncMap\s*,\s*([A-Za-z0-9_]+)\s*\)/)
    if (merge) mergedIntoStandard.add(merge[1])

    for (const re of [
      /addContextFunc\(\s*"([A-Za-z0-9_]+)"/g,
      /ContextFuncs\[\s*"([A-Za-z0-9_]+)"\s*\]\s*=/g,
    ]) {
      for (const m of line.matchAll(re)) record(m[1], file, lineNo)
    }
  })
}

for (const mapName of mergedIntoStandard) {
  for (const { name, location } of mapLiterals.get(mapName) ?? []) {
    if (!registered.has(name)) registered.set(name, location)
  }
}

if (registered.size === 0) {
  fail('parsed no functions from the bot source; the registration pattern has probably changed')
}

const published = JSON.parse(readFileSync(listPath, 'utf8'))
const documented = new Set(published.functions.map((f) => f.name))

const undocumented = [...registered.keys()].filter((n) => !documented.has(n)).sort()
const unregistered = [...documented].filter((n) => !registered.has(n)).sort()

console.log(`bot registers : ${registered.size}`)
console.log(`docs list     : ${documented.size}`)
console.log('')

if (undocumented.length) {
  console.log(`Registered by the bot but missing from functions.md (${undocumented.length}):`)
  for (const name of undocumented) console.log(`  ${name.padEnd(32)} ${registered.get(name)}`)
  console.log('')
}

if (unregistered.length) {
  console.log(`In functions.md but not registered by the bot (${unregistered.length}):`)
  for (const name of unregistered) console.log(`  ${name}`)
  console.log('')
  console.log('  Some of these are expected: Go template builtins such as "if" or "range"')
  console.log('  are documented here but come from text/template, not from YAGPDB.')
  console.log('')
}

if (!undocumented.length && !unregistered.length) {
  console.log('No drift.')
  process.exit(0)
}

process.exit(1)
