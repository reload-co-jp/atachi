# atachi（アタチ）

**あった地を、歩こう。** いまの街並みがかつてどんな土地だったのかを、歴史と地図でたどるメディアです。

公開先： https://atachi.reload.co.jp

## 技術構成

- Next.js 16（App Router、静的書き出し）／ React 19 ／ TypeScript
- Panda CSS（ビルド時に CSS を生成する CSS-in-JS）
- JSON + MDX（データベースなし）。zod で形式を、`lib/integrity.ts` で参照関係を検証
- Leaflet ＋ 国土地理院の地理院タイル（標準地図・年代別の空中写真）

## 開発

```bash
pnpm install
pnpm dev
```

| コマンド         | 内容                                          |
| ---------------- | --------------------------------------------- |
| `pnpm dev`       | 開発サーバー                                  |
| `pnpm build`     | `out/` に静的サイトを書き出す（データも検証） |
| `pnpm test`      | データの整合性と、検索・距離計算などのテスト  |
| `pnpm typecheck` | 型チェック                                    |
| `pnpm lint`      | ESLint                                        |
| `pnpm format`    | Prettier                                      |

`styled-system/` は Panda CSS の生成物で、`pnpm install` のときに作られます。`panda.config.ts` を変えたら `pnpm panda codegen` を実行してください。

## ディレクトリ

```
app/          ページ
components/   表示部品
lib/          データの読み込み・検証・検索
content/      掲載データ（下記）
public/images 掲載写真
```

## 跡地を追加する

`content/spots/<slug>/` に次の6ファイルを置くと、一覧・地図・地域・テーマ・サイトマップに自動で載ります。項目の定義は `lib/schema.ts` にあります。

| ファイル                                     | 内容                                                                 |
| -------------------------------------------- | -------------------------------------------------------------------- |
| `spot.json`                                  | 基本情報、位置、分類、比較に使う空中写真、関連する跡地               |
| `histories.json`                             | 土地の変遷。年代順に並べる                                           |
| `field-points.json`                          | 現地の見どころ。`visible`（見られる）と `record`（資料のみ）を分ける |
| `before.mdx` `location.mdx` `transition.mdx` | 本文「何があったのか」「なぜここに」「なぜ現在の姿に」               |

出典は `sources.json`、写真は `images.json`、地域・テーマ・コースは `regions.json`・`categories.json`・`routes.json` に登録します。

複数の跡地を一つの切り口でまとめた特集は `guides.json` に登録すると、`/guides/<slug>/` に載ります。書く事実は、各跡地の記事で出典を示しているものに限ります。

本文では次の部品が使えます。

```mdx
文章。<Cite ids="source-a source-b" />

<Note level="hypothesis">

断定できないこと。level は confirmed / supported / hypothesis / interpretation

</Note>

<Photo id="image-id" />
```

### 編集の決まり

- 事実、複数資料の支持、有力な仮説、編集者の解釈を区別する。資料が食い違うときは、どう違うかを書く
- 年代が確定できないときは `startYear` / `endYear` を `null` にし、`period` に幅のある表現を書く
- 新旧の敷地が一致しないときは `extentNote` に範囲を書く
- 現地で確認したら `checkedAt` に日付を入れる。確認していなければ `null` のままにする
- 写真は再利用が認められたものだけを `public/images/` に置き、出典・撮影者・ライセンス・加工内容を記録する。外部の画像を直接読み込まない
- `id` と `slug` は公開後に変えない

## 公開

`main` への push で GitHub Pages に配信されます。独自ドメインを使うため、初回だけ次の設定が必要です。

1. リポジトリの Settings → Pages で、Source を「GitHub Actions」、Custom domain を `atachi.reload.co.jp` にする
2. DNS に `atachi` の CNAME レコード（`reload-co-jp.github.io`）を追加する

サイトは独自ドメインの直下に置く前提です。`https://reload-co-jp.github.io/atachi/` では CSS などを読み込めません。
