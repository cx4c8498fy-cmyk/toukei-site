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
- [演習の記述例](src/content/exercises/transformation-independence.md)

問題文と解答・解説は常体で書きます。ヒントは敬体も使えます。解答は小問ごとに分け、採点に必要な根拠や途中式を示します。検算や発展事項は `:::supplement`、別の解法は `:::alternative` で囲みます。解答の中にこれらの枠を入れるときは、外側を `::::solution` と `::::` で囲みます。[補足・別解の記述例](src/content/exercises/uniform-order-statistics.md)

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

正式 URL は `https://toukei-study.com/` です。`src/lib/site.ts` の `siteUrl` を Astro と旧 URL の転送で共有し、canonical、OGP、サイトマップ、robots.txt、記事とパンくずリストの構造化データを同じドメインで生成します。

- [Cloudflare Pages の Git 連携手順](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cloudflare Pages の Astro 設定](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)

### 独自ドメインを有効にする

1. Pages プロジェクトと同じ Cloudflare アカウントの **Domains** に `toukei-study.com` があることを確認します。未追加なら追加し、Cloudflare が指定したネームサーバーをドメイン登録先で設定します。既存の DNS レコードがある場合は切り替え前に引き継ぎます。
2. **Workers & Pages → toukei-site → Custom domains → Set up a domain** を開き、`toukei-study.com` を入力して追加します。提示された DNS 設定を確定し、カスタムドメインのステータスが **Active** になるまで待ちます。
3. [トップページ](https://toukei-study.com/)、[一問一答](https://toukei-study.com/quiz/)、[サイトマップ](https://toukei-study.com/sitemap.xml) が HTTPS で取得できることを確認します。

[Cloudflare Pages のカスタムドメイン設定](https://developers.cloudflare.com/pages/configuration/custom-domains/)

### 旧 URL から 301 で転送する

`functions/_middleware.js` は Cloudflare Pages へのデプロイ時に組み込まれます。`toukei-site.pages.dev` へのアクセスを、パスとクエリを保ったまま正式 URL へ 301 転送します。正式ドメインとプレビューには通常どおりページを配信します。

```sh
curl -I 'https://toukei-site.pages.dev/quiz/distributions/?ref=migration'
```

期待する応答は `301` で、`Location` は `https://toukei-study.com/quiz/distributions/?ref=migration` です。

このミドルウェアを通過するリクエストは Workers の使用枠に計上されます。 [Pages Functions の利用枠](https://developers.cloudflare.com/pages/functions/pricing/)

### Google Search Console に登録する

1. [Google Search Console](https://search.google.com/search-console/) のプロパティ選択から **プロパティを追加 → ドメイン** を選び、`toukei-study.com` を入力します。
2. Search Console が発行した確認用 TXT の値をコピーします。Cloudflare の **toukei-study.com → DNS → Records → Add record** で、種類を **TXT**、名前を `@`、内容を発行された値にして保存します。Search Console に戻って **確認** を押し、所有権確認用の TXT は保存したままにします。
3. 新しいプロパティの **サイトマップ** から `https://toukei-study.com/sitemap.xml` を送信し、取得結果を確認します。**URL 検査** でトップページと代表的な教材ページも確認できます。
4. 新旧両方のプロパティの所有権を同じ Google アカウントで確認済みなら、301 を確認してから、旧プロパティの **設定 → アドレス変更** で新ドメインを選びます。

[ドメインの所有権確認](https://support.google.com/webmasters/answer/9008080?hl=ja) · [サイトマップの送信](https://support.google.com/webmasters/answer/7451001?hl=ja) · [アドレス変更](https://support.google.com/webmasters/answer/9370220?hl=ja)

## お問い合わせと AdSense

お問い合わせには GitHub Issues と note のクリエイター向けお問い合わせを案内しています。連絡先を変更するときは、問い合わせページとプライバシーポリシーを併せて更新してください。

AdSense の **サイト** に `toukei-study.com` を追加して所有権を確認します。パブリッシャーIDを変更する場合は、`src/layouts/Base.astro` の確認用メタタグと `public/ads.txt` を併せて更新します。 [AdSense のサイト接続手順](https://support.google.com/adsense/answer/7584263?hl=ja) · [ads.txt に関するガイド](https://support.google.com/adsense/answer/12171612?hl=ja)

広告を配信する際は、内容がある教材ページを対象にし、404 や記事未掲載の一覧は配信対象から除外します。また、EEA・英国・スイス向けにパーソナライズ広告を配信する場合は、Google 認定の CMP を設定します。 [掲載先のポリシー](https://support.google.com/publisherpolicies/answer/11112688?hl=en) · [同意管理の要件](https://support.google.com/adsense/answer/13554116?hl=ja)
