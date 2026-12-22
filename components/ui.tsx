import Link from "next/link"
import type { ReactNode } from "react"
import { css, cx } from "@/styled-system/css"
import type { SiteImage } from "@/lib/schema"

export const container = css({ maxW: "page", mx: "auto", px: "20px" })

export const textLink = css({
  color: "now",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
  _hover: { textDecorationThickness: "2px" },
})

export const PageHead = ({
  title,
  children,
}: {
  title: ReactNode
  children?: ReactNode
}) => (
  <div className={cx(container, css({ pt: "48px", pb: "32px" }))}>
    <h1 className={css({ fontSize: { base: "32px", md: "48px" } })}>{title}</h1>
    {children && (
      <div className={css({ mt: "16px", maxW: "read", color: "sub" })}>
        {children}
      </div>
    )}
  </div>
)

export const SectionHead = ({
  title,
  href,
  linkLabel,
  children,
}: {
  title: string
  href?: string
  linkLabel?: string
  children?: ReactNode
}) => (
  <div
    className={css({
      display: "flex",
      flexWrap: "wrap",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: "4px 24px",
      mb: "24px",
    })}
  >
    <h2 className={css({ fontSize: { base: "25px", md: "32px" } })}>{title}</h2>
    {href && (
      <Link href={href} className={cx(textLink, css({ py: "8px" }))}>
        {linkLabel}
      </Link>
    )}
    {children && (
      <p className={css({ w: "100%", color: "sub", maxW: "read" })}>
        {children}
      </p>
    )}
  </div>
)

const eraTag = css({
  display: "inline-block",
  px: "7px",
  fontSize: "12px",
  fontWeight: 700,
  lineHeight: "22px",
  whiteSpace: "nowrap",
  flexShrink: 0,
  "&[data-era=present]": { bg: "nowSoft", color: "now" },
  "&[data-era=past]": { bg: "thenSoft", color: "then" },
})

/** 「いま」「かつて」のラベル。色の役割はサイト全体で共通 */
export const EraTag = ({ era }: { era: "present" | "past" }) => (
  <span className={eraTag} data-era={era}>
    {era === "present" ? "いま" : "かつて"}
  </span>
)

export const ImageCredit = ({ image }: { image: SiteImage }) => (
  <span className={css({ fontSize: "12px", color: "sub" })}>
    {image.takenAt}／{image.author}／
    {image.licenseUrl ? (
      <a
        href={image.licenseUrl}
        className={css({ textDecoration: "underline" })}
      >
        {image.license}
      </a>
    ) : (
      image.license
    )}
    ／
    <a href={image.sourceUrl} className={css({ textDecoration: "underline" })}>
      Wikimedia Commons
    </a>
    （{image.modification}）
  </span>
)

export const Figure = ({
  image,
  eager = false,
}: {
  image: SiteImage
  eager?: boolean
}) => (
  <figure>
    {/* 静的書き出しでは画像最適化が働かないため、変換済みの画像をそのまま使う */}
    <img
      src={image.path}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={css({
        w: "100%",
        h: "auto",
        maxH: "620px",
        objectFit: "cover",
        bg: "land",
      })}
    />
    <figcaption
      className={css({ mt: "8px", fontSize: "14px", lineHeight: 1.7 })}
    >
      <EraTag era={image.era} /> {image.caption}
      <br />
      <ImageCredit image={image} />
    </figcaption>
  </figure>
)
