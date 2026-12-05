import { ProAdBanner } from "@/components/pro-banner"
import { docsConfig } from "@/docs.config"
import type { Metadata } from "next"
import {
  Figtree,
  Inter,
  Outfit,
  Roboto,
  Wix_Madefor_Text,
} from "next/font/google"
import localFont from "next/font/local"
import { Provider } from "./provider"
import "./scrollbar.css"
import "./shiki.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const figTree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
})

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["100", "300", "400", "500", "700", "900"],
})

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
})

const wixMadeforText = Wix_Madefor_Text({
  subsets: ["latin"],
  variable: "--font-wix-madefor",
})

const geistSans = localFont({
  src: "../public/fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
})
const geistMono = localFont({
  src: "../public/fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
})

export const metadata: Metadata = {
  metadataBase: new URL(docsConfig.url),
  title: {
    template: docsConfig.titleTemplate,
    default: docsConfig.title,
  },
  description: docsConfig.description,
  openGraph: {
    images: "/og-image.png",
  },
  robots:
    process.env.VERCEL_ENV === "production"
      ? undefined
      : { index: false, follow: false },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="ja"
      className={[
        inter.variable,
        figTree.variable,
        roboto.variable,
        outfit.variable,
        wixMadeforText.variable,
        geistSans.variable,
        geistMono.variable,
      ].join(" ")}
    >
      <body suppressHydrationWarning>
        <Provider>
          <ProAdBanner />
          {children}
        </Provider>
      </body>
    </html>
  )
}
