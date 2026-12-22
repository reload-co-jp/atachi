/**
 * 国土地理院の地理院タイル。出典を明示すれば、ウェブサイトからの
 * リアルタイム読み込みに申請は不要。
 * https://maps.gsi.go.jp/development/ichiran.html
 */
const base = "https://cyberjapandata.gsi.go.jp/xyz"

export const GSI_LIST_URL = "https://maps.gsi.go.jp/development/ichiran.html"
export const GSI_ATTRIBUTION = `<a href="${GSI_LIST_URL}" target="_blank" rel="noopener">地理院タイル</a>`

export const PALE_MAP = {
  url: `${base}/pale/{z}/{x}/{y}.png`,
  maxNativeZoom: 18,
}
export const CURRENT_PHOTO = {
  url: `${base}/seamlessphoto/{z}/{x}/{y}.jpg`,
  maxNativeZoom: 18,
}

export const PAST_LAYERS = {
  "1936": {
    label: "1936〜42年頃",
    url: `${base}/ort_riku10/{z}/{x}/{y}.png`,
    maxNativeZoom: 18,
  },
  "1945": {
    label: "1945〜50年",
    url: `${base}/ort_USA10/{z}/{x}/{y}.png`,
    maxNativeZoom: 17,
  },
  "1961": {
    label: "1961〜69年",
    url: `${base}/ort_old10/{z}/{x}/{y}.png`,
    maxNativeZoom: 17,
  },
  "1974": {
    label: "1974〜78年",
    url: `${base}/gazo1/{z}/{x}/{y}.jpg`,
    maxNativeZoom: 17,
  },
  "1979": {
    label: "1979〜83年",
    url: `${base}/gazo2/{z}/{x}/{y}.jpg`,
    maxNativeZoom: 17,
  },
  "1984": {
    label: "1984〜86年",
    url: `${base}/gazo3/{z}/{x}/{y}.jpg`,
    maxNativeZoom: 17,
  },
  "1987": {
    label: "1987〜90年",
    url: `${base}/gazo4/{z}/{x}/{y}.jpg`,
    maxNativeZoom: 17,
  },
} as const

export type PastLayerId = keyof typeof PAST_LAYERS
