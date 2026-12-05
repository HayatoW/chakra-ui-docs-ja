import { OpenGraphImage, size } from "@/components/open-graph-image"
import { ImageResponse } from "next/og"
import { NextRequest } from "next/server"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export { size } from "@/components/open-graph-image"

export const contentType = "image/png"

const JAPANESE_PATTERN = /[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]/

async function loadJapaneseFont(text: string): Promise<ArrayBuffer | null> {
  if (!JAPANESE_PATTERN.test(text)) return null
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700&text=${encodeURIComponent(text)}`,
    ).then((res) => res.text())
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)
    if (!url) return null
    const res = await fetch(url[1])
    return res.ok ? await res.arrayBuffer() : null
  } catch {
    return null
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const category = searchParams.get("category") || "Documentation"
  const title = searchParams.get("title") || "Chakra UI"
  const description = searchParams.get("description")

  const [satoshiBold, background, japanese] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/Satoshi-Bold.otf")),
    readFile(join(process.cwd(), "public/open-graph-bg.png")),
    loadJapaneseFont(`${category}${title}${description ?? ""}`),
  ])
  const backgroundArrayBuffer = background.buffer.slice(
    background.byteOffset,
    background.byteOffset + background.byteLength,
  ) as ArrayBuffer

  return new ImageResponse(
    <OpenGraphImage
      category={category}
      title={title}
      backgroundSrc={backgroundArrayBuffer}
      description={description}
    />,
    {
      ...size,
      fonts: [
        {
          name: "Satoshi",
          data: satoshiBold,
          style: "normal",
          weight: 700,
        },
        ...(japanese
          ? [
              {
                name: "Noto Sans JP",
                data: japanese,
                style: "normal" as const,
                weight: 700 as const,
              },
            ]
          : []),
      ],
      status: 200,
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    },
  )
}
