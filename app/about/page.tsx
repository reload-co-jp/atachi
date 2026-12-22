import type { Metadata } from "next"
import { css, cx } from "@/styled-system/css"
import { CertaintyTag } from "@/components/article"
import { PageHead, container, textLink } from "@/components/ui"
import type { Certainty } from "@/lib/schema"
import { GSI_LIST_URL } from "@/lib/tiles"

export const metadata: Metadata = {
  title: "atachiについて・編集方針",
  description:
    "atachi（アタチ）の考え方と、跡地を調べるときの編集方針。情報の確からしさの区分、地図と写真の出典について。",
}

const LEVELS: { level: Certainty; text: string }[] = [
  {
    level: "confirmed",
    text: "自治体、施設、博物館など、その事実に責任を持つ立場の資料で確かめられたこと。",
  },
  {
    level: "supported",
    text: "複数の資料が同じ内容を伝えているものの、細部に食い違いが残ること。食い違いは本文に書きます。",
  },
  {
    level: "hypothesis",
    text: "有力な説明として知られているものの、直接の記録を確かめられていないこと。",
  },
  {
    level: "interpretation",
    text: "資料や地図、空中写真をもとに、編集部が読み取ったこと。",
  },
]

const sectionClass = css({
  maxW: "read",
  mt: "56px",
  "& h2": { fontSize: "26px", mb: "16px" },
  "& p + p": { mt: "16px" },
})

const Page = () => (
  <>
    <PageHead title="atachiについて">
      <p>
        いま私たちが見ている街は、かつて別の場所だった。atachi（アタチ）は、「跡地」を入口に、土地の移り変わりを調べ、歩くためのメディアです。
      </p>
    </PageHead>
    <div className={container}>
      <section className={cx(sectionClass, css({ mt: "0" }))}>
        <h2>現在から、過去へ</h2>
        <p>
          記事はどれも、いまの姿から始まります。よく知っている駅前や公園に、かつて何があったのか。なぜそこにあり、なぜなくなったのか。順にさかのぼると、一つの土地の話が、街や産業、交通の歴史につながっていきます。
        </p>
        <p>
          読み終えたら、ぜひ現地へ。残っている碑や石垣、道の曲がり方から、昔の輪郭を探せるように、見どころを地図に載せています。
        </p>
      </section>

      <section className={sectionClass}>
        <h2>情報の確からしさ</h2>
        <p>
          土地の歴史には、はっきりしないことがたくさんあります。atachiは、わからないことを断定せず、次の四つに分けて示します。
        </p>
        <dl className={css({ mt: "24px" })}>
          {LEVELS.map(({ level, text }) => (
            <div
              key={level}
              className={css({
                py: "16px",
                borderTop: "1px solid token(colors.line)",
              })}
            >
              <dt>
                <CertaintyTag level={level} />
              </dt>
              <dd className={css({ mt: "6px" })}>{text}</dd>
            </div>
          ))}
        </dl>
        <p>
          年代が確定できないときは「1908年頃」のように幅を持たせ、無理に一つの年に決めません。元の施設と現在の施設の敷地が一致しないときは、その範囲も記します。
        </p>
      </section>

      <section className={sectionClass}>
        <h2>出典について</h2>
        <p>
          各記事の終わりに、参考にした資料と、その資料をどの部分に使ったかを載せています。自治体や施設の公式資料を優先し、報道や百科事典は、公式資料で補えない部分に使っています。
        </p>
      </section>

      <section className={sectionClass}>
        <h2>現地の情報について</h2>
        <p>
          見どころには「現地で見られるもの」と「資料でしか確認できないもの」の区別をつけています。編集部が現地で確かめたものには確認日を記し、まだの場合もそのことを明記します。位置がおおよそのものは、その旨を示しています。
        </p>
        <p>
          工事などで見られなくなっていることがあります。私有地や立入禁止の場所には入らず、施設の案内に従ってください。
        </p>
      </section>

      <section className={sectionClass}>
        <h2>地図と写真</h2>
        <p>
          地図と空中写真は、
          <a href={GSI_LIST_URL} className={textLink}>
            国土地理院の地理院タイル
          </a>
          を使用しています。過去の空中写真は、年代によって撮影範囲や精度が異なり、現在の写真と位置が少しずれることがあります。
        </p>
        <p>
          記事中の写真は、再利用が認められたものだけを使い、撮影者、撮影時期、ライセンス、加工の内容を一枚ごとに記しています。
        </p>
        <p>
          地図の「現在地」は、端末の中だけで距離の計算に使います。位置情報をatachiが保存したり、送信したりすることはありません。
        </p>
      </section>
    </div>
  </>
)

export default Page
