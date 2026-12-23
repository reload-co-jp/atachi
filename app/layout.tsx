import type { Metadata, Viewport } from "next"
import { Zen_Kaku_Gothic_New, Zen_Old_Mincho } from "next/font/google"
import { css, cx } from "@/styled-system/css"
import { GoogleAdsense } from "@/components/google-adsense"
import { GoogleAnalytics } from "@/components/google-analytics"
import { SiteFooter, SiteHeader } from "@/components/site-frame"
import { SITE } from "@/lib/site"
import "./globals.css"

const ui = Zen_Kaku_Gothic_New({
  weight: ["400", "700"],
  variable: "--font-ui",
  preload: false,
})
const prose = Zen_Old_Mincho({
  weight: ["400", "700"],
  variable: "--font-prose",
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}（${SITE.reading}）｜${SITE.tagline}`,
    template: `%s｜${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    siteName: SITE.name,
    locale: "ja_JP",
    type: "website",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#fbfcfb" }

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="ja" className={cx(ui.variable, prose.variable)}>
    <body>
      <a
        href="#main"
        className={css({
          position: "absolute",
          left: "-9999px",
          zIndex: 2000,
          bg: "ink",
          color: "paper",
          p: "12px 20px",
          _focus: { left: "0", top: "0" },
        })}
      >
        本文へ移動
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <GoogleAdsense />
      <GoogleAnalytics />
    </body>
  </html>
)

export default RootLayout
