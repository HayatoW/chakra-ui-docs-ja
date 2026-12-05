const docsLinks: NavItem = {
  title: "ドキュメント",
  url: "docs",
  items: [
    {
      title: "はじめに",
      url: "get-started",
      items: [
        {
          title: "概要",
          items: [
            { title: "インストール", url: "installation" },
            { title: "移行", url: "migration" },
            { title: "CLI", url: "cli" },
            { title: "Figma", url: "figma" },
            { title: "コントリビューション", url: "contributing" },
            { title: "Playground", url: "/playground", external: true },
            {
              title: "変更履歴",
              url: "https://github.com/chakra-ui/chakra-ui/blob/main/.changelog/v3.mdx",
              external: true,
            },
          ],
        },
        {
          title: "エージェント向け AI",
          url: "ai",
          items: [
            { title: "MCP Server", url: "mcp-server" },
            { title: "LLMs.txt", url: "llms" },
            { title: "AI Skills", url: "skills" },
          ],
        },
        {
          title: "フレームワーク",
          url: "frameworks",
          items: [
            { title: "Next.js (App)", url: "next-app" },
            { title: "Next.js (Pages)", url: "next-pages" },
            { title: "Remix", url: "remix" },
            { title: "Storybook", url: "storybook" },
            { title: "TanStack Router", url: "tanstack-router" },
            { title: "Vite", url: "vite" },
          ],
        },
        {
          title: "環境",
          url: "environments",
          items: [
            { title: "Shadow DOM", url: "shadow-dom" },
            { title: "Iframe", url: "iframe" },
          ],
        },
      ],
    },

    {
      title: "コンポーネント",
      url: "components",
      items: [
        {
          title: "コンセプト",
          url: "concepts",
          items: [
            { title: "概要", url: "overview" },
            { title: "コンポジション", url: "composition" },
            { title: "アニメーション", url: "animation" },
            { title: "カラーモード", url: "color-mode" },
            { title: "サーバーコンポーネント", url: "server-components" },
            { title: "テスト", url: "testing" },
          ],
        },
        {
          title: "レイアウト",
          items: [
            { title: "Aspect Ratio", url: "aspect-ratio" },
            { title: "Bleed", url: "bleed" },
            { title: "Box", url: "box" },
            { title: "Center (Absolute)", url: "absolute-center" },
            { title: "Center", url: "center" },
            { title: "Container", url: "container" },
            { title: "Flex", url: "flex" },
            { title: "Float", url: "float" },
            { title: "Grid", url: "grid" },
            { title: "Group", url: "group" },
            { title: "Scroll Area", url: "scroll-area" },
            { title: "Separator", url: "separator" },
            { title: "SimpleGrid", url: "simple-grid" },
            { title: "Splitter", url: "splitter" },
            { title: "Stack", url: "stack" },
            { title: "Wrap", url: "wrap" },
          ],
        },
        {
          title: "タイポグラフィ",
          items: [
            { title: "Blockquote", url: "blockquote" },
            { title: "Code", url: "code" },
            { title: "Code Block", url: "code-block" },
            { title: "Em", url: "em" },
            { title: "Heading", url: "heading" },
            { title: "Highlight", url: "highlight" },
            { title: "Kbd", url: "kbd" },
            { title: "Link", url: "link" },
            { title: "Link Overlay", url: "link-overlay" },
            { title: "List", url: "list" },
            { title: "Mark", url: "mark" },
            { title: "Prose", url: "prose" },
            { title: "Rich Text Editor", url: "rich-text-editor" },
            { title: "Text", url: "text" },
          ],
        },
        {
          title: "ボタン",
          items: [
            { title: "Button", url: "button" },
            { title: "Close Button", url: "close-button" },
            { title: "Icon Button", url: "icon-button" },
            {
              title: "Download Trigger",
              url: "download-trigger",
            },
          ],
        },
        {
          title: "日付と時刻",
          items: [
            { title: "Date Input", url: "date-input" },
            { title: "Date Picker", url: "date-picker" },
            { title: "Calendar", url: "calendar" },
          ],
        },
        {
          title: "フォーム",
          items: [
            { title: "Checkbox", url: "checkbox" },
            { title: "Checkbox Card", url: "checkbox-card" },
            { title: "Color Picker", url: "color-picker" },
            { title: "Color Swatch", url: "color-swatch" },
            { title: "Editable", url: "editable" },
            { title: "Field", url: "field" },
            { title: "Fieldset", url: "fieldset" },
            { title: "File Upload", url: "file-upload" },
            { title: "Input", url: "input" },
            { title: "Number Input", url: "number-input" },
            { title: "Password Input", url: "password-input" },
            { title: "Pin Input", url: "pin-input" },
            { title: "Radio Card", url: "radio-card" },
            { title: "Radio", url: "radio" },
            { title: "Rating", url: "rating" },
            { title: "Segmented Control", url: "segmented-control" },
            { title: "Select (Native)", url: "native-select" },
            { title: "Switch", url: "switch" },
            { title: "Slider", url: "slider" },
            { title: "Textarea", url: "textarea" },
            { title: "Tags Input", url: "tags-input" },
          ],
        },
        {
          title: "コレクション",
          items: [
            { title: "Combobox", url: "combobox" },
            {
              title: "Command",
              url: "command",
              status: "new",
            },
            { title: "Listbox", url: "listbox" },
            { title: "Select", url: "select" },
            { title: "Tree View", url: "tree-view" },
          ],
        },
        {
          title: "オーバーレイ",
          items: [
            { title: "Action Bar", url: "action-bar" },
            { title: "Dialog", url: "dialog" },
            { title: "Drawer", url: "drawer" },
            { title: "Floating Panel", url: "floating-panel" },
            { title: "Hover Card", url: "hover-card" },
            { title: "Menu", url: "menu" },
            { title: "Overlay Manager", url: "overlay-manager" },
            { title: "Popover", url: "popover" },
            { title: "Toggle Tip", url: "toggle-tip" },
            { title: "Tooltip", url: "tooltip" },
          ],
        },
        {
          title: "ディスクロージャー",
          items: [
            { title: "Accordion", url: "accordion" },
            { title: "Breadcrumb", url: "breadcrumb" },
            { title: "Carousel", url: "carousel" },
            { title: "Collapsible", url: "collapsible" },
            { title: "Pagination", url: "pagination" },
            { title: "Steps", url: "steps" },
            { title: "Tabs", url: "tabs" },
          ],
        },
        {
          title: "フィードバック",
          items: [
            { title: "Alert", url: "alert" },
            { title: "Empty State", url: "empty-state" },
            { title: "Progress Circle", url: "progress-circle" },
            { title: "Progress", url: "progress" },
            { title: "Skeleton", url: "skeleton" },
            { title: "Spinner", url: "spinner" },
            { title: "Status", url: "status" },
            { title: "Toast", url: "toast" },
          ],
        },
        {
          title: "データ表示",
          items: [
            { title: "Avatar", url: "avatar" },
            { title: "Badge", url: "badge" },
            { title: "Card", url: "card" },
            { title: "Clipboard", url: "clipboard" },
            { title: "Image", url: "image" },
            { title: "Data List", url: "data-list" },
            { title: "Icon", url: "icon" },
            { title: "Marquee", url: "marquee" },
            { title: "QR Code", url: "qr-code" },
            { title: "Stat", url: "stat" },
            { title: "Table", url: "table" },
            { title: "Tag", url: "tag" },
            { title: "Timeline", url: "timeline" },
          ],
        },
        {
          title: "国際化",
          items: [
            { title: "LocaleProvider", url: "locale-provider" },
            { title: "FormatNumber", url: "format-number" },
            { title: "FormatByte", url: "format-byte" },
          ],
        },
        {
          title: "ユーティリティ",
          items: [
            { title: "Checkmark", url: "checkmark" },
            { title: "ClientOnly", url: "client-only" },
            { title: "EnvironmentProvider", url: "environment-provider" },
            { title: "For", url: "for" },
            { title: "Presence", url: "presence" },
            { title: "Portal", url: "portal" },
            { title: "Radiomark", url: "radiomark" },
            { title: "Show", url: "show" },
            { title: "Skip Nav", url: "skip-nav" },
            { title: "Visually Hidden", url: "visually-hidden" },
            { title: "Theme", url: "theme" },
          ],
        },
      ],
    },

    {
      title: "チャート",
      url: "charts",
      items: [
        {
          title: "概要",
          items: [
            { title: "インストール", url: "installation" },
            { title: "useChart", url: "use-chart" },
            { title: "Axis (X and Y)", url: "axes" },
            { title: "Cartesian Grid", url: "cartesian-grid" },
          ],
        },
        {
          title: "チャート",
          items: [
            { title: "Area Chart", url: "area-chart" },
            { title: "Bar Chart", url: "bar-chart" },
            { title: "Bar List", url: "bar-list" },
            { title: "Bar Segment", url: "bar-segment" },
            { title: "Donut Chart", url: "donut-chart" },
            { title: "Line Chart", url: "line-chart" },
            { title: "Pie Chart", url: "pie-chart" },
            { title: "Radar Chart", url: "radar-chart" },
            { title: "Scatter Chart", url: "scatter-chart" },
            { title: "Sparkline", url: "sparkline" },
          ],
        },
      ],
    },

    {
      title: "スタイリング",
      url: "styling",
      items: [
        {
          title: "コンセプト",
          items: [
            { title: "概要", url: "overview" },
            { title: "Chakra Factory", url: "chakra-factory" },
            { title: "レスポンシブデザイン", url: "responsive-design" },
            { title: "CSS 変数", url: "css-variables" },
            { title: "ダークモード", url: "dark-mode" },
            { title: "色の不透明度修飾子", url: "color-opacity-modifier" },
            { title: "条件付きスタイル", url: "conditional-styles" },
            { title: "仮想カラー", url: "virtual-color" },
            { title: "カスケードレイヤー", url: "cascade-layers" },
          ],
        },
        {
          title: "コンポジション",
          items: [
            { title: "テキストスタイル", url: "text-styles" },
            { title: "レイヤースタイル", url: "layer-styles" },
            { title: "アニメーションスタイル", url: "animation-styles" },
            { title: "フォーカスリング", url: "focus-ring" },
          ],
        },
        {
          title: "スタイル props",
          url: "style-props",
          items: [
            { title: "背景", url: "background" },
            { title: "ボーダー", url: "border" },
            { title: "表示", url: "display" },
            { title: "エフェクト", url: "effects" },
            { title: "フィルター", url: "filters" },
            { title: "Flex と Grid", url: "flex-and-grid" },
            { title: "インタラクティビティ", url: "interactivity" },
            { title: "レイアウト", url: "layout" },
            { title: "List", url: "list" },
            { title: "サイズ指定", url: "sizing" },
            { title: "スペーシング", url: "spacing" },
            { title: "SVG", url: "svg" },
            { title: "テーブル", url: "tables" },
            { title: "トランスフォーム", url: "transforms" },
            { title: "トランジション", url: "transitions" },
            { title: "タイポグラフィ", url: "typography" },
          ],
        },
      ],
    },

    {
      title: "テーマ",
      url: "theming",
      items: [
        {
          title: "コンセプト",
          items: [
            { title: "概要", url: "overview" },
            { title: "トークン", url: "tokens" },
            { title: "セマンティックトークン", url: "semantic-tokens" },
            { title: "レシピ", url: "recipes" },
            { title: "スロットレシピ", url: "slot-recipes" },
          ],
        },
        {
          title: "デザイントークン",
          items: [
            { title: "アニメーション", url: "animations" },
            { title: "アスペクト比", url: "aspect-ratios" },
            { title: "ブレークポイント", url: "breakpoints" },
            { title: "カラー", url: "colors" },
            { title: "カーソル", url: "cursors" },
            { title: "角丸", url: "radii" },
            { title: "シャドウ", url: "shadows" },
            { title: "サイズ", url: "sizes" },
            { title: "スペーシング", url: "spacing" },
            { title: "タイポグラフィ", url: "typography" },
            { title: "Z-Index", url: "z-index" },
          ],
        },
        {
          title: "コンポジション",
          items: [
            { title: "テキストスタイル", url: "text-styles" },
            { title: "レイヤースタイル", url: "layer-styles" },
          ],
        },
        {
          title: "カスタマイズ",
          url: "customization",
          items: [
            { title: "概要", url: "overview" },
            { title: "アニメーション", url: "animations" },
            { title: "ブレークポイント", url: "breakpoints" },
            { title: "カラー", url: "colors" },
            { title: "条件", url: "conditions" },
            { title: "CSS 変数", url: "css-variables" },
            { title: "グローバル CSS", url: "global-css" },
            { title: "レシピ", url: "recipes" },
            { title: "サイズ", url: "sizes" },
            { title: "スペーシング", url: "spacing" },
            { title: "ユーティリティ", url: "utilities" },
          ],
        },
      ],
    },
  ],
}

