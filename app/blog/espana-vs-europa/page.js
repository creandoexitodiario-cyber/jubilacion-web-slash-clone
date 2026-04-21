import { articles } from '../articles'
import ArticlePageLayout from '../_components/ArticlePageLayout'

export const metadata = {
  title: 'España vs Europa: Por qué otros países no sufren esto | Jubilación Tranquila',
  description:
    'Mientras en España dependemos de pensiones débiles, otros países tienen fondos privados obligatorios.',
}

export default function Page() {
  const idx = articles.findIndex((a) => a.path === '/blog/espana-vs-europa')
  const article = articles[idx]
  return (
    <ArticlePageLayout
      article={article}
      prevArticle={articles[idx - 1] ?? null}
      nextArticle={articles[idx + 1] ?? null}
    />
  )
}
