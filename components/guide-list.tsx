import Link from "next/link"
import type { Guide } from "@/lib/schema"
import { css, cx } from "@/styled-system/css"
import { textLink } from "./ui"

export const guideTitle = (g: Guide) => `${g.title} ${g.items.length}選`

export const GuideList = ({ guides }: { guides: Guide[] }) => (
  <ul
    className={css({
      display: "grid",
      columnGap: "56px",
      md: { gridTemplateColumns: "1fr 1fr" },
    })}
  >
    {guides.map((g) => (
      <li
        key={g.id}
        className={css({
          py: "24px",
          borderTop: "1px solid token(colors.line)",
        })}
      >
        <h3 className={css({ fontSize: { base: "20px", md: "23px" } })}>
          <Link
            href={`/guides/${g.slug}/`}
            className={css({
              _hover: { color: "now", textDecoration: "underline" },
            })}
          >
            {g.name}
          </Link>
        </h3>
        <p className={css({ mt: "8px", fontSize: "15px" })}>{g.description}</p>
      </li>
    ))}
  </ul>
)

/** 跡地やテーマのページから特集へ送る、1行のリンク */
export const GuideLinks = ({
  label,
  guides,
}: {
  label: string
  guides: Guide[]
}) =>
  guides.length > 0 && (
    <p className={css({ mb: "32px" })}>
      {label}：
      {guides.map((g) => (
        <Link
          key={g.id}
          href={`/guides/${g.slug}/`}
          className={cx(textLink, css({ display: "inline-block", mr: "16px" }))}
        >
          {g.name}
        </Link>
      ))}
    </p>
  )
