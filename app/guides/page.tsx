import type { Metadata } from "next"
import { GuideList } from "@/components/guide-list"
import { container, PageHead } from "@/components/ui"
import { content } from "@/lib/content"

export const metadata: Metadata = {
  title: "特集",
  description:
    "廃線跡、消えた川、米軍施設の跡、大名屋敷跡など、一つの切り口で東京と近郊の跡地をまとめて紹介する特集の一覧です。",
  alternates: { canonical: "/guides/" },
}

const Page = () => (
  <>
    <PageHead title="特集">
      <p>一つの切り口で、いくつもの跡地をまとめて読む。</p>
    </PageHead>
    <div className={container}>
      <GuideList guides={content.guides} />
    </div>
  </>
)

export default Page
