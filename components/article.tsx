import { MDXRemote } from "next-mdx-remote/rsc"
import type { ReactNode } from "react"
import { css, cx } from "@/styled-system/css"
import { getImage, type Reference } from "@/lib/content"
import { CERTAINTY_LABEL } from "@/lib/site"
import type { Certainty } from "@/lib/schema"
import { Figure } from "./ui"

export const Cite = ({
  ids,
  references,
}: {
  ids: string[]
  references: Reference[]
}) => (
  <sup className={css({ fontFamily: "ui", fontSize: "12px", ml: "2px" })}>
    {ids.map((id) => {
      const n = references.findIndex((r) => r.source.id === id) + 1
      return (
        <a
          key={id}
          href={`#source-${id}`}
          aria-label={`出典${n}`}
          className={css({
            color: "now",
            p: "4px 2px",
            _hover: { textDecoration: "underline" },
          })}
        >
          [{n}]
        </a>
      )
    })}
  </sup>
)

export const CertaintyTag = ({ level }: { level: Certainty }) => (
  <span
    className={css({
      display: "inline-block",
      fontFamily: "ui",
      fontSize: "12px",
      lineHeight: "20px",
      px: "6px",
      border: "1px solid currentColor",
      color: "sub",
    })}
  >
    {CERTAINTY_LABEL[level]}
  </span>
)

export const proseClass = css({
  fontFamily: "prose",
  fontSize: { base: "17px", md: "18px" },
  lineHeight: 2,
  maxW: "read",
  "& > p + p": { mt: "1.4em" },
  "& > h3": { fontFamily: "ui", fontSize: "21px", mt: "2em", mb: "0.6em" },
  "& strong": { fontWeight: 700 },
  "& figure": { fontFamily: "ui", my: "32px" },
})

/** 事実と、仮説・解釈を区別するための囲み */
const Note = ({
  level,
  children,
}: {
  level: Certainty
  children: ReactNode
}) => (
  <aside
    className={css({
      my: "28px",
      p: "18px 20px",
      bg: "land",
      fontFamily: "ui",
      fontSize: "15px",
      lineHeight: 1.9,
      "& p + p": { mt: "0.8em" },
    })}
  >
    <CertaintyTag level={level} />
    <div className={css({ mt: "8px" })}>{children}</div>
  </aside>
)

export const Article = ({
  source,
  references,
}: {
  source: string
  references: Reference[]
}) => (
  <div className={cx("article", proseClass)}>
    <MDXRemote
      source={source}
      components={{
        Cite: ({ ids }: { ids: string }) => (
          <Cite ids={ids.trim().split(/\s+/)} references={references} />
        ),
        Note,
        Photo: ({ id }: { id: string }) => <Figure image={getImage(id)} />,
      }}
    />
  </div>
)
