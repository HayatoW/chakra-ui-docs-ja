import { docsConfig } from "@/docs.config"
import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${docsConfig.url}/sitemap.xml`,
  }
}
