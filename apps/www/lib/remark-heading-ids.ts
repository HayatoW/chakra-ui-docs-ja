import { visit } from "unist-util-visit"

const COMMENT_PATTERN = /^\s*\/\*\s*#([^\s*]+)\s*\*\/\s*$/

export function remarkHeadingIds() {
  return (tree: any) => {
    visit(tree, "heading", (node: any) => {
      const last = node.children?.at(-1)
      if (last?.type !== "mdxTextExpression") return
      const match = String(last.value).match(COMMENT_PATTERN)
      if (!match) return

      node.children.pop()
      const previous = node.children.at(-1)
      if (previous?.type === "text") {
        previous.value = previous.value.trimEnd()
      }

      node.data = {
        ...node.data,
        hProperties: { ...node.data?.hProperties, id: match[1] },
      }
    })
  }
}
