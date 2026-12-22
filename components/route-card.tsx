import Link from "next/link"
import { css } from "@/styled-system/css"
import { getSpot } from "@/lib/content"
import type { Route } from "@/lib/schema"
import { formatDistance } from "@/lib/site"

export const DIFFICULTY_LABEL = {
  easy: "やさしい",
  normal: "ふつう",
  hard: "健脚向け",
} as const

export const formatDuration = (minutes: number) => {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `約${h ? `${h}時間` : ""}${m ? `${m}分` : ""}`
}

export const RouteCard = ({ route }: { route: Route }) => (
  <article
    className={css({
      position: "relative",
      h: "100%",
      bg: "land",
      p: "24px",
      "&:hover h3": { color: "now", textDecoration: "underline" },
    })}
  >
    <p className={css({ fontSize: "14px", color: "sub" })}>
      {route.regionLabel}／{formatDuration(route.durationMinutes)}／徒歩
      {formatDistance(route.distanceMeters)}
    </p>
    <h3 className={css({ mt: "6px", fontSize: "23px" })}>
      <Link
        href={`/routes/${route.slug}/`}
        className={css({
          _after: { content: '""', position: "absolute", inset: "0" },
        })}
      >
        {route.name}
      </Link>
    </h3>
    <p className={css({ mt: "8px", fontSize: "15px" })}>{route.description}</p>
    <ol
      className={css({
        mt: "14px",
        fontSize: "15px",
        fontWeight: 700,
        color: "then",
      })}
    >
      {route.spotIds.map((id, i) => (
        <li key={id}>
          {i + 1}. {getSpot(id).formerName}
        </li>
      ))}
    </ol>
  </article>
)
