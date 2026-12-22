import Link from "next/link"
import { css } from "@/styled-system/css"
import { getImage, getRegion } from "@/lib/content"
import type { Spot } from "@/lib/schema"
import { TileStill } from "./tile-still"
import { EraTag } from "./ui"

export const SpotPicture = ({ spot }: { spot: Spot }) => {
  if (!spot.mainImage) return <TileStill spot={spot} />
  const image = getImage(spot.mainImage)
  return (
    <img
      src={image.path}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      className={css({ w: "100%", h: "100%", objectFit: "cover", bg: "land" })}
    />
  )
}

export const SpotCard = ({
  spot,
  reason,
}: {
  spot: Spot
  /** 関連跡地として並べるときの、つながりの説明 */
  reason?: string
}) => (
  <article
    className={css({
      position: "relative",
      display: "flex",
      flexDirection: "column",
      "&:hover h3": { color: "now", textDecoration: "underline" },
    })}
  >
    <div className={css({ aspectRatio: "3 / 2", overflow: "hidden" })}>
      <SpotPicture spot={spot} />
    </div>
    <h3 className={css({ mt: "14px", fontSize: "20px" })}>
      <Link
        href={`/spots/${spot.slug}/`}
        className={css({
          _after: { content: '""', position: "absolute", inset: "0" },
        })}
      >
        {spot.currentName}
      </Link>
    </h3>
    <p
      className={css({
        mt: "6px",
        display: "flex",
        gap: "8px",
        alignItems: "baseline",
        fontWeight: 700,
        color: "then",
      })}
    >
      <EraTag era="past" />
      {spot.formerName}
    </p>
    <p className={css({ mt: "8px", fontSize: "15px" })}>
      {reason ?? spot.hook}
    </p>
    <p className={css({ mt: "8px", fontSize: "13px", color: "sub" })}>
      {getRegion(spot.regionId).name}／{spot.formerUsages.join("・")}→
      {spot.currentUsage}
    </p>
  </article>
)
