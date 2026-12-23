import { ADSENSE_PUBLISHER_ID } from "@/lib/site"

/**
 * 審査のクローラーが静的 HTML の head から読めるよう、next/script ではなく script 要素で出力する。
 * 開発時の表示を広告に数えないよう、本番ビルドでのみ読み込む
 */
export const GoogleAdsense = () =>
  process.env.NODE_ENV === "production" ? (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${ADSENSE_PUBLISHER_ID}`}
      crossOrigin="anonymous"
    />
  ) : null
