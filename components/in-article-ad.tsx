"use client"

import { useEffect } from "react"
import { css } from "@/styled-system/css"
import { ADSENSE_IN_ARTICLE_SLOT, ADSENSE_PUBLISHER_ID } from "@/lib/site"

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

/**
 * 記事内広告。adsbygoogle.js 本体は GoogleAdsense がレイアウトで読み込む。
 * ページ内遷移でも広告を要求できるよう、インラインスクリプトではなくマウント時に push する
 */
export const InArticleAd = () => {
  const enabled = process.env.NODE_ENV === "production"

  useEffect(() => {
    if (!enabled) return
    ;(window.adsbygoogle = window.adsbygoogle || []).push({})
  }, [enabled])

  return enabled ? (
    <aside
      aria-label="広告"
      className={css({ pt: { base: "64px", md: "80px" } })}
    >
      <ins
        className="adsbygoogle"
        style={{ display: "block", textAlign: "center" }}
        data-ad-layout="in-article"
        data-ad-format="fluid"
        data-ad-client={`ca-${ADSENSE_PUBLISHER_ID}`}
        data-ad-slot={ADSENSE_IN_ARTICLE_SLOT}
      />
    </aside>
  ) : null
}
