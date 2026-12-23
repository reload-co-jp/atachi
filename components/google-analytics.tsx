import Script from "next/script"
import { GA_MEASUREMENT_ID } from "@/lib/site"

/** 開発時のアクセスを計測に混ぜないよう、本番ビルドでのみ読み込む */
export const GoogleAnalytics = () =>
  process.env.NODE_ENV === "production" ? (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  ) : null
