import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const categoryStyle = {
  Realidad:    { bg: 'bg-[#2B7A78]/10', text: 'text-[#2B7A78]',  border: 'border-[#2B7A78]/20' },
  Problema:    { bg: 'bg-[#1F4F5C]/10', text: 'text-[#1F4F5C]',  border: 'border-[#1F4F5C]/20' },
  Alternativa: { bg: 'bg-[#7CC8A0]/15', text: 'text-[#2B7A78]',  border: 'border-[#7CC8A0]/30' },
}

/** Renders bold (**text**) and line-level bullets (- text) inside a paragraph block */
function RichParagraph({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-[#2C3E50]">
              {part.slice(2, -2)}
            </strong>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

/** Splits section content by double-newlines and renders each block */
function SectionContent({ content }) {
  return (
    <div className="space-y-4">
      {content.split('\n\n').map((block, i) => {
        const lines = block.split('\n')

        // Block that starts with bullet lines
        if (lines.some((l) => l.startsWith('- '))) {
          return (
            <div key={i} className="space-y-1.5">
              {lines.map((line, j) => {
                if (line.startsWith('- ')) {
                  return (
                    <div key={j} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7CC8A0] flex-shrink-0" />
                      <p className="text-[#2C3E50]/75 text-base md:text-[17px] leading-relaxed">
                        <RichParagraph text={line.slice(2)} />
                      </p>
                    </div>
                  )
                }
                if (line.trim() === '') return null
                return (
                  <p key={j} className="text-[#2C3E50]/75 text-base md:text-[17px] leading-relaxed">
                    <RichParagraph text={line} />
                  </p>
                )
              })}
            </div>
          )
        }

        return (
          <p key={i} className="text-[#2C3E50]/75 text-base md:text-[17px] leading-relaxed">
            <RichParagraph text={block} />
          </p>
        )
      })}
    </div>
  )
}

export default function ArticlePageLayout({ article, prevArticle, nextArticle }) {
  const c = categoryStyle[article.category] ?? categoryStyle.Realidad

  return (
    <div className="min-h-screen bg-[#F5F7F6] flex flex-col">
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <header className="gradient-hero pt-24 pb-14">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-white/40 text-sm mb-6">
            <Link href="/" className="hover:text-[#7CC8A0] transition-colors">Inicio</Link>
            <span>/</span>
            <Link href="/#blog" className="hover:text-[#7CC8A0] transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-white/60 truncate max-w-[200px]">{article.title}</span>
          </nav>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${c.bg} ${c.text} ${c.border}`}>
              {article.category}
            </span>
            <span className="text-white/40 text-sm flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {article.readTime} de lectura
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-tight mb-6">
            {article.title}
          </h1>

          {/* Intro */}
          <p className="text-white/60 text-lg md:text-xl italic leading-relaxed">
            {article.intro}
          </p>
        </div>
      </header>

      {/* ── Body ─────────────────────────────────────────────────── */}
      <main className="flex-1">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 py-12 md:py-16">

          {/* Sections */}
          {article.sections.map((section, i) => (
            <section key={i} className="mb-10 md:mb-14">
              {/* Number + heading */}
              <div className="flex items-center gap-3 mb-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#2B7A78]/10 border border-[#2B7A78]/20 flex items-center justify-center text-[#2B7A78] text-sm font-bold">
                  {i + 1}
                </span>
                <h2 className="text-xl md:text-2xl font-bold text-[#2C3E50] leading-snug">
                  {section.title}
                </h2>
              </div>

              {/* Gradient rule */}
              <div className="h-px bg-gradient-to-r from-[#2B7A78]/25 via-[#7CC8A0]/15 to-transparent mb-5 ml-11" />

              {/* Content */}
              <div className="md:pl-11">
                <SectionContent content={section.content} />
              </div>
            </section>
          ))}

          {/* Conclusion */}
          <div className="rounded-2xl bg-[#2B7A78]/8 border border-[#2B7A78]/15 p-6 md:p-8 mt-2 mb-10">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-5 h-5 text-[#2B7A78] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[#2B7A78] font-semibold text-sm uppercase tracking-wide">Conclusión</span>
            </div>
            <p className="text-[#2B7A78] text-base md:text-[17px] leading-relaxed font-medium">
              {article.conclusion}
            </p>
          </div>

          {/* Inline CTA */}
          <div className="gradient-cta rounded-2xl p-7 md:p-9 text-center mb-12">
            <h3 className="text-white font-bold text-xl md:text-2xl mb-2">
              ¿Quieres calcular tu brecha real?
            </h3>
            <p className="text-white/65 text-sm mb-6 max-w-md mx-auto">
              Usa nuestro simulador gratuito y descubre cuánto necesitas ahorrar para la jubilación que quieres.
            </p>
            <Link href="/#simulador" className="btn-primary inline-flex text-sm px-7 py-3.5">
              Ir al simulador
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Prev / Next */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevArticle ? (
              <Link href={prevArticle.path}
                className="glass-card-light rounded-2xl p-5 border border-[#2B7A78]/10 hover:border-[#2B7A78]/30 hover:-translate-y-1 hover:shadow-lg transition-all duration-200 group">
                <div className="text-[#2B7A78]/55 text-xs font-medium mb-1.5 flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Artículo anterior
                </div>
                <p className="text-[#2C3E50] text-sm font-semibold leading-snug group-hover:text-[#2B7A78] transition-colors">
                  {prevArticle.title}
                </p>
              </Link>
            ) : <div />}

            {nextArticle ? (
              <Link href={nextArticle.path}
                className="glass-card-light rounded-2xl p-5 border border-[#2B7A78]/10 hover:border-[#2B7A78]/30 hover:-translate-y-1 hover:shadow-lg transition-all duration-200 group text-right">
                <div className="text-[#2B7A78]/55 text-xs font-medium mb-1.5 flex items-center gap-1 justify-end">
                  Siguiente artículo
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
                <p className="text-[#2C3E50] text-sm font-semibold leading-snug group-hover:text-[#2B7A78] transition-colors">
                  {nextArticle.title}
                </p>
              </Link>
            ) : <div />}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
