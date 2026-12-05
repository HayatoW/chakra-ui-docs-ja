// Appends `{/* #id */}` to every heading that has none, pinning the anchor
// derived from the English text. Run before translating a page.
// Usage: pnpm tsx scripts/annotate-heading-ids.ts [file.mdx ...]
import GithubSlugger from "github-slugger"
import { globSync, readFileSync, writeFileSync } from "node:fs"
import { splitHeadingId } from "../lib/heading-ids"

function plainText(heading: string): string {
  return heading
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[`*_]/g, "")
    .replace(/\\(.)/g, "$1")
    .trim()
}

function annotate(file: string): number {
  const slugger = new GithubSlugger()
  let fence: string | null = null
  let added = 0

  const lines = readFileSync(file, "utf8")
    .split("\n")
    .map((line) => {
      const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/)
      if (fenceMatch) {
        if (!fence) fence = fenceMatch[1]
        else if (fenceMatch[1].startsWith(fence)) fence = null
        return line
      }
      if (fence) return line

      const heading = line.match(/^(#{1,6}) +(.+?)\s*$/)
      if (!heading) return line

      const { text, id } = splitHeadingId(heading[2])
      const slug = slugger.slug(plainText(text))
      if (id) return line

      added++
      return `${heading[1]} ${text} {/* #${slug} */}`
    })

  if (added > 0) writeFileSync(file, lines.join("\n"))
  return added
}

const files =
  process.argv.length > 2
    ? process.argv.slice(2)
    : globSync("content/{docs,guides}/**/*.mdx")

const total = files.reduce((sum, file) => sum + annotate(file), 0)
console.log(`annotated ${total} headings in ${files.length} files`)
