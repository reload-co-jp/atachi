import type { Metadata } from "next"
import { RouteCard } from "@/components/route-card"
import { container, PageHead } from "@/components/ui"
import { content } from "@/lib/content"
import { css, cx } from "@/styled-system/css"

export const metadata: Metadata = {
  title: "散策コース",
  description: "複数の跡地をつないで歩く、街歩きのコースを紹介します。",
  alternates: { canonical: "/routes/" },
}

const Page = () => (
  <>
    <PageHead title="散策コース">
      <p>跡地をつないで歩くと、街全体の移り変わりが見えてきます。</p>
    </PageHead>
    <ul
      className={cx(
        container,
        css({
          display: "grid",
          gap: "28px",
          md: { gridTemplateColumns: "1fr 1fr" },
        })
      )}
    >
      {content.routes.map((r) => (
        <li key={r.id}>
          <RouteCard route={r} />
        </li>
      ))}
    </ul>
  </>
)

export default Page
