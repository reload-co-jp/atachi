"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Suspense, type ReactNode } from "react"
import { css } from "@/styled-system/css"
import { filterSpots, type SpotFilter, type SpotIndex } from "@/lib/filter"
import { cardGridClass } from "./styles"

type Option = { value: string; label: string }
export type FilterOptions = Record<
  "region" | "former" | "current" | "decade",
  Option[]
>

const FIELDS: { key: keyof FilterOptions; label: string }[] = [
  { key: "region", label: "地域" },
  { key: "former", label: "過去の用途" },
  { key: "current", label: "現在の用途" },
  { key: "decade", label: "姿が変わった年代" },
]

const control = css({
  w: "100%",
  minH: "46px",
  px: "12px",
  bg: "paper",
  border: "1px solid token(colors.sub)",
  fontSize: "16px",
  borderRadius: "0",
})
const labelClass = css({
  display: "block",
  fontSize: "13px",
  fontWeight: 700,
  mb: "4px",
})

type Props = {
  index: SpotIndex[]
  options: FilterOptions
  /** サーバー側で描画したカード。キーは跡地のid */
  cards: Record<string, ReactNode>
}

const View = ({
  index,
  options,
  cards,
  filter,
  onChange,
}: Props & {
  filter: SpotFilter
  onChange: (next: SpotFilter) => void
}) => {
  const found = filterSpots(index, filter)
  const active = Object.values(filter).some(Boolean)
  return (
    <>
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className={css({
          display: "grid",
          gap: "16px",
          gridTemplateColumns: "1fr 1fr",
          bg: "land",
          p: "20px",
          lg: { gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr" },
        })}
      >
        <div className={css({ gridColumn: { base: "1 / -1", lg: "auto" } })}>
          <label htmlFor="q" className={labelClass}>
            施設名・地名
          </label>
          <input
            id="q"
            type="search"
            value={filter.q ?? ""}
            placeholder="例：東芝、恵比寿、市場"
            onChange={(e) => onChange({ ...filter, q: e.target.value })}
            className={control}
          />
        </div>
        {FIELDS.map(({ key, label }) => (
          <div key={key}>
            <label htmlFor={key} className={labelClass}>
              {label}
            </label>
            <select
              id={key}
              value={filter[key] ?? ""}
              onChange={(e) => onChange({ ...filter, [key]: e.target.value })}
              className={control}
            >
              <option value="">すべて</option>
              {options[key].map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </form>
      <div
        className={css({
          display: "flex",
          alignItems: "center",
          gap: "20px",
          minH: "44px",
          my: "20px",
        })}
      >
        <p role="status">
          <strong>{found.length}件</strong>の跡地
        </p>
        {active && (
          <button
            type="button"
            onClick={() => onChange({})}
            className={css({
              minH: "44px",
              color: "now",
              textDecoration: "underline",
              cursor: "pointer",
            })}
          >
            条件をすべて外す
          </button>
        )}
      </div>
      {found.length > 0 ? (
        <ul className={cardGridClass}>
          {found.map((s) => (
            <li key={s.id}>{cards[s.id]}</li>
          ))}
        </ul>
      ) : (
        <p className={css({ py: "40px" })}>
          条件に合う跡地はまだありません。条件を減らすか、別の言葉で探してください。
        </p>
      )}
    </>
  )
}

const KEYS = ["q", "region", "former", "current", "decade"] as const

const WithQuery = (props: Props) => {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const filter = Object.fromEntries(
    KEYS.map((k) => [k, params.get(k) ?? ""])
  ) as SpotFilter
  const onChange = (next: SpotFilter) => {
    const query = new URLSearchParams(
      KEYS.flatMap((k) => (next[k] ? [[k, next[k] as string]] : []))
    ).toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }
  return <View {...props} filter={filter} onChange={onChange} />
}

export const SpotExplorer = (props: Props) => (
  <Suspense fallback={<View {...props} filter={{}} onChange={() => {}} />}>
    <WithQuery {...props} />
  </Suspense>
)
