'use client'
import { useEffect, useRef } from 'react'

const benefits = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    title: 'Conoce tu brecha',
    description:
      'Calcula exactamente cuánto dinero necesitarás más allá de tu pensión. Sin sorpresas desagradables cuando sea demasiado tarde para actuar.',
    highlight: 'Diagnóstico preciso',
    color: 'from-[#2B7A78] to-[#1F4F5C]',
    badge: '01',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
    title: 'Aprende sin jerga',
    description:
      'Educación clara sobre inversión en ETFs, sin complicaciones. Aprende a crear tu cartera de forma sencilla y sostenible en el tiempo.',
    highlight: 'Educación financiera',
    color: 'from-[#7CC8A0] to-[#2B7A78]',
    badge: '02',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    title: 'Mentoría personalizada',
    description:
      'Acompañamiento real durante todo tu proceso. Un mentor experto que te guía, responde tus dudas y te ayuda a tomar las mejores decisiones.',
    highlight: 'Apoyo continuo',
    color: 'from-[#1F4F5C] to-[#2B7A78]',
    badge: '03',
  },
]

export default function Benefits() {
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
    <section id="beneficios" ref={sectionRef} className="py-24 lg:py-32 bg-[#F5F7F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="reveal inline-flex items-center gap-2 bg-[#2B7A78]/10 rounded-full px-4 py-2 text-sm text-[#2B7A78] font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[#2B7A78]" />
            Por qué elegirnos
          </div>
          <h2 className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C3E50] mt-2 mb-4 leading-tight">
            Todo lo que necesitas para una{' '}
            <span className="text-[#2B7A78]">jubilación tranquila</span>
          </h2>
          <p className="reveal text-[#2C3E50]/60 text-lg max-w-2xl mx-auto leading-relaxed">
            No vendemos productos financieros. Vendemos claridad, conocimiento y acompañamiento
            para que tomes el control de tu futuro.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="reveal hover-lift glass-card-light rounded-3xl p-7 lg:p-8 relative overflow-hidden group"
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              {/* Badge */}
              <div className="absolute top-6 right-6 text-4xl font-black text-[#2B7A78]/8 select-none">
                {benefit.badge}
              </div>

              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {benefit.icon}
              </div>

              {/* Highlight tag */}
              <div className="inline-block bg-[#7CC8A0]/20 text-[#2B7A78] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {benefit.highlight}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-[#2C3E50] mb-3">{benefit.title}</h3>
              <p className="text-[#2C3E50]/65 leading-relaxed text-sm">{benefit.description}</p>

              {/* Hover decoration */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${benefit.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-3xl`}
              />
            </div>
          ))}
        </div>

        {/* Bottom banner */}
        <div className="reveal mt-14 gradient-cta rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
              ¿Cuánto perderás si no actúas hoy?
            </h3>
            <p className="text-white/65 text-sm md:text-base">
              Cada año que pasa sin un plan reduce drásticamente tu capacidad de ahorro.
            </p>
          </div>
          <a href="#simulador" className="btn-primary whitespace-nowrap flex-shrink-0">
            Calcular ahora
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
