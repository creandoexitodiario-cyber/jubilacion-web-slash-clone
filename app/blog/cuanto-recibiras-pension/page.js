import { articles } from '../articles'
import ArticlePageLayout from '../_components/ArticlePageLayout'

export const metadata = {
  title: '¿Cuánto recibirás REALMENTE de pensión? | Jubilación Tranquila',
  description:
    'Descubre la verdad que el sistema no quiere que sepas. La tasa de reemplazo real es mucho menor de lo que crees. Números exactos para 2024.',
}

export default function Page() {
  const idx = articles.findIndex((a) => a.path === '/blog/cuanto-recibiras-pension')
  const article = articles[idx]
  return (
    <ArticlePageLayout
      article={article}
      prevArticle={articles[idx - 1] ?? null}
      nextArticle={articles[idx + 1] ?? null}
    />
  )
}
