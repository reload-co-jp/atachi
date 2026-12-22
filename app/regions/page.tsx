import type { Metadata } from "next"
import { CollectionIndex } from "@/components/collection"
import { content, spotsInRegion } from "@/lib/content"

export const metadata: Metadata = {
  title: "地域から探す",
  description: "跡地を地域ごとに、土地の歴史的な背景とあわせて紹介します。",
  alternates: { canonical: "/regions/" },
}

const Page = () => (
  <CollectionIndex
    title="地域から探す"
    lead="同じ地域の跡地を並べると、街がどう組み替わってきたかが見えてきます。"
    basePath="/regions/"
    items={content.regions.map((r) => ({ ...r, spots: spotsInRegion(r.id) }))}
  />
)

export default Page
