import { docs } from ".velite"

const getStarted = docs
  .filter((page) => page.category.startsWith("docs/get-started"))
  .map((page) => ({
    label: page.title,
    value: page.slug,
    description: page.description,
    category: "はじめに",
  }))

const styling = docs
  .filter((page) => page.category.startsWith("docs/styling"))
  .map((page) => ({
    label: page.title,
    value: page.slug,
    description: page.description,
    category: "スタイリング",
  }))

const theming = docs
  .filter((page) => page.category.startsWith("docs/theming"))
  .map((page) => ({
    label: page.title,
    value: page.slug,
    description: page.description,
    category: "テーマ",
  }))

const components = docs
  .filter((page) => page.category.startsWith("docs/components"))
  .map((page) => ({
    label: page.title,
    value: page.slug,
    description: page.description,
    category: "コンポーネント",
  }))

const charts = docs
  .filter((page) => page.category.startsWith("docs/charts"))
  .map((page) => ({
    label: page.slug === "docs/charts/installation" ? "はじめに" : page.title,
    value: page.slug,
    description: page.description,
    category: "チャート",
  }))

export const data = { getStarted, styling, theming, components, charts }
