import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CollectionPage } from "@/components/collection"
import { GuideLinks } from "@/components/guide-list"
import { content, guidesInCategory, spotsInCategory } from "@/lib/content"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () =>
  content.categories.map(({ slug }) => ({ slug }))

const find = async ({ params }: Props) => {
  const { slug } = await params
  return content.categories.find((c) => c.slug === slug) ?? notFound()
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const c = await find(props)
  return {
    title: c.name,
    description: c.description,
    alternates: { canonical: `/themes/${c.slug}/` },
  }
}

const Page = async (props: Props) => {
  const category = await find(props)
  return (
    <CollectionPage
      title={category.name}
      description={category.description}
      back={{ href: "/themes/", label: "ほかのテーマを見る" }}
      spots={spotsInCategory(category.id)}
    >
      <GuideLinks
        label="このテーマの特集"
        guides={guidesInCategory(category.id)}
      />
    </CollectionPage>
  )
}

export default Page
