import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MapView } from "@/components/map-view"
import { DIFFICULTY_LABEL, formatDuration } from "@/components/route-card"
import { SpotCard } from "@/components/spot-card"
import { container, PageHead } from "@/components/ui"
import { content, getSpot } from "@/lib/content"
import { spotMarker } from "@/lib/markers"
import { formatDistance } from "@/lib/site"
import { css } from "@/styled-system/css"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () =>
  content.routes.map(({ slug }) => ({ slug }))

const find = async ({ params }: Props) => {
  const { slug } = await params
  return content.routes.find((r) => r.slug === slug) ?? notFound()
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const r = await find(props)
  return {
    title: `${r.name}｜散策コース`,
    description: r.description,
    alternates: { canonical: `/routes/${r.slug}/` },
  }
}

const Page = async (props: Props) => {
  const route = await find(props)
  const spots = route.spotIds.map(getSpot)
  const facts = [
    ["対象地域", route.regionLabel],
    ["所要時間", formatDuration(route.durationMinutes)],
    ["歩く距離", formatDistance(route.distanceMeters)],
    ["移動", route.transport === "walk" ? "徒歩" : "徒歩と鉄道"],
    ["難易度", DIFFICULTY_LABEL[route.difficulty]],
  ]
  return (
    <>
      <PageHead title={route.name}>
        <p>{route.description}</p>
      </PageHead>
      <div className={container}>
        <dl
          className={css({
            display: "flex",
            flexWrap: "wrap",
            gap: "12px 40px",
            mb: "8px",
            "& dt": { fontSize: "13px", color: "sub" },
            "& dd": { fontSize: "18px", fontWeight: 700 },
          })}
        >
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className={css({ mb: "24px", fontSize: "13px", color: "sub" })}>
          {route.measureNote}
        </p>
        <MapView
          markers={spots.map((s, i) => spotMarker(s, String(i + 1)))}
          line
          label={`${route.name}の地図`}
          className={css({ h: { base: "400px", md: "480px" } })}
        />
        <p className={css({ mt: "8px", fontSize: "13px", color: "sub" })}>
          点線は訪問順を示すもので、実際の道順ではありません。
        </p>
        <ol className={css({ mt: "48px" })}>
          {spots.map((s, i) => (
            <li
              key={s.id}
              className={css({
                display: "grid",
                gap: "20px 40px",
                py: "36px",
                borderTop: "2px solid token(colors.ink)",
                md: { gridTemplateColumns: "1fr 1fr" },
              })}
            >
              <div>
                <h2 className={css({ fontSize: "26px" })}>
                  {i + 1}. {s.name}
                </h2>
                <p className={css({ mt: "12px" })}>{route.legs[i]}</p>
              </div>
              <SpotCard spot={s} />
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}

export default Page
