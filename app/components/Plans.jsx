'use client'
import { useEffect, useRef } from 'react'

const plans = [
  {
    name: 'Diagnóstico',
    price: '500',
    period: 'pago único',
    description: 'El punto de partida para conocer tu situación real y empezar a actuar.',
    features: [
      'Sesión de onboarding personalizada',
      '6 sesiones en directo grupales',
      'Análisis de situación e informe (de cara a invertir)',
      'Acceso a guías y recursos',
      'Acceso a comunidad',
      'Acompañamiento personalizado',
    ],
    cta: 'Empezar ahora',
    popular: false,
    color: 'border-[#2B7A78]/20',
    badge: null,
  },
  {
    name: 'Retiro',
    price: '800',
    period: 'pago único',
    description: 'El plan completo para diseñar y ejecutar tu estrategia de jubilación.',
    features: [
      'Sesión de onboarding personalizada',
      '12 sesiones en directo grupales (2 por mes)',
      'Simulación detallada y escenarios',
      'Plan de acción paso a paso',
      'Revisión periódica del plan',
      'Acceso a comunidad',
    ],
    cta: 'El más popular',
    popular: true,
    color: 'border-[#7CC8A0]',
    badge: 'Más popular',
  },
  {
    name: 'Acompañamiento',
    price: '1.200',
    period: 'pago único',
    description: 'Máximo nivel de apoyo para quienes quieren asegurarse de no cometer errores.',
    features: [
      'Sesión de onboarding personalizada',
      '24 sesiones en directo grupales (2 por mes)',
      'Revisiones mensuales del plan',
      'Acompañamiento en trámites',
      'Acceso a comunidad',
      'Consultas puntuales en comunidad',
    ],
    cta: 'Máxima cobertura',
    popular: false,
    color: 'border-[#2B7A78]/20',
    badge: null,
  },
]

function CheckIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0 text-[#7CC8A0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  )
}

export default function Plans() {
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
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="planes" ref={sectionRef} className="py-24 lg:py-32 bg-[#F5F7F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 lg:mb-18">
          <div className="reveal inline-flex items-center gap-2 bg-[#2B7A78]/10 rounded-full px-4 py-2 text-sm text-[#2B7A78] font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[#2B7A78]" />
            Planes y precios
          </div>
          <h2 className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C3E50] mt-2 mb-4">
            Elige el nivel de{' '}
            <span className="text-[#2B7A78]">acompañamiento</span>
          </h2>
          <p className="reveal text-[#2C3E50]/60 text-lg max-w-2xl mx-auto">
            Sin suscripciones. Sin sorpresas. Un pago único que incluye todo lo que necesitas para planificar tu jubilación.
          </p>
        </div>

        {/* Plans grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`reveal relative rounded-3xl border-2 ${plan.color} transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-b from-[#1F4F5C] to-[#2B7A78] shadow-2xl shadow-[#2B7A78]/30 md:-mt-4 md:mb-4'
                  : 'glass-card-light hover-lift'
              }`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              {/* Popular badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-[#7CC8A0] text-[#1F4F5C] text-xs font-bold px-5 py-1.5 rounded-full shadow-lg">
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className="p-7 lg:p-8">
                {/* Plan name */}
                <div className="mb-5">
                  <h3 className={`text-lg font-bold mb-1 ${plan.popular ? 'text-white' : 'text-[#2C3E50]'}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-sm leading-relaxed ${plan.popular ? 'text-white/65' : 'text-[#2C3E50]/60'}`}>
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-7">
                  <div className="flex items-end gap-1">
                    <span className={`text-4xl font-black ${plan.popular ? 'text-white' : 'text-[#2C3E50]'}`}>
                      €{plan.price}
                    </span>
                  </div>
                  <span className={`text-sm ${plan.popular ? 'text-white/50' : 'text-[#2C3E50]/40'}`}>
                    {plan.period}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckIcon />
                      <span className={`text-sm leading-snug ${plan.popular ? 'text-white/80' : 'text-[#2C3E50]/70'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#reserva"
                  className={`block text-center py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    plan.popular
                      ? 'bg-[#7CC8A0] text-[#1F4F5C] hover:bg-[#8dd4b0] shadow-lg shadow-[#7CC8A0]/30'
                      : 'bg-[#2B7A78] text-white hover:bg-[#1F4F5C] hover:shadow-lg'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee note */}
        <div className="reveal text-center mt-12 flex flex-wrap justify-center items-center gap-6 text-[#2C3E50]/50 text-sm">
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-[#2B7A78]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Sesión de onboarding gratuita
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-[#2B7A78]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Comunidad activa incluida
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-[#2B7A78]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            Soporte continuo
          </span>
        </div>
      </div>
    </section>
  )
}
