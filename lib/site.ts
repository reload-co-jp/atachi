export const SITE = {
  name: "atachi",
  reading: "アタチ",
  tagline: "あった地を、歩こう。",
  url: "https://atachi.reload.co.jp",
  description:
    "いまの街並みが、かつてどんな土地だったのか。工場、市場、貨物駅、浄水場。跡地の歴史を読み、地図を手に現地を歩くためのメディアです。",
}

export const CERTAINTY_LABEL = {
  confirmed: "確認された事実",
  supported: "複数の資料が支持",
  hypothesis: "有力な仮説",
  interpretation: "編集者の解釈",
} as const

export const SOURCE_TYPE_LABEL = {
  public: "国・自治体",
  archive: "公文書館・図書館",
  museum: "博物館・資料館",
  company: "企業・施設の公式情報",
  academic: "学術・専門",
  press: "報道・メディア",
  other: "その他の資料",
} as const

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number)
  return `${y}年${m}月${d}日`
}

export const formatDistance = (meters: number) =>
  meters < 1000
    ? `${Math.round(meters / 10) * 10}m`
    : `${(meters / 1000).toFixed(1)}km`

/** Google Analytics 4 の測定 ID */
export const GA_MEASUREMENT_ID = "G-R9X8L308JD"

/** Google AdSense のサイト運営者 ID。public/ads.txt にも同じ ID を書く */
export const ADSENSE_PUBLISHER_ID = "pub-6542845006087970"

/** Google AdSense の記事内広告ユニットの ID */
export const ADSENSE_IN_ARTICLE_SLOT = "4625326006"
