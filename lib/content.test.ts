// @vitest-environment node
import { existsSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import {
  ARTICLE_SECTIONS,
  citedSourceIds,
  content,
  getReferences,
  getSpots,
  photoIds,
  readArticle,
} from "./content"
import { checkIntegrity } from "./integrity"

describe("登録されているコンテンツ", () => {
  it("参照の整合性に問題がない", () => {
    expect(checkIntegrity(content)).toEqual([])
  })

  it("画像ファイルがすべて存在する", () => {
    const missing = content.images.filter(
      (i) => !existsSync(path.join("public", i.path))
    )
    expect(missing.map((i) => i.path)).toEqual([])
  })

  it("使われていない出典がない", () => {
    const used = new Set(
      getSpots().flatMap((s) => getReferences(s).map((r) => r.source.id))
    )
    const unused = content.sources.filter(({ id }) => !used.has(id))
    expect(unused.map((s) => s.id)).toEqual([])
  })

  it("使われていない画像がない", () => {
    const listed = JSON.stringify([
      content.spots.map((s) => s.mainImage),
      content.histories.map((h) => h.imageIds),
      content.fieldPoints.map((p) => p.imageIds),
      content.spots.map((s) =>
        ARTICLE_SECTIONS.flatMap((x) => photoIds(readArticle(s, x)))
      ),
    ])
    const unused = content.images.filter(
      ({ id }) => !listed.includes(`"${id}"`)
    )
    expect(unused.map((i) => i.id)).toEqual([])
  })
})

describe("checkIntegrity", () => {
  it("未定義のidへの参照を見つける", () => {
    const [first, ...rest] = content.spots
    const problems = checkIntegrity({
      ...content,
      spots: [{ ...first, regionId: "nowhere" }, ...rest],
    })
    expect(problems.join("\n")).toContain("nowhere")
  })

  it("idとslugの重複を見つける", () => {
    const problems = checkIntegrity({
      ...content,
      spots: [...content.spots, content.spots[0]],
    })
    expect(problems.join("\n")).toMatch(/spotのid.*重複/)
    expect(problems.join("\n")).toMatch(/slug.*重複/)
  })

  it("年代順でない履歴を見つける", () => {
    const [first, ...rest] = content.spots
    const problems = checkIntegrity({
      ...content,
      spots: [
        { ...first, historyIds: [...first.historyIds].reverse() },
        ...rest,
      ],
    })
    expect(problems.join("\n")).toContain("年代順ではない")
  })

  it("特集が別の跡地の観察ポイントを参照しているのを見つける", () => {
    const [first, ...rest] = content.guides
    const [a, b, ...items] = first.items
    const problems = checkIntegrity({
      ...content,
      guides: [
        {
          ...first,
          items: [{ ...a, fieldPointId: b.fieldPointId }, b, ...items],
        },
        ...rest,
      ],
    })
    expect(problems.join("\n")).toContain("別の跡地のもの")
  })

  it("本文からの未定義の出典の引用を見つける", () => {
    const problems = checkIntegrity({
      ...content,
      citations: { [content.spots[0].id]: ["no-such-source"] },
    })
    expect(problems.join("\n")).toContain("no-such-source")
  })
})

describe("citedSourceIds", () => {
  it("本文中の引用から出典idを取り出す", () => {
    expect(
      citedSourceIds('文。<Cite ids="a b" />\n\n文。<Cite ids="c" />')
    ).toEqual(["a", "b", "c"])
  })
})
