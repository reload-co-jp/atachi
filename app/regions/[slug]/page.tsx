import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CollectionPage } from "@/components/collection"
import { textLink } from "@/components/ui"
import { content, spotsInRegion } from "@/lib/content"
import { css, cx } from "@/styled-system/css"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () =>
  content.regions.map(({ slug }) => ({ slug }))

const find = async ({ params }: Props) => {
  const { slug } = await params
  return content.regions.find((r) => r.slug === slug) ?? notFound()
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const r = await find(props)
  return {
    title: `${r.name}の跡地`,
    description: r.description,
    alternates: { canonical: `/regions/${r.slug}/` },
  }
}

const Page = async (props: Props) => {
  const region = await find(props)
  const children = content.regions.filter((r) => r.parentRegionId === region.id)
  return (
    <CollectionPage
      title={`${region.name}の跡地`}
      description={region.description}
      back={{ href: "/regions/", label: "ほかの地域を見る" }}
      spots={spotsInRegion(region.id)}
    >
      {children.length > 0 && (
        <p className={css({ mb: "32px" })}>
          地域をしぼる：
          {children.map((r) => (
            <Link
              key={r.id}
              href={`/regions/${r.slug}/`}
              className={cx(textLink, css({ mr: "16px" }))}
            >
              {r.name}
            </Link>
          ))}
        </p>
      )}
    </CollectionPage>
  )
}

export default Page
