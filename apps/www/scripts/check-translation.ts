// Checks that translated pages keep the structure of the original: heading
// IDs, fenced code blocks, and example/prop-table tags must match the base ref.
// Usage: pnpm tsx scripts/check-translation.ts <base-ref> [file.mdx ...]
import { execFileSync } from "node:child_process"
import { globSync, readFileSync } from "node:fs"

interface Structure {
  headingIds: string[]
  codeBlocks: string[]
  tags: string[]
  directives: string[]
}

function parse(source: string): Structure {
  const result: Structure = {
    headingIds: [],
    codeBlocks: [],
    tags: [],
    directives: [],
  }
  let fence: string | null = null
  let block: string[] = []

  for (const line of source.split("\n")) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/)
    if (fenceMatch) {
      block.push(line.trim())
      if (!fence) fence = fenceMatch[1]
      else if (fenceMatch[1].startsWith(fence)) {
        fence = null
        result.codeBlocks.push(block.join("\n"))
        block = []
      }
      continue
    }
    if (fence) {
      block.push(line.trim())
      continue
    }

    const heading = line.match(/^(#{1,6}) .*\{\/\*\s*#([^\s*]+)\s*\*\/\}\s*$/)
    if (heading) result.headingIds.push(`${heading[1]} ${heading[2]}`)
    else if (/^#{1,6} /.test(line)) result.headingIds.push(`missing: ${line}`)

    const tag = line.match(/<(ExampleTabs|ExampleCode|PropTable)\b[^>]*>/)
    if (tag) result.tags.push(tag[0])

    const directive = line.match(/^\s*(:{2,}[a-z-]*)/)
    if (directive) result.directives.push(directive[1])
  }
  return result
}

function firstDifference(a: string[], b: string[]): string | null {
  const length = Math.max(a.length, b.length)
  for (let i = 0; i < length; i++) {
    if (a[i] !== b[i]) {
      return `#${i + 1}: expected ${JSON.stringify(a[i])}, got ${JSON.stringify(b[i])}`
    }
  }
  return null
}

const [base, ...args] = process.argv.slice(2)
if (!base) {
  console.error("usage: check-translation.ts <base-ref> [file.mdx ...]")
  process.exit(2)
}

const files =
  args.length > 0 ? args : globSync("content/{docs,guides}/**/*.mdx")
let failures = 0

for (const file of files) {
  const original = parse(
    execFileSync("git", ["show", `${base}:./${file}`], {
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    }),
  )
  const translated = parse(readFileSync(file, "utf8"))

  for (const key of Object.keys(original) as (keyof Structure)[]) {
    const difference = firstDifference(original[key], translated[key])
    if (!difference) continue
    failures++
    console.error(`${file}: ${key} ${difference}`)
  }
}

console.log(`checked ${files.length} files, ${failures} problems`)
process.exit(failures > 0 ? 1 : 0)
