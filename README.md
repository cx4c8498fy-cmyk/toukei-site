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
- `featured: true` の記事はトップページのおすすめ教材に新しい順で最大3本表示されます。`draft: true` の記事は公開対象から外れます。
- `related` に相手の記事の `section` と `id`（拡張子を除いたファイル名）を指定すると、相手側にも関連記事のリンクが表示されます。

理論解説は「概要」「重要公式」「導出・解説」「具体例」の順に書きます。演習は MDX で「問題文」「ヒント」「詳細解答」「解法のポイント」を書き、ヒントと詳細解答の内容を `Reveal` で囲みます。本文中の第2・第3レベルの見出しから目次が、関連記事の指定から関連問題・関連理論の欄が生成されます。インライン数式は `$...$`、別行立ての数式は `$$...$$` で記述します。

- [理論解説の記述例](src/content/theory/random-variable-transformation.md)
- [演習問題と折りたたみの記述例](src/content/exercises/transformation-practice.mdx)

過去問解説には科目・問題番号を明記し、独自解答、難易度を判断した理由、出題範囲や傾向を記載します。公開記事のある年度から年度別一覧を生成します。各カテゴリの一覧、分野・難易度別の一覧、サイトマップもビルド時に再生成されます。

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
