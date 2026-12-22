import type { Metadata } from "next"
import { CollectionIndex } from "@/components/collection"
import { content, spotsInCategory } from "@/lib/content"

export const metadata: Metadata = {
  title: "テーマから探す",
  description:
    "工場跡地、市場跡地、鉄道跡地、軍事・官公庁跡地など、過去の用途や歴史的背景から跡地を探せます。",
  alternates: { canonical: "/themes/" },
}

const Page = () => (
  <CollectionIndex
    title="テーマから探す"
    lead="過去の用途や歴史的な背景から跡地を探せます。"
    basePath="/themes/"
    items={content.categories.map((c) => ({
      ...c,
      spots: spotsInCategory(c.id),
    }))}
  />
)

export default Page
