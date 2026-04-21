import { articles } from '../articles'
import ArticlePageLayout from '../_components/ArticlePageLayout'

export const metadata = {
  title: 'Por qué tu pensión bajará cada año (Factor de sostenibilidad) | Jubilación Tranquila',
  description:
    'El factor de sostenibilidad reduce automáticamente tu pensión -0.5% cada año. Lo que ves hoy no será lo mismo en 10 años.',
}

export default function Page() {
  const idx = articles.findIndex((a) => a.path === '/blog/factor-sostenibilidad')
  const article = articles[idx]
  return (
    <ArticlePageLayout
      article={article}
      prevArticle={articles[idx - 1] ?? null}
      nextArticle={articles[idx + 1] ?? null}
    />
  )
}
