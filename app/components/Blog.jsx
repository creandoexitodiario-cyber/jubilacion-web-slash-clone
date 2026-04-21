'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { articles } from '../blog/articles'

const categoryColors = {
  Realidad:    { bg: 'bg-[#2B7A78]/12', text: 'text-[#2B7A78]', border: 'border-[#2B7A78]/20' },
  Problema:    { bg: 'bg-[#1F4F5C]/10', text: 'text-[#1F4F5C]', border: 'border-[#1F4F5C]/20' },
  Alternativa: { bg: 'bg-[#7CC8A0]/15', text: 'text-[#2B7A78]',  border: 'border-[#7CC8A0]/30' },
}

const icons = {
  1: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  2: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  3: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
    </svg>
  ),
  4: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  5: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
}

function ArticleCard({ article, index }) {
  const c = categoryColors[article.category]

  return (
    <Link
      href={article.path}
      className="group glass-card-light rounded-3xl p-6 flex flex-col gap-4 border border-[#2B7A78]/8 hover:border-[#2B7A78]/25 hover:shadow-xl hover:shadow-[#2B7A78]/8 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
    >
      {/* Top row: icon + category + read time */}
      <div className="flex items-start justify-between gap-3">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2B7A78] to-[#1F4F5C] flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
          {icons[article.id]}
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${c.bg} ${c.text} ${c.border}`}
          >
            {article.category}
          </span>
          <span className="text-[#2C3E50]/35 text-xs flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {article.readTime} lectura
          </span>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-[#2C3E50] font-bold text-base leading-snug group-hover:text-[#2B7A78] transition-colors duration-200">
        {article.title}
      </h3>

      {/* Excerpt (short version of intro) */}
      <p className="text-[#2C3E50]/58 text-sm leading-relaxed flex-1">
        {article.excerpt}
      </p>

      {/* CTA */}
      <div className="flex items-center gap-2 text-[#2B7A78] text-sm font-semibold border border-[#2B7A78]/30 rounded-xl px-4 py-2.5 group-hover:bg-[#2B7A78] group-hover:text-white group-hover:border-[#2B7A78] transition-all duration-250 mt-auto">
        Leer artículo
        <svg
          className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </Link>
  )
}

export default function Blog() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100)
            })
          }
        })
      },
      { threshold: 0.08 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="blog" ref={sectionRef} className="py-24 lg:py-32 bg-[#F5F7F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14 lg:mb-16">
          <div className="reveal inline-flex items-center gap-2 bg-[#2B7A78]/10 rounded-full px-4 py-2 text-sm text-[#2B7A78] font-semibold mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Educación gratuita
          </div>
          <h2 className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C3E50] mt-2 mb-4 leading-tight">
            Educación gratuita sobre{' '}
            <span className="text-[#2B7A78]">tu jubilación</span>
          </h2>
          <p className="reveal text-[#2C3E50]/60 text-lg max-w-2xl mx-auto">
            Entiende el problema real y tus alternativas. Sin jerga, sin publicidad, sin agenda oculta.
          </p>

          {/* Category pills */}
          <div className="reveal flex flex-wrap justify-center gap-2 mt-6">
            {['Todos', 'Realidad', 'Problema', 'Alternativa'].map((cat) => (
              <span
                key={cat}
                className={`px-4 py-1.5 rounded-full text-sm font-medium cursor-default border transition-colors ${
                  cat === 'Todos'
                    ? 'bg-[#2B7A78] text-white border-[#2B7A78]'
                    : 'bg-white text-[#2C3E50]/60 border-[#2B7A78]/15 hover:border-[#2B7A78]/40 hover:text-[#2B7A78]'
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Cards grid — 3 cols desktop, 2 tablet, 1 mobile */}
        <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-5 lg:mb-6">
          {articles.slice(0, 3).map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>
        <div className="reveal grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 lg:max-w-[66%] lg:mx-auto">
          {articles.slice(3).map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i + 3} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="reveal text-center mt-12">
          <p className="text-[#2C3E50]/45 text-sm mb-4">
            Más de 20 artículos publicados · Actualizado semanalmente
          </p>
          <Link
            href="#blog"
            className="inline-flex items-center gap-2 border-2 border-[#2B7A78] text-[#2B7A78] font-semibold px-7 py-3 rounded-full hover:bg-[#2B7A78] hover:text-white transition-all duration-250 text-sm"
          >
            Ver todos los artículos
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
