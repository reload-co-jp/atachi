import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"
import { Article, Cite } from "@/components/article"
import { CompareView } from "@/components/compare-view"
import { GuideLinks } from "@/components/guide-list"
import { InArticleAd } from "@/components/in-article-ad"
import { MapView } from "@/components/map-view"
import { SpotCard } from "@/components/spot-card"
import { cardGridClass } from "@/components/styles"
import { TileStill } from "@/components/tile-still"
import { Timeline } from "@/components/timeline"
import { container, Figure, textLink } from "@/components/ui"
import {
  ARTICLE_SECTIONS,
  content,
  getCategory,
  getFieldPoint,
  getHistory,
  getImage,
  getReferences,
  getRegion,
  getSpot,
  guidesWithSpot,
  photoIds,
  readArticle,
  routesWithSpot,
} from "@/lib/content"
import { spotMarker } from "@/lib/markers"
import { formatDate, SITE, SOURCE_TYPE_LABEL } from "@/lib/site"
import { css, cx } from "@/styled-system/css"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () =>
  content.spots.map(({ slug }) => ({ slug }))

const find = async ({ params }: Props) => {
  const { slug } = await params
  return content.spots.find((s) => s.slug === slug) ?? notFound()
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const spot = await find(props)
  const image = spot.mainImage && getImage(spot.mainImage)
  const url = `/spots/${spot.slug}/`
  return {
    title: `${spot.currentName}には昔何があった？ ${spot.name}の歴史`,
    description: spot.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${spot.currentName}は、${spot.formerName}だった。`,
      description: spot.description,
      modifiedTime: spot.updatedAt,
      images: [
        image
          ? { url: image.path, width: image.width, height: image.height }
          : "/og.png",
      ],
    },
  }
}

const TOC = [
  ["now", "現在の姿"],
  ["before", "ここには何があったのか"],
  ["changes", "土地の変遷"],
  ["location", "なぜここにあったのか"],
  ["transition", "なぜ現在の姿になったのか"],
  ["compare", "過去と現在を比較する"],
  ["walk", "現地を歩いてみる"],
  ["related", "関連する跡地"],
  ["sources", "出典・参考資料"],
] as const

const TITLES = Object.fromEntries(TOC)

const Section = ({
  id,
  children,
}: {
  id: (typeof TOC)[number][0]
  children: ReactNode
}) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className={css({ pt: { base: "64px", md: "80px" } })}
  >
    <h2
      id={`${id}-title`}
      className={css({ fontSize: { base: "26px", md: "34px" }, mb: "28px" })}
    >
      {TITLES[id]}
    </h2>
    {children}
  </section>
)

const facts = css({
  "& > div": {
    display: "grid",
    gridTemplateColumns: "7em 1fr",
    gap: "12px",
    py: "10px",
    borderTop: "1px solid token(colors.line)",
    fontSize: "15px",
  },
  "& dt": { color: "sub" },
})

const Page = async (props: Props) => {
  const spot = await find(props)
  const references = getReferences(spot)
  const histories = spot.historyIds.map(getHistory)
  const points = spot.fieldPointIds.map(getFieldPoint)
  const visible = points.filter((p) => p.evidence === "visible")
  const recorded = points.filter((p) => p.evidence === "record")
  const region = getRegion(spot.regionId)
  const image = spot.mainImage ? getImage(spot.mainImage) : null
  const pastPhoto = content.images.find(
    (i) => i.spotId === spot.id && i.era === "past"
  )
  const shownImageIds = ARTICLE_SECTIONS.flatMap((s) =>
    photoIds(readArticle(spot, s))
  )
  const routes = routesWithSpot(spot.id)
  const numbered = [...visible, ...recorded]

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${spot.currentName}は、${spot.formerName}だった。`,
    description: spot.description,
    datePublished: spot.addedAt,
    dateModified: spot.updatedAt,
    inLanguage: "ja",
    mainEntityOfPage: `${SITE.url}/spots/${spot.slug}/`,
    ...(image && { image: `${SITE.url}${image.path}` }),
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    contentLocation: {
      "@type": "Place",
      name: spot.currentName,
      address: spot.address,
      geo: {
        "@type": "GeoCoordinates",
        latitude: spot.latitude,
        longitude: spot.longitude,
      },
    },
  }

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className={cx(container, css({ pt: "28px" }))}>
        <nav
          aria-label="パンくずリスト"
          className={css({ fontSize: "14px", color: "sub" })}
        >
          <Link href="/spots/" className={textLink}>
            跡地一覧
          </Link>
          {" › "}
          <Link href={`/regions/${region.slug}/`} className={textLink}>
            {region.name}
          </Link>
        </nav>
        <h1
          className={css({
            mt: "20px",
            fontSize: { base: "34px", md: "56px" },
            lineHeight: 1.3,
          })}
        >
          <span className={css({ color: "now" })}>{spot.currentName}</span>は、
          <span className={css({ display: "block" })}>
            <span className={css({ color: "then" })}>{spot.formerName}</span>
            だった。
          </span>
        </h1>
        <p
          className={css({
            mt: "20px",
            mb: "32px",
            maxW: "read",
            fontSize: { base: "17px", md: "19px" },
          })}
        >
          {spot.description}
        </p>
      </header>

      <div
        className={cx(
          container,
          css({
            lg: {
              display: "grid",
              gridTemplateColumns: "210px minmax(0, 1fr)",
              gap: "56px",
            },
          })
        )}
      >
        <nav
          aria-label="このページの目次"
          className={css({
            bg: { base: "land", lg: "transparent" },
            p: { base: "16px 20px", lg: "0" },
            mb: { base: "8px", lg: "0" },
            alignSelf: "start",
            lg: { position: "sticky", top: "96px" },
          })}
        >
          <ol
            className={css({
              display: { base: "grid", lg: "block" },
              sm: { gridTemplateColumns: "1fr 1fr" },
              columnGap: "20px",
            })}
          >
            {TOC.map(([id, title]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={css({
                    display: "block",
                    py: "6px",
                    fontSize: "15px",
                    _hover: { color: "now", textDecoration: "underline" },
                  })}
                >
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div
          className={css({
            minW: "0",
            "& > section:first-child": { pt: { lg: "0" } },
          })}
        >
          <Section id="now">
            {image ? (
              <Figure image={image} eager />
            ) : (
              <div className={css({ h: { base: "280px", md: "440px" } })}>
                <TileStill spot={spot} />
              </div>
            )}
            <div
              className={css({
                mt: "28px",
                display: "grid",
                gap: "28px",
                md: { gridTemplateColumns: "1fr 1fr" },
              })}
            >
              <dl className={facts}>
                <div>
                  <dt>現在の施設</dt>
                  <dd>{spot.currentName}</dd>
                </div>
                <div>
                  <dt>現在の用途</dt>
                  <dd>{spot.currentUsage}</dd>
                </div>
                <div>
                  <dt>以前の施設</dt>
                  <dd>{spot.formerName}</dd>
                </div>
                <div>
                  <dt>所在地</dt>
                  <dd>{spot.address}</dd>
                </div>
                <div>
                  <dt>敷地の範囲</dt>
                  <dd>{spot.extentNote}</dd>
                </div>
                <div>
                  <dt>テーマ</dt>
                  <dd>
                    {spot.categoryIds.map(getCategory).map((c) => (
                      <Link
                        key={c.id}
                        href={`/themes/${c.slug}/`}
                        className={cx(
                          textLink,
                          css({ display: "inline-block", mr: "12px" })
                        )}
                      >
                        {c.name}
                      </Link>
                    ))}
                  </dd>
                </div>
              </dl>
              <MapView
                markers={[spotMarker(spot)]}
                label={`${spot.currentName}の地図`}
                className={css({ minH: "300px", h: "100%" })}
              />
            </div>
          </Section>

          <Section id="before">
            <p
              className={css({
                fontSize: { base: "22px", md: "28px" },
                fontWeight: 700,
                lineHeight: 1.6,
                color: "then",
                mb: "28px",
                maxW: "26em",
                wordBreak: "auto-phrase",
              })}
            >
              {spot.hook}
            </p>
            <Article
              source={readArticle(spot, "before")}
              references={references}
            />
          </Section>

          <InArticleAd />

          <Section id="changes">
            <Timeline
              histories={histories}
              references={references}
              shownImageIds={shownImageIds}
            />
          </Section>

          <Section id="location">
            <Article
              source={readArticle(spot, "location")}
              references={references}
            />
          </Section>

          <Section id="transition">
            <Article
              source={readArticle(spot, "transition")}
              references={references}
            />
          </Section>

          <Section id="compare">
            <CompareView
              latitude={spot.latitude}
              longitude={spot.longitude}
              zoom={spot.comparison.zoom}
              layerIds={spot.comparison.layerIds}
              placeName={spot.currentName}
            />
            <p className={css({ mt: "12px", maxW: "read" })}>
              {spot.comparison.note}
            </p>
            <p className={css({ mt: "4px", fontSize: "13px", color: "sub" })}>
              空中写真：国土地理院（地理院タイル）。撮影時期には幅があり、位置に数メートル程度のずれが出ることがあります。
            </p>
            {pastPhoto && image && (
              <div
                className={css({
                  mt: "40px",
                  display: "grid",
                  gap: "28px",
                  alignItems: "start",
                  md: { gridTemplateColumns: "1fr 1fr" },
                })}
              >
                <Figure image={pastPhoto} />
                <Figure image={image} />
              </div>
            )}
          </Section>

          <Section id="walk">
            <h3 className={css({ fontSize: "20px" })}>アクセス</h3>
            <ul className={css({ mt: "8px", mb: "28px" })}>
              {spot.access.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <MapView
              markers={numbered.map((p, i) => ({
                id: p.id,
                latitude: p.latitude,
                longitude: p.longitude,
                title: p.name,
                label: String(i + 1),
                kind: "point" as const,
              }))}
              label={`${spot.currentName}の観察ポイントの地図`}
            />
            {(
              [
                [
                  "現地で見られるもの",
                  "資料で存在を確認できたものです。編集部の現地確認が済んだものには確認日を記します。",
                  visible,
                ],
                [
                  "資料でしか確認できないもの",
                  "現地に目に見える痕跡はありません。その場に立って想像するための地点です。",
                  recorded,
                ],
              ] as const
            ).map(
              ([title, note, list]) =>
                list.length > 0 && (
                  <div key={title} className={css({ mt: "36px" })}>
                    <h3 className={css({ fontSize: "20px" })}>{title}</h3>
                    <p className={css({ fontSize: "14px", color: "sub" })}>
                      {note}
                    </p>
                    <ol className={css({ mt: "12px" })}>
                      {list.map((p) => (
                        <li
                          key={p.id}
                          className={css({
                            display: "grid",
                            gridTemplateColumns: "34px minmax(0, 1fr)",
                            gap: "12px",
                            py: "20px",
                            borderTop: "1px solid token(colors.line)",
                          })}
                        >
                          <span
                            className={css({
                              display: "grid",
                              placeItems: "center",
                              w: "28px",
                              h: "28px",
                              borderRadius: "14px",
                              bg: "now",
                              color: "paper",
                              fontSize: "14px",
                              fontWeight: 700,
                            })}
                          >
                            {numbered.indexOf(p) + 1}
                          </span>
                          <div className={css({ maxW: "read" })}>
                            <h4
                              className={css({
                                fontSize: "18px",
                                fontWeight: 700,
                                lineHeight: 1.5,
                              })}
                            >
                              {p.name}
                            </h4>
                            <p className={css({ mt: "4px" })}>
                              {p.description}
                              <Cite ids={p.sourceIds} references={references} />
                            </p>
                            <p className={css({ mt: "8px" })}>
                              <strong>見どころ：</strong>
                              {p.observationGuide}
                            </p>
                            <p
                              className={css({
                                mt: "8px",
                                fontSize: "14px",
                                color: "sub",
                              })}
                            >
                              {p.checkedAt
                                ? `${formatDate(p.checkedAt)}に現地で確認`
                                : "編集部の現地確認はまだ"}
                              {p.approximate && "／地図の位置はおおよそ"}／
                              <a
                                href={`https://www.google.com/maps/search/?api=1&query=${p.latitude},${p.longitude}`}
                                className={textLink}
                              >
                                Googleマップで開く
                              </a>
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )
            )}
            <div className={css({ mt: "28px", p: "24px", bg: "nowSoft" })}>
              <h3 className={css({ fontSize: "20px" })}>
                現地で考えてみたい問い
              </h3>
              <ul
                className={css({
                  mt: "8px",
                  pl: "1.2em",
                  listStyleType: "disc",
                  "& li": { mt: "6px" },
                })}
              >
                {spot.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
            {routes.length > 0 && (
              <p className={css({ mt: "20px" })}>
                この跡地を通るコース：
                {routes.map((r) => (
                  <Link
                    key={r.id}
                    href={`/routes/${r.slug}/`}
                    className={cx(textLink, css({ mr: "16px" }))}
                  >
                    {r.name}
                  </Link>
                ))}
              </p>
            )}
          </Section>

          <Section id="related">
            <GuideLinks
              label="この跡地が登場する特集"
              guides={guidesWithSpot(spot.id)}
            />
            <ul className={cardGridClass}>
              {spot.relatedSpots.map((r) => (
                <li key={r.spotId}>
                  <SpotCard spot={getSpot(r.spotId)} reason={r.reason} />
                </li>
              ))}
            </ul>
          </Section>

          <Section id="sources">
            <ol className={css({ fontSize: "15px" })}>
              {references.map(({ source, usedIn }, i) => (
                <li
                  key={source.id}
                  id={`source-${source.id}`}
                  className={css({
                    display: "grid",
                    gridTemplateColumns: "34px minmax(0, 1fr)",
                    gap: "8px",
                    py: "14px",
                    borderTop: "1px solid token(colors.line)",
                    _target: { bg: "nowSoft" },
                  })}
                >
                  <span className={css({ color: "now", fontWeight: 700 })}>
                    [{i + 1}]
                  </span>
                  <div>
                    <p>
                      {source.url ? (
                        <a href={source.url} className={textLink}>
                          {source.title}
                        </a>
                      ) : (
                        source.title
                      )}
                    </p>
                    <p className={css({ fontSize: "13px", color: "sub" })}>
                      {source.publisher}／{SOURCE_TYPE_LABEL[source.type]}
                      {source.publishedAt && `／${source.publishedAt}公開`}／
                      {formatDate(source.accessedAt)}閲覧
                    </p>
                    <p className={css({ fontSize: "13px", mt: "2px" })}>
                      参照箇所：{usedIn.join("、")}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={css({ mt: "20px", fontSize: "14px", color: "sub" })}>
              {formatDate(spot.updatedAt)}更新。
              記述は上記の資料にもとづきます。資料の間で食い違う点は本文に明記しています。
            </p>
          </Section>
        </div>
      </div>
    </article>
  )
}

export default Page
