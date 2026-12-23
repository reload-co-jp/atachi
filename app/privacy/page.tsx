import type { Metadata } from "next"
import { css, cx } from "@/styled-system/css"
import { PageHead, container, textLink } from "@/components/ui"

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description:
    "atachi（アタチ）でのアクセス解析、広告配信、Cookie、位置情報の取り扱いについて。",
}

const sectionClass = css({
  maxW: "read",
  mt: "56px",
  "& h2": { fontSize: "26px", mb: "16px" },
  "& p + p": { mt: "16px" },
})

const Page = () => (
  <>
    <PageHead title="プライバシーポリシー">
      <p>
        atachi（アタチ）を利用するときに、どのような情報が、何のために使われるのかを説明します。
      </p>
    </PageHead>
    <div className={container}>
      <section className={cx(sectionClass, css({ mt: "0" }))}>
        <h2>アクセス解析</h2>
        <p>
          サイトの利用状況を知り、内容を改善するために、Googleのアクセス解析サービス「Google
          Analytics」を使用しています。Google
          AnalyticsはCookieなどを使い、閲覧したページのURL（跡地一覧の検索語や絞り込み条件を含みます）、参照元、利用環境、おおよその地域などの情報を収集し、Googleに送信します。
        </p>
        <p>
          収集を望まない場合は、ブラウザの設定でCookieを無効にするか、
          <a
            href="https://tools.google.com/dlpage/gaoptout?hl=ja"
            className={textLink}
          >
            Google Analytics オプトアウト アドオン
          </a>
          を利用してください。
        </p>
      </section>

      <section className={sectionClass}>
        <h2>広告の配信</h2>
        <p>
          第三者配信の広告サービス「Google
          AdSense」を使用しています。Googleなどの第三者配信事業者は、Cookieを使用して、このサイトや他のサイトへの過去のアクセス情報に基づいた広告を配信することがあります。また、広告の配信や効果の測定のために、IPアドレスなどの情報を収集することがあります。
        </p>
        <p>
          興味や関心に合わせたパーソナライズ広告は、
          <a href="https://adssettings.google.com/" className={textLink}>
            Googleの広告設定
          </a>
          で無効にできます。Google以外の第三者配信事業者のCookieは、
          <a href="https://www.aboutads.info/choices/" className={textLink}>
            aboutads.info
          </a>
          で無効にできるものがあります。
        </p>
      </section>

      <section className={sectionClass}>
        <h2>Googleによる情報の利用</h2>
        <p>
          収集された情報は、Googleのプライバシーポリシーに基づいて管理されます。詳しくは「
          <a
            href="https://policies.google.com/technologies/partner-sites?hl=ja"
            className={textLink}
          >
            Googleのサービスを使用するサイトやアプリから収集した情報のGoogleによる使用
          </a>
          」をご覧ください。
        </p>
      </section>

      <section className={sectionClass}>
        <h2>位置情報</h2>
        <p>
          地図の「現在地」は、ブラウザで許可したときだけ取得し、端末の中で距離の計算と地図の表示に使います。取得した座標をatachiが保存したり、送信したりすることはありません。ただし、現在地の周辺を表示するために、その範囲の地図画像を国土地理院のサーバーから読み込みます。
        </p>
      </section>

      <section className={sectionClass}>
        <h2>このポリシーの変更</h2>
        <p>内容を見直したときは、このページでお知らせします。</p>
        <p>制定日：2026年12月23日</p>
      </section>
    </div>
  </>
)

export default Page
