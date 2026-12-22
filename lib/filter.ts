export type SpotIndex = {
  id: string
  /** 検索対象の文字列（現在名・過去名・地名など） */
  text: string
  regionIds: string[]
  formerUsages: string[]
  currentUsage: string
  decade: string
}

export type SpotFilter = Partial<
  Record<"q" | "region" | "former" | "current" | "decade", string>
>

/** 全角・半角、大文字・小文字、ひらがな・カタカナの違いをそろえる */
export const normalize = (text: string) =>
  text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))

export const decadeOf = (year: number) => String(Math.floor(year / 10) * 10)

export const filterSpots = (index: SpotIndex[], f: SpotFilter) => {
  const words = normalize(f.q ?? "")
    .split(/\s+/)
    .filter(Boolean)
  return index.filter((s) => {
    const text = normalize(s.text)
    return (
      words.every((w) => text.includes(w)) &&
      (!f.region || s.regionIds.includes(f.region)) &&
      (!f.former || s.formerUsages.includes(f.former)) &&
      (!f.current || s.currentUsage === f.current) &&
      (!f.decade || s.decade === f.decade)
    )
  })
}
