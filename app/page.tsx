import Link from "next/link"
import { CompareView } from "@/components/compare-view"
import { GuideList } from "@/components/guide-list"
import { MapView } from "@/components/map-view"
import { RouteCard } from "@/components/route-card"
import { SpotCard, SpotPicture } from "@/components/spot-card"
import { cardGridClass } from "@/components/styles"
import { container, SectionHead, textLink } from "@/components/ui"
import {
  content,
  getSpot,
  getSpots,
  spotsInCategory,
  spotsInRegion,
} from "@/lib/content"
import { spotMarker } from "@/lib/markers"
import { SITE } from "@/lib/site"
import { css, cx } from "@/styled-system/css"

/** トップの大きな比較写真に使う跡地 */
const HERO_SPOT = "nishi-shinjuku"

const section = cx(container, css({ pt: { base: "72px", md: "104px" } }))

const indexLink = css({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",
  gap: "12px",
  py: "13px",
  borderTop: "1px solid token(colors.line)",
  fontSize: "18px",
  fontWeight: 700,
  _hover: { color: "now", borderColor: "now" },
  "& span": { fontSize: "14px", fontWeight: 400, color: "sub" },
})

const Page = () => {
  const spots = getSpots()
  const hero = getSpot(HERO_SPOT)
  const featured = spots.filter((s) => s.featured)
  const [lead, ...others] = featured
  const surprising = spots.filter((s) => !s.featured)
  const topRegions = content.regions.filter(
    (r) => spotsInRegion(r.id).length > 0 && r.parentRegionId !== null
  )

  return (
    <>
      <div
        className={cx(
          container,
          css({
            pt: { base: "36px", md: "64px" },
            pb: { base: "28px", md: "40px" },
            display: "grid",
            gap: "20px 48px",
            alignItems: "end",
            md: { gridTemplateColumns: "3fr 2fr" },
          })
        )}
      >
        <h1
          className={css({
            fontSize: { base: "44px", sm: "60px", lg: "88px" },
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
          })}
        >
          あった地を、
          <br />
          歩こう。
        </h1>
        <p className={css({ fontSize: { base: "16px", md: "17px" } })}>
          {SITE.description}
        </p>
      </div>

      <section aria-label={`${hero.currentName}の昔と今`}>
        <CompareView
          latitude={hero.latitude}
          longitude={hero.longitude}
          zoom={hero.comparison.zoom}
          layerIds={[hero.comparison.layerIds[0]]}
          placeName={hero.currentName}
          initialPosition={68}
          height={css({ h: { base: "56vh", md: "62vh" }, minH: "360px" })}
        />
        <div
          className={cx(
            container,
            css({
              pt: "16px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "8px 32px",
            })
          )}
        >
          <p className={css({ maxW: "38em" })}>
            <strong>{hero.currentName}。</strong>
            {hero.hook}
          </p>
          <Link href={`/spots/${hero.slug}/`} className={textLink}>
            {hero.formerName}の歴史を読む
          </Link>
        </div>
      </section>

      {lead && (
        <section className={section}>
          <SectionHead
            title="注目の跡地"
            href="/spots/"
            linkLabel={`${spots.length}件の跡地をすべて見る`}
          />
          <article
            className={css({
              position: "relative",
              display: "grid",
              gap: "24px 40px",
              alignItems: "center",
              mb: "56px",
              md: { gridTemplateColumns: "3fr 2fr" },
              "&:hover h3": { textDecoration: "underline" },
            })}
          >
            <div className={css({ aspectRatio: "3 / 2", overflow: "hidden" })}>
              <SpotPicture spot={lead} />
            </div>
            <div>
              <h3 className={css({ fontSize: { base: "27px", md: "36px" } })}>
                <Link
                  href={`/spots/${lead.slug}/`}
                  className={css({
                    _after: { content: '""', position: "absolute", inset: "0" },
                  })}
                >
                  <span className={css({ color: "now" })}>
                    {lead.currentName}
                  </span>
                  は、
                  <span className={css({ color: "then" })}>
                    {lead.formerName}
                  </span>
                  だった。
                </Link>
              </h3>
              <p className={css({ mt: "16px" })}>{lead.description}</p>
            </div>
          </article>
          <ul className={cardGridClass}>
            {others.map((s) => (
              <li key={s.id}>
                <SpotCard spot={s} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={section}>
        <SectionHead title="特集" href="/guides/" linkLabel="特集一覧" />
        <GuideList guides={content.guides} />
      </section>

      <section className={section}>
        <SectionHead title="意外な過去を持つ場所" />
        <ul>
          {surprising.map((s) => (
            <li key={s.id}>
              <Link
                href={`/spots/${s.slug}/`}
                className={css({
                  display: "grid",
                  gap: "0 32px",
                  alignItems: "baseline",
                  py: "18px",
                  borderTop: "1px solid token(colors.line)",
                  md: { gridTemplateColumns: "1fr 1fr" },
                  _hover: { bg: "land" },
                })}
              >
                <span
                  className={css({
                    fontSize: { base: "21px", md: "26px" },
                    fontWeight: 700,
                    lineHeight: 1.5,
                  })}
                >
                  <span className={css({ color: "now" })}>{s.currentName}</span>
                  <span className={css({ color: "sub" })}> は </span>
                  <span className={css({ color: "then" })}>{s.formerName}</span>
                </span>
                <span className={css({ fontSize: "15px" })}>{s.hook}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={section}>
        <SectionHead
          title="地図から探す"
          href="/map/"
          linkLabel="現在地の近くを探す"
        />
        <MapView
          markers={spots.map((s) => spotMarker(s))}
          label="すべての跡地の地図"
          className={css({ h: { base: "400px", md: "500px" } })}
        />
      </section>

      <div
        className={cx(
          section,
          css({
            display: "grid",
            gap: "64px 56px",
            md: { gridTemplateColumns: "1fr 1fr" },
          })
        )}
      >
        <section>
          <SectionHead title="過去の用途から探す" />
          <ul>
            {content.categories.map((c) => (
              <li key={c.id}>
                <Link href={`/themes/${c.slug}/`} className={indexLink}>
                  {c.name}
                  <span>{spotsInCategory(c.id).length}件</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <SectionHead title="地域から探す" />
          <ul>
            {topRegions.map((r) => (
              <li key={r.id}>
                <Link href={`/regions/${r.slug}/`} className={indexLink}>
                  {r.name}
                  <span>{spotsInRegion(r.id).length}件</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className={section}>
        <SectionHead
          title="つないで歩く"
          href="/routes/"
          linkLabel="散策コース一覧"
        />
        <ul
          className={css({
            display: "grid",
            gap: "28px",
            md: { gridTemplateColumns: "1fr 1fr" },
          })}
        >
          {content.routes.map((r) => (
            <li key={r.id}>
              <RouteCard route={r} />
            </li>
          ))}
        </ul>
      </section>

      <section className={section}>
        <SectionHead title="最近追加された跡地" />
        <ul className={cardGridClass}>
          {spots.slice(0, 3).map((s) => (
            <li key={s.id}>
              <SpotCard spot={s} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default Page
