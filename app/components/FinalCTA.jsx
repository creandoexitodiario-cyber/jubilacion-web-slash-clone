'use client'
import { useEffect, useRef } from 'react'

export default function FinalCTA() {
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
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="reserva"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-[#F5F7F6] relative overflow-hidden"
    >
      {/* Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#2B7A78]/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#7CC8A0]/8 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        {/* Main CTA card */}
        <div className="reveal gradient-cta rounded-3xl p-10 md:p-14 shadow-2xl shadow-[#2B7A78]/20 relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/5" />
          <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-white/5" />

          {/* Badge */}
          <div className="reveal inline-flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-4 py-2 text-sm text-[#7CC8A0] font-medium mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Sesión de diagnóstico incluida en tu plan
          </div>

          <h2 className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            ¿Listo para diseñar tu{' '}
            <span className="shimmer-text">jubilación</span>?
          </h2>

          <p className="reveal text-white/70 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Sesión de onboarding gratuita de 30 minutos. Te mostramos exactamente
            qué pasos seguir para asegurarte una jubilación tranquila.
          </p>

          {/* Features */}
          <div className="reveal grid sm:grid-cols-3 gap-4 mb-10">
            {[
              { icon: '🔍', text: 'Diagnóstico de tu situación actual' },
              { icon: '🗺️', text: 'Hoja de ruta personalizada' },
              { icon: '🎯', text: 'Sin jerga, sin presión' },
            ].map((item) => (
              <div
                key={item.text}
                className="bg-white/10 rounded-xl px-4 py-3 text-sm text-white/80 flex items-center justify-center gap-2"
              >
                <span className="text-base">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>

          <div className="reveal flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hola@jubilaciontranquila.es"
              className="btn-primary text-base px-8 py-4 text-center justify-center animate-pulse-glow"
            >
              Reserva ahora — Simula tu jubilación
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#simulador" className="btn-outline text-base px-8 py-4 text-center">
              Probar el simulador primero
            </a>
          </div>

          <p className="reveal text-white/35 text-xs mt-6">
            Sin tarjeta de crédito · Cancela en cualquier momento · Política de privacidad
          </p>
        </div>

        {/* Trust logos row */}
        <div className="reveal mt-14">
          <p className="text-[#2C3E50]/40 text-sm mb-6 uppercase tracking-widest text-xs">
            Como aparece en
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {['Expansión', 'El Economista', 'Finect', 'Rankia', 'El País'].map((name) => (
              <div
                key={name}
                className="text-[#2C3E50]/25 font-bold text-sm md:text-base tracking-wide hover:text-[#2B7A78]/50 transition-colors cursor-default"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
