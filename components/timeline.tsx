import { css } from "@/styled-system/css"
import { getImage, type Reference } from "@/lib/content"
import type { History } from "@/lib/schema"
import { CertaintyTag, Cite } from "./article"
import { Figure } from "./ui"

const THIS_YEAR = new Date().getFullYear()

/** 各時代の長さを幅で表す帯。クリックで該当の時代へ移動する */
const Band = ({ histories }: { histories: History[] }) => {
  const dated = histories.filter((h) => h.startYear !== null)
  if (dated.length < 2) return null
  return (
    <div className={css({ mb: "40px" })}>
      <div className={css({ display: "flex", gap: "3px", h: "64px" })}>
        {dated.map((h, i) => {
          const end =
            dated[i + 1]?.startYear ?? Math.max(THIS_YEAR, h.startYear!)
          const last = i === dated.length - 1
          return (
            <a
              key={h.id}
              href={`#history-${h.id}`}
              data-now={last}
              aria-label={`${h.period} ${h.name}`}
              className={css({
                minW: "28px",
                flexBasis: "0",
                overflow: "hidden",
                bg: "thenSoft",
                color: "then",
                fontSize: "13px",
                fontWeight: 700,
                lineHeight: 1.4,
                p: "8px 6px",
                _hover: { bg: "then", color: "paper" },
                "&[data-now=true]": {
                  bg: "nowSoft",
                  color: "now",
                  _hover: { bg: "now", color: "paper" },
                },
              })}
              style={{ flexGrow: Math.max(end - h.startYear!, 1) }}
            >
              <span
                className={css({
                  display: { base: "none", md: "block" },
                  whiteSpace: "nowrap",
                })}
              >
                {h.usage}
              </span>
            </a>
          )
        })}
      </div>
      <div
        className={css({
          display: "flex",
          justifyContent: "space-between",
          fontSize: "13px",
          color: "sub",
          mt: "4px",
        })}
      >
        <span>{dated[0].startYear}年</span>
        <span>帯の幅は、その用途が続いた長さ</span>
        <span>現在</span>
      </div>
    </div>
  )
}

export const Timeline = ({
  histories,
  references,
  shownImageIds,
}: {
  histories: History[]
  references: Reference[]
  /** 本文ですでに見せた写真。年表では繰り返さない */
  shownImageIds: string[]
}) => (
  <div>
    <Band histories={histories} />
    <ol>
      {histories.map((h, i) => (
        <li
          key={h.id}
          id={`history-${h.id}`}
          className={css({
            borderTop: "2px solid token(colors.ink)",
            pt: "16px",
            pb: "40px",
            display: "grid",
            gap: "8px 32px",
            md: { gridTemplateColumns: "190px 1fr" },
          })}
        >
          <div>
            <p
              data-now={i === histories.length - 1}
              className={css({
                fontSize: "17px",
                fontWeight: 700,
                color: "then",
                "&[data-now=true]": { color: "now" },
              })}
            >
              {h.period}
            </p>
            <p className={css({ fontSize: "14px", color: "sub" })}>{h.usage}</p>
          </div>
          <div className={css({ maxW: "read" })}>
            <h3 className={css({ fontSize: "22px" })}>{h.name}</h3>
            <p className={css({ mt: "10px" })}>
              {h.description}
              <Cite ids={h.sourceIds} references={references} />
            </p>
            <p className={css({ mt: "12px" })}>{h.background}</p>
            {h.turningPoint && (
              <p
                className={css({
                  mt: "14px",
                  p: "12px 16px",
                  bg: "thenSoft",
                  fontSize: "15px",
                })}
              >
                <strong>変化のきっかけ：</strong>
                {h.turningPoint}
              </p>
            )}
            <p className={css({ mt: "12px" })}>
              <CertaintyTag level={h.certainty} />
            </p>
            {h.imageIds
              .filter((id) => !shownImageIds.includes(id))
              .map((id) => (
                <div key={id} className={css({ mt: "20px" })}>
                  <Figure image={getImage(id)} />
                </div>
              ))}
          </div>
        </li>
      ))}
    </ol>
  </div>
)
