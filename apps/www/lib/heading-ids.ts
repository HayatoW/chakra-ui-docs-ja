// Headings carry a trailing `{/* #id */}` comment that pins the anchor derived
// from the English text, so anchors stay the same after translation.
export const HEADING_ID_PATTERN = /\s*\{\/\*\s*#([^\s*]+)\s*\*\/\}\s*$/

export function splitHeadingId(text: string): { text: string; id?: string } {
  const match = text.match(HEADING_ID_PATTERN)
  if (!match) return { text }
  return { text: text.slice(0, match.index), id: match[1] }
}

export function stripHeadingIds(markdown: string): string {
  return markdown.replace(
    /^(#{1,6} .*?)[ \t]*\{\/\*\s*#[^\s*]+\s*\*\/\}[ \t]*$/gm,
    "$1",
  )
}

export function stripRenderedHeadingIds(html: string): string {
  return html.replace(/\s*\{\/\*\s*#[^\s*]+\s*\*\/\}(?=<\/h[1-6]>)/g, "")
}

interface TocEntry {
  title: string
  url: string
  items: TocEntry[]
}

export function applyTocHeadingIds(entries: TocEntry[]): TocEntry[] {
  return entries.map((entry) => {
    const { text, id } = splitHeadingId(entry.title)
    return {
      title: text,
      url: id ? `#${id}` : entry.url,
      items: applyTocHeadingIds(entry.items ?? []),
    }
  })
}
