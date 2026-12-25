import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CertaintyTag } from "@/components/article"
import { GuideList, guideTitle } from "@/components/guide-list"
import { MapView } from "@/components/map-view"
import { SpotPicture } from "@/components/spot-card"
import { container, EraTag, PageHead, textLink } from "@/components/ui"
import {
  content,
  getFieldPoint,
  getImage,
  getRegion,
  getSpot,
} from "@/lib/content"
import { spotMarker } from "@/lib/markers"
import { formatDate, SITE } from "@/lib/site"
import { css, cx } from "@/styled-system/css"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () =>
  content.guides.map(({ slug }) => ({ slug }))

const find = async ({ params }: Props) => {
  const { slug } = await params
  return content.guides.find((g) => g.slug === slug) ?? notFound()
}

/** 最初に写真のある跡地の写真を、共有画像に使う */
const coverOf = (spotIds: string[]) => {
  const id = spotIds.map(getSpot).find((s) => s.mainImage)?.mainImage
  return id ? getImage(id) : null
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const g = await find(props)
  const url = `/guides/${g.slug}/`
  const cover = coverOf(g.items.map((i) => i.spotId))
  return {
    title: guideTitle(g),
    description: g.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: guideTitle(g),
      description: g.description,
      modifiedTime: g.updatedAt,
      images: [
        cover
          ? { url: cover.path, width: cover.width, height: cover.height }
          : "/og.png",
      ],
    },
  }
}

const h2 = css({ fontSize: { base: "25px", md: "32px" }, mb: "20px" })
const block = css({ pt: { base: "64px", md: "80px" } })

const table = css({
  w: "100%",
  minW: "640px",
  borderCollapse: "collapse",
  fontSize: "15px",
  "& th, & td": {
    p: "12px 16px 12px 0",
    textAlign: "left",
    verticalAlign: "top",
    borderBottom: "1px solid token(colors.line)",
  },
  "& thead th": { fontSize: "13px", color: "sub", whiteSpace: "nowrap" },
})

const Page = async (props: Props) => {
  const guide = await find(props)
  const url = `${SITE.url}/guides/${guide.slug}/`
  const items = guide.items.map((i) => ({
    ...i,
    spot: getSpot(i.spotId),
    formerName: i.formerName ?? getSpot(i.spotId).formerName,
    point: getFieldPoint(i.fieldPointId),
  }))
  const cover = coverOf(guide.items.map((i) => i.spotId))

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guideTitle(guide),
        description: guide.description,
        datePublished: guide.addedAt,
        dateModified: guide.updatedAt,
        inLanguage: "ja",
        mainEntityOfPage: url,
        ...(cover && { image: `${SITE.url}${cover.path}` }),
        publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "特集",
            item: `${SITE.url}/guides/`,
          },
          { "@type": "ListItem", position: 2, name: guide.name, item: url },
        ],
      },
    ],
  }

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <nav
        aria-label="パンくずリスト"
        className={cx(
          container,
          css({ pt: "28px", mb: "-20px", fontSize: "14px", color: "sub" })
        )}
      >
        <Link href="/guides/" className={textLink}>
          特集
        </Link>
        {" › "}
        {guide.name}
      </nav>
      <PageHead title={guideTitle(guide)}>
        {guide.lead.map((p) => (
          <p key={p} className={css({ mt: "0.8em" })}>
            {p}
          </p>
        ))}
      </PageHead>

      <div className={container}>
        <section aria-labelledby="summary-title">
          <h2 id="summary-title" className={h2}>
            早見表
          </h2>
          <div className={css({ overflowX: "auto" })}>
            <table className={table}>
              <thead>
                <tr>
                  <th scope="col">現在</th>
                  <th scope="col">かつて</th>
                  <th scope="col">{guide.keyFactLabel}</th>
                  <th scope="col">地域</th>
                </tr>
              </thead>
              <tbody>
                {items.map(({ spot, formerName, keyFact }) => (
                  <tr key={spot.id}>
                    <th scope="row">
                      <a href={`#${spot.slug}`} className={textLink}>
                        {spot.currentName}
                      </a>
                    </th>
                    <td>{formerName}</td>
                    <td>{keyFact}</td>
                    <td>{getRegion(spot.regionId).name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <MapView
            markers={items.map(({ spot }, i) =>
              spotMarker(spot, String(i + 1))
            )}
            label={`${guide.name}の地図`}
            className={css({ mt: "32px", h: { base: "360px", md: "440px" } })}
          />
        </section>

        <ol className={block}>
          {items.map(({ spot, formerName, point, heading, text }, i) => (
            <li
              key={spot.id}
              id={spot.slug}
              className={css({
                display: "grid",
                gap: "20px 40px",
                alignItems: "start",
                py: "36px",
                borderTop: "2px solid token(colors.ink)",
                scrollMarginTop: "72px",
                md: { gridTemplateColumns: "2fr 3fr" },
              })}
            >
              <div
                className={css({ aspectRatio: "3 / 2", overflow: "hidden" })}
              >
                <SpotPicture spot={spot} />
              </div>
              <div className={css({ maxW: "read" })}>
                <h2 className={css({ fontSize: { base: "22px", md: "26px" } })}>
                  {i + 1}. {heading}
                </h2>
                <p className={css({ mt: "10px", fontWeight: 700 })}>
                  <span className={css({ display: "block" })}>
                    <EraTag era="present" /> {spot.currentName}
                  </span>
                  <span className={css({ display: "block", color: "then" })}>
                    <EraTag era="past" /> {formerName}
                  </span>
                </p>
                <p className={css({ mt: "14px" })}>{text}</p>
                <p className={css({ mt: "14px" })}>
                  <strong>見どころ「{point.name}」：</strong>
                  {point.observationGuide}
                </p>
                <p
                  className={css({
                    mt: "14px",
                    fontSize: "14px",
                    color: "sub",
                  })}
                >
                  {spot.access.join("／")}
                </p>
                <p className={css({ mt: "14px" })}>
                  <Link href={`/spots/${spot.slug}/`} className={textLink}>
                    {spot.currentName}の歴史と出典を読む
                  </Link>
                </p>
              </div>
            </li>
          ))}
        </ol>

        {guide.sections.map((s) => (
          <section key={s.heading} className={block}>
            <h2 className={h2}>{s.heading}</h2>
            <CertaintyTag level={s.certainty} />
            <div className={css({ maxW: "read" })}>
              {s.paragraphs.map((p) => (
                <p key={p} className={css({ mt: "0.8em" })}>
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}

        <section className={block}>
          <h2 className={h2}>よくある質問</h2>
          <dl className={css({ maxW: "read" })}>
            {guide.faqs.map((f) => (
              <div
                key={f.question}
                className={css({
                  py: "20px",
                  borderTop: "1px solid token(colors.line)",
                })}
              >
                <dt className={css({ fontSize: "18px", fontWeight: 700 })}>
                  {f.question}
                </dt>
                <dd className={css({ mt: "8px" })}>{f.answer}</dd>
              </div>
            ))}
          </dl>
          <p className={css({ mt: "20px", fontSize: "14px", color: "sub" })}>
            {formatDate(guide.updatedAt)}更新。
            出典と、資料の間で食い違う点は、それぞれの跡地の記事に記しています。
          </p>
        </section>

        <section className={block}>
          <h2 className={h2}>ほかの特集</h2>
          <GuideList guides={content.guides.filter((g) => g !== guide)} />
        </section>
      </div>
    </article>
  )
}

export default Page
