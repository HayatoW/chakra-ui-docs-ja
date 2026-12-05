# 翻訳ガイド

このリポジトリは [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui)
の履歴を取り込んだもので、
`apps/www`（[chakra-ui.com](https://chakra-ui.com)）のドキュメントとガイドを日本語に翻訳した非公式サイトです。本家の更新は
`upstream` リモートから取り込みます。

## 翻訳する範囲

- `apps/www/content/docs/**/*.mdx` と `apps/www/content/guides/**/*.mdx`
  の本文、frontmatter の `description`
- frontmatter の `title`（下の「ページタイトル」を参照）
- `apps/www/docs.config.ts` のナビゲーションの `title`
- `apps/www/content/guides.json` の `title` と `description`
- MDX コンポーネントの表示用文字列（`:::card-group` 内の `title` /
  `description`、`:::note` などの本文、`<Iframe title="...">` など）

`content/blog`、`content/shipped`、トップページ、ショーケースは翻訳の対象外で、英語のまま残します。

## 翻訳しないもの

- コードブロック、インラインコード、props 名、トークン名、コマンド、ファイルパス、URL
- frontmatter のキー名、`links`・`status`・`collection`・`publishedAt` などの値
- `<ExampleTabs name="..." />`、`<PropTable component="..." />`
  などのコンポーネント名と props の値
- `:::steps`、`:::note`、`:::code-group` などのディレクティブ名
- 固有名詞（Chakra UI、Ark UI、Panda CSS、Next.js、React、Emotion、Figma など）
- コンポーネント名（Button、Dialog など）

## ページタイトル

- コンポーネントとチャートのページ（`docs/components/*`、`docs/charts/*`）の
  `title` はコンポーネント名なので英語のまま残します。
- それ以外のページの `title` は、`apps/www/docs.config.ts`
  のナビゲーションにある同じページの `title` と揃えます。
- ガイド（`content/guides`）の `title` は訳します。

## 見出しのアンカー

英語の見出しから作られる ID を残すため、見出しの末尾には `{/* #id */}`
が付いています。 **このコメントは消さず、そのまま残してください。**

```mdx
## Usage {/* #usage */}
```

は次のように訳します。

```mdx
## 使い方 {/* #usage */}
```

本家から取り込んだ新しい見出しには、訳す前に次のコマンドでコメントを付けます（`apps/www`
で実行）。

```sh
pnpm tsx scripts/annotate-heading-ids.ts content/docs/path/to/page.mdx
```

## 文体

- です・ます調で書きます。
- 全角文字と半角英数字の間には半角スペースを入れます（例: 「Chakra
  UI の設定」）。
- 句読点は「、」「。」を使います。
- 原文の意味を変えずに、自然な日本語にします。段落や箇条書きの構成は原文に合わせます。
- 日本語に隣接する強調は `_強調_` ではなく `*強調*` / `**強調**` で書きます（`_`
  は前後が日本語だと強調として解釈されません）。
- 原文は 80 桁で折り返されています。日本語では文の途中で改行すると余分な空白が入るので、1 つの段落は 1 行で書きます。
  （`.prettierrc` で、この範囲の MDX は `proseWrap: preserve` にしてあります。）

## よく使う訳語

| 英語                      | 訳語                                |
| ------------------------- | ----------------------------------- |
| Usage                     | 使い方                              |
| Examples                  | 例                                  |
| Props                     | Props                               |
| Setup / Installation      | セットアップ / インストール         |
| Anatomy                   | 構成                                |
| Guides                    | ガイド                              |
| Explorer                  | エクスプローラー                    |
| component                 | コンポーネント                      |
| prop / props              | prop / props                        |
| style props               | スタイル props                      |
| recipe / slot recipe      | レシピ / スロットレシピ             |
| token / semantic token    | トークン / セマンティックトークン   |
| theme / theming           | テーマ                              |
| color mode / dark mode    | カラーモード / ダークモード         |
| color palette             | カラーパレット                      |
| variant                   | バリアント                          |
| snippet                   | スニペット                          |
| composition               | コンポジション                      |
| controlled / uncontrolled | 制御 / 非制御                       |
| trigger                   | トリガー                            |
| overlay                   | オーバーレイ                        |
| breakpoint                | ブレークポイント                    |
| responsive                | レスポンシブ                        |
| accessibility             | アクセシビリティ                    |
| provider                  | プロバイダー                        |
| layer style / text style  | レイヤースタイル / テキストスタイル |
| migration                 | 移行                                |

## 本家の更新の取り込み

1. `git fetch upstream`
   のあと、`git merge-base HEAD upstream/main`（前回取り込んだコミット、以下
   `OLD`）と `upstream/main` が同じなら、取り込むものはありません。
2. `main` から新しいブランチを作り、`git merge upstream/main` を実行します。
3. 本家で変わったファイルを
   `git diff --name-status OLD upstream/main -- apps/www`
   で確認し、次のように扱います。
   - `content/docs`・`content/guides` の MDX と `docs.config.ts`:
     `git diff OLD upstream/main -- <file>`
     で英語の差分を確認し、同じ変更を日本語版に反映します。変わっていない段落の訳は変えません。
   - 新しく追加されたページ: `scripts/annotate-heading-ids.ts`
     で見出し ID を付けてから、全文を訳します。既存のページに追加された見出しも同じです。
   - 削除・移動されたページ: 本家に合わせます。
   - それ以外（`packages/` や `apps/www`
     のコード）: 本家の変更を取り込みます。このリポジトリで変えた箇所（日本語の UI 文字列、非公式訳の表示、サイト URL、見出し ID の仕組み、`.github/workflows`
     の条件）は残します。
4. 本文中の英語が残っていないこと、見出しの `{/* #id */}`
   が消えていないことを確認します。
5. 下の「確認」を実行します。

## 確認

```sh
cd apps/www
pnpm tsx scripts/check-translation.ts <原文のコミット> [file.mdx ...]
pnpm build
```

`check-translation.ts` は、見出し ID・コードブロック・`<ExampleTabs>` などのタグが原文（指定したコミット）と一致するかを確認します。
