import type { Metadata } from "next"
import { NearbyMap } from "@/components/nearby-map"
import { container, PageHead } from "@/components/ui"
import { getSpots } from "@/lib/content"
import { spotMarker } from "@/lib/markers"

export const metadata: Metadata = {
  title: "地図から探す",
  description:
    "跡地を地図から探せます。スマートフォンでは、現在地の近くにある跡地を近い順に表示できます。",
  alternates: { canonical: "/map/" },
}

const Page = () => (
  <>
    <PageHead title="地図から探す" />
    <div className={container}>
      <NearbyMap markers={getSpots().map((s) => spotMarker(s))} />
    </div>
  </>
)

export default Page
