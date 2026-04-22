'use client'
import { useEffect, useRef } from 'react'

function CoupleWithPiggyBank() {
  return (
    <svg
      viewBox="0 0 480 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-label="Pareja relajada con hucha de jubilación"
    >
      {/* Background circle */}
      <circle cx="240" cy="200" r="180" fill="rgba(124,200,160,0.07)" />
      <circle cx="240" cy="200" r="130" fill="rgba(124,200,160,0.06)" />

      {/* Bench */}
      <rect x="80" y="290" width="320" height="12" rx="6" fill="#7CC8A0" opacity="0.6" />
      <rect x="100" y="302" width="12" height="50" rx="4" fill="#5a9e82" opacity="0.6" />
      <rect x="368" y="302" width="12" height="50" rx="4" fill="#5a9e82" opacity="0.6" />
      {/* Back of bench */}
      <rect x="80" y="255" width="320" height="10" rx="5" fill="#7CC8A0" opacity="0.4" />
      <rect x="160" y="255" width="10" height="38" rx="3" fill="#5a9e82" opacity="0.4" />
      <rect x="310" y="255" width="10" height="38" rx="3" fill="#5a9e82" opacity="0.4" />

      {/* Person 1 (left - woman) */}
      {/* Body */}
      <rect x="140" y="210" width="55" height="80" rx="12" fill="#2B7A78" />
      {/* Head */}
      <circle cx="167" cy="195" r="28" fill="#f4c59e" />
      {/* Hair */}
      <path d="M140 185 Q167 155 194 185 Q190 165 167 158 Q144 165 140 185Z" fill="#5c3d2e" />
      {/* Hair bun */}
      <circle cx="167" cy="162" r="10" fill="#5c3d2e" />
      {/* Face */}
      <circle cx="158" cy="195" r="3" fill="#8b6347" opacity="0.6" />
      <circle cx="176" cy="195" r="3" fill="#8b6347" opacity="0.6" />
      <path d="M158 208 Q167 216 176 208" stroke="#c0836b" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Legs */}
      <rect x="145" y="285" width="18" height="45" rx="8" fill="#3a5a6a" />
      <rect x="172" y="285" width="18" height="45" rx="8" fill="#3a5a6a" />
      {/* Shoes */}
      <ellipse cx="154" cy="330" rx="14" ry="7" fill="#2C3E50" />
      <ellipse cx="181" cy="330" rx="14" ry="7" fill="#2C3E50" />
      {/* Left arm reaching towards piggy bank */}
      <path d="M195 230 Q230 240 248 268" stroke="#2B7A78" strokeWidth="16" strokeLinecap="round" fill="none" />
      <circle cx="248" cy="268" r="10" fill="#f4c59e" />

      {/* Person 2 (right - man) */}
      {/* Body */}
      <rect x="285" y="210" width="55" height="80" rx="12" fill="#1F4F5C" />
      {/* Head */}
      <circle cx="312" cy="192" r="28" fill="#f4c59e" />
      {/* Hair (short) */}
      <path d="M286 185 Q312 158 338 185 Q333 162 312 157 Q291 162 286 185Z" fill="#3d2b1f" />
      {/* Glasses */}
      <rect x="298" y="188" width="14" height="10" rx="4" fill="none" stroke="#4a3020" strokeWidth="2" />
      <rect x="314" y="188" width="14" height="10" rx="4" fill="none" stroke="#4a3020" strokeWidth="2" />
      <line x1="312" y1="193" x2="314" y2="193" stroke="#4a3020" strokeWidth="2" />
      {/* Face */}
      <circle cx="305" cy="193" r="2.5" fill="#8b6347" opacity="0.6" />
      <circle cx="321" cy="193" r="2.5" fill="#8b6347" opacity="0.6" />
      <path d="M305 206 Q312 212 321 206" stroke="#c0836b" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Legs */}
      <rect x="290" y="285" width="18" height="45" rx="8" fill="#2C3E50" />
      <rect x="317" y="285" width="18" height="45" rx="8" fill="#2C3E50" />
      {/* Shoes */}
      <ellipse cx="299" cy="330" rx="14" ry="7" fill="#1a2530" />
      <ellipse cx="326" cy="330" rx="14" ry="7" fill="#1a2530" />
      {/* Right arm also towards piggy bank */}
      <path d="M285 230 Q268 242 262 268" stroke="#1F4F5C" strokeWidth="16" strokeLinecap="round" fill="none" />
      <circle cx="262" cy="268" r="10" fill="#f4c59e" />

      {/* Piggy Bank (hucha) - center */}
      {/* Body */}
      <ellipse cx="255" cy="295" rx="42" ry="36" fill="#f9a8c4" />
      {/* Snout */}
      <ellipse cx="294" cy="300" rx="14" ry="11" fill="#f78fb3" />
      <circle cx="290" cy="299" r="3" fill="#d4607a" />
      <circle cx="298" cy="299" r="3" fill="#d4607a" />
      {/* Ear */}
      <ellipse cx="242" cy="263" rx="10" ry="13" fill="#f78fb3" />
      <ellipse cx="242" cy="265" rx="6" ry="8" fill="#f9a8c4" />
      {/* Eye */}
      <circle cx="278" cy="284" r="5" fill="white" />
      <circle cx="279" cy="284" r="3" fill="#2C3E50" />
      <circle cx="280" cy="283" r="1" fill="white" />
      {/* Coin slot */}
      <rect x="250" y="262" width="20" height="4" rx="2" fill="#d4607a" />
      {/* Coin animation hint */}
      <rect x="257" y="250" width="6" height="10" rx="2" fill="#FFD700" opacity="0.9" />
      {/* Leg */}
      <rect x="240" y="326" width="10" height="16" rx="5" fill="#f78fb3" />
      <rect x="256" y="326" width="10" height="16" rx="5" fill="#f78fb3" />
      <rect x="271" y="326" width="10" height="16" rx="5" fill="#f78fb3" />
      {/* Tail */}
      <path d="M213 295 Q198 280 208 268 Q218 256 213 244" stroke="#f78fb3" strokeWidth="5" fill="none" strokeLinecap="round" />

      {/* Floating coins around piggy bank */}
      <circle cx="200" cy="240" r="10" fill="#FFD700" opacity="0.7" />
      <text x="196" y="244" fontSize="9" fill="#b8860b" fontWeight="bold">€</text>
      <circle cx="320" cy="245" r="8" fill="#FFD700" opacity="0.6" />
      <text x="317" y="249" fontSize="7" fill="#b8860b" fontWeight="bold">€</text>
      <circle cx="190" cy="280" r="7" fill="#FFD700" opacity="0.5" />
      <text x="187" y="284" fontSize="6" fill="#b8860b" fontWeight="bold">€</text>

      {/* Speech bubble */}
      <rect x="95" y="135" width="150" height="50" rx="12" fill="white" opacity="0.92" />
      <path d="M155 185 L148 200 L162 185" fill="white" opacity="0.92" />
      <text x="112" y="156" fontSize="11" fill="#2B7A78" fontWeight="bold">¡Todo bajo control!</text>
      <text x="110" y="174" fontSize="10" fill="#1F4F5C">Jubilación planeada ✓</text>

      {/* Sun / decorative element */}
      <circle cx="400" cy="80" r="30" fill="#FFD700" opacity="0.15" />
      <circle cx="400" cy="80" r="20" fill="#FFD700" opacity="0.2" />
      {/* Sun rays */}
      {[0,45,90,135,180,225,270,315].map((angle, i) => (
        <line
          key={i}
          x1={400 + 25 * Math.cos(angle * Math.PI/180)}
          y1={80 + 25 * Math.sin(angle * Math.PI/180)}
          x2={400 + 38 * Math.cos(angle * Math.PI/180)}
          y2={80 + 38 * Math.sin(angle * Math.PI/180)}
          stroke="#FFD700"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.3"
        />
      ))}

      {/* Decorative dots */}
      <circle cx="80" cy="160" r="4" fill="#7CC8A0" opacity="0.4" />
      <circle cx="92" cy="172" r="3" fill="#7CC8A0" opacity="0.3" />
      <circle cx="430" cy="200" r="5" fill="#7CC8A0" opacity="0.4" />
      <circle cx="418" cy="215" r="3" fill="#7CC8A0" opacity="0.3" />
    </svg>
  )
}

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => {
              el.classList.add('visible')
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (heroRef.current) observer.observe(heroRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={heroRef}
      className="gradient-hero min-h-screen flex items-center relative overflow-hidden pt-16"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#7CC8A0]/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#2B7A78]/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#7CC8A0]/3 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(124,200,160,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(124,200,160,0.3) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="space-y-7">
            {/* Badge */}
            <div
              className="reveal inline-flex items-center gap-2 bg-white/10 border border-[#7CC8A0]/30 rounded-full px-4 py-2 text-sm text-[#7CC8A0] font-medium"
              style={{ transitionDelay: '0.1s' }}
            >
              <span className="w-2 h-2 rounded-full bg-[#7CC8A0] animate-pulse" />
              Planificación de jubilación
            </div>

            {/* Headline */}
            <h1
              className="reveal text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight"
              style={{ transitionDelay: '0.2s' }}
            >
              ¿Sabes cuánto{' '}
              <span className="shimmer-text">REALMENTE</span>{' '}
              recibirás de pensión?
            </h1>

            {/* Subheadline */}
            <p
              className="reveal text-xl text-[#7CC8A0] font-semibold"
              style={{ transitionDelay: '0.3s' }}
            >
              La realidad no es lo que crees. Tu pensión bajará cada año.
            </p>

            {/* Description */}
            <p
              className="reveal text-white/65 text-lg leading-relaxed max-w-xl"
              style={{ transitionDelay: '0.4s' }}
            >
              Crea tu fondo privado de jubilación y vive la jubilación que deseas.
              Sin jerga financiera, sin complicaciones.
            </p>

            {/* CTA Buttons */}
            <div
              className="reveal flex flex-wrap gap-4 pt-2"
              style={{ transitionDelay: '0.5s' }}
            >
              <a href="#simulador" className="btn-primary text-base px-7 py-3.5 animate-pulse-glow">
                Calcula tu brecha
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7l5 5-5 5" />
                </svg>
              </a>
              <a href="#beneficios" className="btn-outline text-base px-7 py-3.5">
                Ver cómo funciona
              </a>
            </div>

            {/* Social proof */}
            <div
              className="reveal flex flex-wrap items-center gap-6 pt-4"
              style={{ transitionDelay: '0.6s' }}
            >
              <div className="flex -space-x-2">
                {['#2B7A78','#1F4F5C','#7CC8A0','#3a8a87'].map((c, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-[#1F4F5C] flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: c }}
                  >
                    {['MA','JR','PL','CR'][i]}
                  </div>
                ))}
              </div>
              <p className="text-white/60 text-sm">
                <span className="text-white font-semibold">Cientos de jubilaciones</span> planificadas con éxito
              </p>
            </div>
          </div>

          {/* Right: Illustration */}
          <div
            className="reveal flex justify-center lg:justify-end"
            style={{ transitionDelay: '0.3s' }}
          >
            <div className="relative w-full max-w-md animate-float">
              <div className="absolute inset-0 rounded-3xl bg-[#7CC8A0]/10 blur-2xl transform scale-95" />
              <div className="relative glass-card rounded-3xl p-4 lg:p-6">
                <CoupleWithPiggyBank />
              </div>

              {/* Floating stat cards */}
              <div className="absolute -left-6 top-1/4 glass-card rounded-2xl px-4 py-3 shadow-xl border border-[#7CC8A0]/20 animate-fade-in delay-500">
                <div className="text-xs text-white/60 mb-0.5">Pensión estimada</div>
                <div className="text-lg font-bold text-[#7CC8A0]">€1.240/mes</div>
              </div>
              <div className="absolute -right-6 bottom-1/4 glass-card rounded-2xl px-4 py-3 shadow-xl border border-[#7CC8A0]/20 animate-fade-in delay-400">
                <div className="text-xs text-white/60 mb-0.5">Brecha detectada</div>
                <div className="text-lg font-bold text-white">€860/mes</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="reveal mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
          style={{ transitionDelay: '0.7s' }}
        >
          {[
            { value: '37%', label: 'Reducción media de pensión' },
            { value: '500+', label: 'Jubilaciones planificadas' },
            { value: '€2.400', label: 'Brecha mensual promedio' },
            { value: '98%', label: 'Satisfacción clientes' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-4 md:p-5 text-center border border-white/8"
            >
              <div className="text-2xl md:text-3xl font-bold text-[#7CC8A0] mb-1">{stat.value}</div>
              <div className="text-white/50 text-xs md:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