export const NAV_LINKS = [
  { title: "ドキュメント", url: "/docs/get-started/installation" },
  { title: "ショーケース", url: "/showcase" },
  { title: "スポットライト", url: "/shipped" },
  { title: "ブログ", url: "/blog" },
  { title: "ガイド", url: "/guides" },
]

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000"

export const docsConfig: DocsConfig = {
  storybookUrl: "https://storybook.chakra-ui.com",
  copyright:
    "原文 © {{date}} Chakra Systems Inc.（MIT License）。このサイトは非公式の日本語訳です。",
  title: "Chakra UI ドキュメント 日本語訳（非公式）",
  titleTemplate: "%s | Chakra UI 日本語訳（非公式）",
  description:
    "React アプリケーションのための、シンプルでモジュール式、アクセシブルな UI コンポーネント",
  url: siteUrl,
  originalUrl: "https://chakra-ui.com",
  xHandle: "@chakra-ui",
  repoUrl: "https://github.com/chakra-ui/chakra-ui",
  repoBranch: "main",
  editUrl:
    "https://github.com/HayatoW/chakra-ui-docs-ja/tree/main/apps/www/content",
  donationUrl: "https://opencollective.com/chakra-ui",
  navigation: [
    docsLinks,
    { title: "ショーケース", url: "showcase" },
    { title: "ブログ", url: "blog" },
    { title: "ガイド", url: "guides" },
  ],
  proUrl: "https://pro.chakra-ui.com?utm_source=chakra-ui.com",
}

interface DocsConfig {
  title: string
  titleTemplate: string
  description: string
  storybookUrl: string
  copyright: string
  url: string
  originalUrl: string
  repoUrl: string
  editUrl: string
  xHandle: string
  donationUrl: string
  navigation: NavItem[]
  repoBranch: string
  proUrl: string
}

export interface NavItem {
  title: string
  url?: string
  external?: boolean
  status?: string
  items?: NavItem[]
}

export interface FlattenNavItem extends Omit<NavItem, "items"> {}
