import type { Metadata } from "next"
import { SpotCard } from "@/components/spot-card"
import { SpotExplorer } from "@/components/spot-explorer"
import { container, PageHead } from "@/components/ui"
import { content, getRegion, getSpots, spotsInRegion } from "@/lib/content"
import { decadeOf } from "@/lib/filter"

export const metadata: Metadata = {
  title: "跡地一覧",
  description:
    "工場、市場、貨物駅、浄水場など、東京とその周辺の跡地を、現在の名前・過去の名前・地域・用途・年代から探せます。",
  alternates: { canonical: "/spots/" },
}

const unique = (values: string[]) => [...new Set(values)].sort()

const Page = () => {
  const spots = getSpots()
  const index = spots.map((s) => {
    const regionIds = content.regions
      .filter((r) => spotsInRegion(r.id).some((x) => x.id === s.id))
      .map((r) => r.id)
    return {
      id: s.id,
      text: [
        s.name,
        s.currentName,
        s.formerName,
        s.address,
        ...s.formerUsages,
        ...regionIds.map((id) => getRegion(id).name),
        ...content.histories
          .filter((h) => h.spotId === s.id)
          .map((h) => h.name),
      ].join(" "),
      regionIds,
      formerUsages: s.formerUsages,
      currentUsage: s.currentUsage,
      decade: decadeOf(s.turnedYear),
    }
  })
  const same = (v: string) => ({ value: v, label: v })

  return (
    <>
      <PageHead title="跡地一覧">
        <p>いまの名前からでも、かつての名前からでも探せます。</p>
      </PageHead>
      <div className={container}>
        <SpotExplorer
          index={index}
          options={{
            region: content.regions
              .filter((r) => spotsInRegion(r.id).length > 0)
              .map((r) => ({ value: r.id, label: r.name })),
            former: unique(spots.flatMap((s) => s.formerUsages)).map(same),
            current: unique(spots.map((s) => s.currentUsage)).map(same),
            decade: unique(index.map((s) => s.decade)).map((d) => ({
              value: d,
              label: `${d}年代`,
            })),
          }}
          cards={Object.fromEntries(
            spots.map((s) => [s.id, <SpotCard key={s.id} spot={s} />])
          )}
        />
      </div>
    </>
  )
}

export default Page
