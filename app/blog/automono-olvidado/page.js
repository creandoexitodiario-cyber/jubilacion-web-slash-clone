import { articles } from '../articles'
import ArticlePageLayout from '../_components/ArticlePageLayout'

export const metadata = {
  title: 'El autónomo olvidado: la injusticia que nadie habla | Jubilación Tranquila',
  description:
    'Cotizan más, reciben menos. Los autónomos enfrentan una realidad brutal: trabajar 40 años para vivir con €700/mes.',
}

export default function Page() {
  const idx = articles.findIndex((a) => a.path === '/blog/automono-olvidado')
  const article = articles[idx]
  return (
    <ArticlePageLayout
      article={article}
      prevArticle={articles[idx - 1] ?? null}
      nextArticle={articles[idx + 1] ?? null}
    />
  )
}
