import Link from "next/link"
import type { ReactNode } from "react"
import { css, cx } from "@/styled-system/css"
import type { Spot } from "@/lib/schema"
import { spotMarker } from "@/lib/markers"
import { MapView } from "./map-view"
import { SpotCard } from "./spot-card"
import { cardGridClass } from "./styles"
import { container, PageHead, textLink } from "./ui"

/** 地域・テーマの一覧ページ */
export const CollectionIndex = ({
  title,
  lead,
  basePath,
  items,
}: {
  title: string
  lead: string
  basePath: string
  items: {
    slug: string
    name: string
    description: string
    spots: Spot[]
  }[]
}) => (
  <>
    <PageHead title={title}>
      <p>{lead}</p>
    </PageHead>
    <ul className={container}>
      {items.map((item) => (
        <li
          key={item.slug}
          className={css({
            display: "grid",
            gap: "8px 40px",
            py: "28px",
            borderTop: "1px solid token(colors.line)",
            md: { gridTemplateColumns: "1fr 2fr" },
          })}
        >
          <h2 className={css({ fontSize: "24px" })}>
            <Link
              href={`${basePath}${item.slug}/`}
              className={css({
                _hover: { color: "now", textDecoration: "underline" },
              })}
            >
              {item.name}
            </Link>
          </h2>
          <div>
            <p className={css({ maxW: "read" })}>{item.description}</p>
            <ul
              className={css({
                mt: "10px",
                display: "flex",
                flexWrap: "wrap",
                gap: "4px 20px",
                fontSize: "15px",
              })}
            >
              {item.spots.map((s) => (
                <li key={s.id}>
                  <Link href={`/spots/${s.slug}/`} className={textLink}>
                    {s.currentName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  </>
)

/** 1つの地域・テーマに属する跡地のページ */
export const CollectionPage = ({
  title,
  description,
  back,
  spots,
  children,
}: {
  title: string
  description: string
  back: { href: string; label: string }
  spots: Spot[]
  children?: ReactNode
}) => (
  <>
    <PageHead title={title}>
      <p>{description}</p>
      <p className={css({ mt: "12px", fontSize: "15px" })}>
        <Link href={back.href} className={textLink}>
          {back.label}
        </Link>
      </p>
    </PageHead>
    <div className={container}>
      {children}
      <ul className={cardGridClass}>
        {spots.map((s) => (
          <li key={s.id}>
            <SpotCard spot={s} />
          </li>
        ))}
      </ul>
      <MapView
        markers={spots.map((s) => spotMarker(s))}
        label={`${title}の地図`}
        className={cx(css({ mt: "64px", h: "420px" }))}
      />
    </div>
  </>
)
