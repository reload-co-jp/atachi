import { describe, expect, it } from "vitest"
import { decadeOf, filterSpots, normalize, type SpotIndex } from "./filter"
import { distanceBetween } from "./geo"

const index: SpotIndex[] = [
  {
    id: "market",
    text: "秋葉原UDX 神田青果市場",
    regionIds: ["toshin", "tokyo"],
    formerUsages: ["市場"],
    currentUsage: "オフィスビル",
    decade: "1980",
  },
  {
    id: "factory",
    text: "ラゾーナ川崎プラザ 東芝堀川町工場",
    regionIds: ["kawasaki", "kanagawa"],
    formerUsages: ["工場"],
    currentUsage: "商業施設",
    decade: "2000",
  },
]
const ids = (f: Parameters<typeof filterSpots>[1]) =>
  filterSpots(index, f).map((s) => s.id)

describe("filterSpots", () => {
  it("条件がなければすべて返す", () => {
    expect(ids({})).toEqual(["market", "factory"])
  })
  it("現在名でも過去名でも見つかる", () => {
    expect(ids({ q: "udx" })).toEqual(["market"])
    expect(ids({ q: "東芝" })).toEqual(["factory"])
  })
  it("複数の語はすべて含むものに絞る", () => {
    expect(ids({ q: "川崎　東芝" })).toEqual(["factory"])
    expect(ids({ q: "川崎 青果" })).toEqual([])
  })
  it("上位の地域でも絞り込める", () => {
    expect(ids({ region: "tokyo" })).toEqual(["market"])
  })
  it("過去の用途・現在の用途・年代を組み合わせられる", () => {
    expect(
      ids({ former: "工場", current: "商業施設", decade: "2000" })
    ).toEqual(["factory"])
    expect(ids({ former: "工場", decade: "1980" })).toEqual([])
  })
})

it("表記の違いをそろえる", () => {
  expect(normalize("ＵＤＸ ラゾーナ")).toBe(normalize("udx らぞーな"))
})

it("年代を求める", () => {
  expect(decadeOf(1989)).toBe("1980")
})

it("2点間の距離を求める", () => {
  // 東京駅と新橋駅のあいだは約1.9km
  const d = distanceBetween(
    { latitude: 35.68124, longitude: 139.76712 },
    { latitude: 35.6662, longitude: 139.7583 }
  )
  expect(d).toBeGreaterThan(1700)
  expect(d).toBeLessThan(2000)
})
