import { articles } from '../articles'
import ArticlePageLayout from '../_components/ArticlePageLayout'

export const metadata = {
  title: 'La trampa de vivir en ciudades caras | Jubilación Tranquila',
  description:
    'Madrid, Barcelona, Valencia: vida cara + pensión baja = perder calidad de vida al jubilarte. La brecha puede ser de €1.200/mes.',
}

export default function Page() {
  const idx = articles.findIndex((a) => a.path === '/blog/trampa-ciudades-caras')
  const article = articles[idx]
  return (
    <ArticlePageLayout
      article={article}
      prevArticle={articles[idx - 1] ?? null}
      nextArticle={articles[idx + 1] ?? null}
    />
  )
}
