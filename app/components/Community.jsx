'use client'
import { useEffect, useRef } from 'react'

const testimonials = [
  {
    initials: 'MA',
    name: 'María A.',
    age: '52 años',
    quote: 'Gracias a Jubilación Tranquila descubrí que mi pensión sería un 40% menos de lo que esperaba. Ahora tengo un plan real.',
    color: '#2B7A78',
  },
  {
    initials: 'JR',
    name: 'José R.',
    age: '47 años',
    quote: 'Por primera vez entiendo cómo invertir en ETFs sin miedo. El acompañamiento personalizado marcó la diferencia.',
    color: '#1F4F5C',
  },
  {
    initials: 'PL',
    name: 'Patricia L.',
    age: '55 años',
    quote: 'Empecé tarde, pero con el simulador vi exactamente cuánto necesitaba. Ahora tengo un plan de ahorro claro.',
    color: '#7CC8A0',
  },
]

export default function Community() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="comunidad" ref={sectionRef} className="py-24 lg:py-32 gradient-hero relative overflow-hidden">
      {/* Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full bg-[#7CC8A0]/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#2B7A78]/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="reveal inline-flex items-center gap-2 bg-white/10 border border-[#7CC8A0]/30 rounded-full px-4 py-2 text-sm text-[#7CC8A0] font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[#7CC8A0] animate-pulse" />
            Comunidad activa
          </div>
          <h2 className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2 mb-4">
            Únete a nuestra{' '}
            <span className="shimmer-text">comunidad</span>
          </h2>
          <p className="reveal text-white/60 text-lg max-w-2xl mx-auto">
            Aprende, crece y construye tu fondo junto a otros que comparten tu mismo objetivo.
            No estás solo en este camino.
          </p>
        </div>

        {/* Testimonials */}
        <div className="reveal grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((t, index) => (
            <div
              key={t.name}
              className="glass-card rounded-2xl p-6 border border-white/10 hover-lift"
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              {/* Quote */}
              <div className="text-[#7CC8A0] text-3xl font-serif mb-3 leading-none">&ldquo;</div>
              <p className="text-white/75 text-sm leading-relaxed mb-5">{t.quote}</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-white/40 text-xs">{t.age}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-[#7CC8A0]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Community CTA */}
        <div className="reveal">
          <div className="glass-card rounded-3xl p-8 md:p-10 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-7">
            <div className="text-center md:text-left">
              {/* Stats */}
              <div className="flex flex-wrap justify-center md:justify-start gap-6 mb-5">
                <div>
                  <div className="text-2xl font-bold text-[#7CC8A0]">500+</div>
                  <div className="text-white/50 text-xs">Red exclusiva de apoyo mutuo</div>
                </div>
                <div className="section-divider w-px h-10 bg-white/10" />
                <div>
                  <div className="text-2xl font-bold text-[#7CC8A0]">24/7</div>
                  <div className="text-white/50 text-xs">soporte en Discord</div>
                </div>
                <div className="section-divider w-px h-10 bg-white/10" />
                <div>
                  <div className="text-2xl font-bold text-[#7CC8A0]">Free</div>
                  <div className="text-white/50 text-xs">acceso incluido en planes</div>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                Haz preguntas, comparte progreso, aprende de otros
              </h3>
              <p className="text-white/55 text-sm max-w-lg">
                Nuestra comunidad en Discord está llena de personas en tu misma situación.
                Comparten dudas, recursos, y se apoyan mutuamente.
              </p>
            </div>
            <div className="flex-shrink-0">
              <a
                href="#reserva"
                className="flex items-center gap-3 bg-[#5865F2] text-white font-bold px-7 py-4 rounded-2xl hover:bg-[#4752C4] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-[#5865F2]/30"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.004.045.024.085.058.105a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .057-.105c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
                Ver Discord
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
