# KOYO | 統計検定教材

統計検定1級向けの無料学習サイトです。Astro と TypeScript で静的 HTML を生成し、Markdown／MDX に書いた LaTeX を KaTeX でビルド時に描画します。

## ローカルで確認する

Node.js のバージョンは `.node-version` を参照してください。

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

`npm run build` は公開用ファイルを `dist/` に生成します。

## 教材を追加する

`src/content/` の該当フォルダに `.md` または `.mdx` を置きます。ファイル名は小文字の英数字とハイフンで付けます。同じフォルダ内では拡張子にかかわらずファイル名を重複させないでください。ファイル名が記事 URL の末尾になります。

| フォルダ | 共通項目に加えて必要な項目 |
| --- | --- |
| `theory/` | `topic` |
| `exercises/` | `topic`、`level` |
| `past-exams/` | `year`（西暦4桁）、`subject`、`level`。必要に応じて `topic` |

- 共通の必須項目は `title`、`description`、`publishedDate` です。日付は `'YYYY-MM-DD'` 形式で書きます。改訂時は `updatedDate` を追加できます。
- `topic` は `probability`、`estimation`、`testing`、`regression`、`multivariate`、`other` から選びます。
- `level` は `basic`（基礎）、`standard`（標準）、`advanced`（発展）から選びます。
- `subject` は `統計数理`、`統計応用（人文科学）`、`統計応用（社会科学）`、`統計応用（理工学）`、`統計応用（医薬生物学）` から選びます。
- `tags: [変数変換, ヤコビアン]` のように、記事の用語や手法をタグに指定できます。
- `featured: true` の記事はトップページのおすすめ教材に新しい順で最大3本表示されます。`draft: true` の記事は公開対象から外れます。
- 関連記事は、`related` で明示した記事を優先し、共通タグや分野が一致する記事で補います。演習と過去問解説には関連理論を表示します。明示する場合は相手の記事の `section` と `id`（拡張子を除いたファイル名）を指定します。

理論解説は「概要」「重要公式」「導出・解説」「具体例」の順に書きます。演習は問題ごとに1ファイルを作成し、「問題文」「ヒント」「詳細解答」「解法のポイント」を書きます。本文中の第2・第3レベルの見出しから目次を生成します。インライン数式は `$...$`、別行立ての数式は `$$...$$` で記述します。

- [理論解説の記述例](src/content/theory/random-variable-transformation.md)
- [MDX の `Reveal` を使った記述例](src/content/exercises/transformation-practice.mdx)

Markdown・MDX のどちらでも、次の形式でヒントと解答を折りたためます。ブロック内に数式、表、図を記述できます。

```md
## ヒント

:::hint
確認済みのヒントをここに記載します。
:::

## 詳細解答

:::solution
確認済みの解答をここに記載します。
:::
```

過去問解説には科目・問題番号を明記し、独自解答、難易度を判断した理由、出題範囲や傾向を記載します。公開記事のある年度から年度別一覧を生成します。公開する問題はそれぞれ個別の URL と canonical を持つ静的 HTML になり、各一覧とサイトマップにも反映されます。

### 元のPDFを添付する

掲載できる PDF を `src/materials/` に置き、記事に `pdf: variable-transformation.pdf` のようにファイル名を指定します。ファイル名には小文字の英数字とハイフンを使います。公開記事が参照する PDF が `/pdf/` 配下に出力され、記事本文の下にリンクが表示されます。

### note・Word 原稿から移植する

1. note の公開部分と手元の Word 原稿を照合し、公開できる問題文・解答・図を確認します。全文を確認できない教材は保留します。 [元の note](https://note.com/world_statistics)
2. 確認済みの原稿を問題ごとのファイルに転記します。数式は LaTeX に、図は内容を説明する代替テキスト付き画像にします。
3. 原稿と照合し、数式の前提、途中式と結論を確認します。`npm run check` と `npm run build` で構成と数式の構文を確認し、生成された記事で表示を確認します。

この GitHub リポジトリは公開されています。有料・未公開の原稿と添付資料は手元で管理してください。`draft: true` はサイトへの出力を止める設定です。

## 一問一答を追加する

`src/content/quiz/` に分野ごとの Markdown を置きます。先頭に `title`、`description`、表示順の `order` を設定します。問題は `:::question[問題文]` で始め、答えを書いた後に `:::` で閉じます。問題文と答えに LaTeX を使えます。分野一覧、件数、サイトマップはビルド時に更新されます。

## Cloudflare Pages への公開

Cloudflare ダッシュボードの **Workers & Pages** から **Pages** を選択し、**Connect to Git** で [対象の GitHub リポジトリ](https://github.com/cx4c8498fy-cmyk/toukei-site) を接続します。プロジェクトを作成すると、以降は `main` への push で本番が再ビルドされます。

| 設定 | 値 |
| --- | --- |
| プロジェクト名 | `toukei-site` |
| 本番ブランチ | `main` |
| フレームワーク | Astro |
| ビルドコマンド | `npm run build` |
| 出力ディレクトリ | `dist` |
| ルートディレクトリ | リポジトリのルート |

Cloudflare Pages の標準ドメインを使う場合、ビルド環境の `CF_PAGES_URL` から本番オリジンを設定します。独自ドメインを使う場合は、本番 URL をビルド変数 `SITE_URL` に設定してください。canonical、OGP、`sitemap.xml`、`robots.txt` がその URL で統一されます。ローカルで確認する場合は `.env.example` を `.env` にコピーして編集できます。

- [Cloudflare Pages の Git 連携手順](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cloudflare Pages の Astro 設定](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)

## お問い合わせと広告設定

お問い合わせは対象リポジトリの GitHub Issues を案内しています。連絡先を変更するときは、問い合わせページとプライバシーポリシーを併せて更新してください。

AdSense を導入するときは、共通レイアウトの `<head>` がサイト共通タグの設定箇所です。本文の広告枠は、記事レイアウトの本文や関連記事の後ろに配置できます。導入時にプライバシーポリシーと必要な同意管理も更新してください。
