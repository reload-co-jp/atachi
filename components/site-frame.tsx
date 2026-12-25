import Link from "next/link"
import { css } from "@/styled-system/css"
import { GSI_LIST_URL } from "@/lib/tiles"
import { SITE } from "@/lib/site"
import { Logo } from "./logo"

const NAV = [
  { href: "/spots/", label: "跡地一覧" },
  { href: "/map/", label: "地図" },
  { href: "/themes/", label: "テーマ" },
  { href: "/regions/", label: "地域" },
  { href: "/routes/", label: "コース" },
  { href: "/guides/", label: "特集" },
]

const navLink = css({
  display: "inline-flex",
  alignItems: "center",
  minH: "44px",
  whiteSpace: "nowrap",
  fontSize: { base: "14px", md: "15px" },
  _hover: { color: "now", textDecoration: "underline" },
})

export const SiteHeader = () => (
  <header
    className={css({
      position: { md: "sticky" },
      top: "0",
      zIndex: 1500,
      bg: "paper",
      borderBottom: "1px solid token(colors.line)",
    })}
  >
    <div
      className={css({
        maxW: "page",
        mx: "auto",
        px: "20px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        columnGap: "32px",
      })}
    >
      <Link
        href="/"
        aria-label="atachi トップページ"
        className={css({
          display: "inline-flex",
          alignItems: "center",
          minH: { base: "52px", md: "60px" },
        })}
      >
        <Logo />
      </Link>
      <nav
        aria-label="メインメニュー"
        className={css({ w: { base: "100%", md: "auto" } })}
      >
        <ul
          className={css({
            display: "flex",
            justifyContent: { base: "space-between", md: "flex-end" },
            gap: { base: "8px", md: "28px" },
          })}
        >
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className={navLink}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </header>
)

const footLink = css({ textDecoration: "underline", py: "6px" })

export const SiteFooter = () => (
  <footer className={css({ bg: "ink", color: "paper", mt: "96px" })}>
    <div
      className={css({
        maxW: "page",
        mx: "auto",
        px: "20px",
        py: "48px",
        display: "grid",
        gap: "32px",
        md: { gridTemplateColumns: "1fr 1fr" },
      })}
    >
      <div>
        <p className={css({ fontSize: "22px", fontWeight: 700 })}>
          {SITE.tagline}
        </p>
        <p className={css({ mt: "8px", fontSize: "14px", maxW: "32em" })}>
          {SITE.description}
        </p>
      </div>
      <div className={css({ fontSize: "14px" })}>
        <p>
          <Link href="/about/" className={footLink}>
            atachiについて・編集方針
          </Link>
        </p>
        <p className={css({ mt: "12px" })}>
          <Link href="/privacy/" className={footLink}>
            プライバシーポリシー
          </Link>
        </p>
        <p className={css({ mt: "12px" })}>
          地図・空中写真：
          <a href={GSI_LIST_URL} className={footLink}>
            国土地理院 地理院タイル
          </a>
        </p>
        <p className={css({ mt: "12px" })}>
          写真のライセンスは、各写真の説明に記載しています。
        </p>
        <p className={css({ mt: "24px" })}>&copy; atachi</p>
      </div>
    </div>
  </footer>
)
