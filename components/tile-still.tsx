import { css } from "@/styled-system/css"
import type { Spot } from "@/lib/schema"
import { CURRENT_PHOTO } from "@/lib/tiles"

const ZOOM = 17
const COLS = 5
const ROWS = 3

/** 写真のない跡地で使う、現在の空中写真の静止表示（5×3タイル） */
export const TileStill = ({ spot }: { spot: Spot }) => {
  const n = 2 ** ZOOM
  const x = ((spot.longitude + 180) / 360) * n
  const rad = (spot.latitude * Math.PI) / 180
  const y = ((1 - Math.asinh(Math.tan(rad)) / Math.PI) / 2) * n
  const left = Math.floor(x) - 2
  const top = Math.floor(y) - 1
  const offset = (v: number, origin: number) => `${(v - origin) * 256}px`

  return (
    <div
      role="img"
      aria-label={`${spot.currentName}周辺の現在の空中写真`}
      className={css({
        position: "relative",
        w: "100%",
        h: "100%",
        overflow: "hidden",
        bg: "land",
      })}
    >
      <div
        className={css({
          position: "absolute",
          left: "50%",
          top: "50%",
          w: "1280px",
          h: "768px",
          display: "grid",
          gridTemplateColumns: "repeat(5, 256px)",
        })}
        style={{
          transform: `translate(-${offset(x, left)}, -${offset(y, top)})`,
        }}
      >
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <img
            key={i}
            alt=""
            width={256}
            height={256}
            loading="lazy"
            src={CURRENT_PHOTO.url
              .replace("{z}", String(ZOOM))
              .replace("{x}", String(left + (i % COLS)))
              .replace("{y}", String(top + Math.floor(i / COLS)))}
          />
        ))}
      </div>
      <span
        className={css({
          position: "absolute",
          right: "0",
          bottom: "0",
          bg: "paper",
          fontSize: "11px",
          lineHeight: 1.6,
          px: "6px",
        })}
      >
        地理院タイル
      </span>
    </div>
  )
}
