'use client'
import { useState, useRef, useEffect } from 'react'

function formatEuro(amount) {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(amount)
}

function calculatePension(age, yearsCotizados, monthlySalary) {
  // Simplified Spanish pension calculation
  // Base reguladora = current salary (simplified)
  const baseReguladora = monthlySalary

  // Percentage based on years cotizados (15 min for 50%, 37+ for 100%)
  let pct = 0
  if (yearsCotizados < 15) {
    pct = 0
  } else if (yearsCotizados <= 37) {
    pct = 0.5 + ((yearsCotizados - 15) / 22) * 0.5
  } else {
    pct = 1.0
  }

  // Apply sustainability factor reduction (approx 0.82 for current retirees)
  const sustainabilityFactor = 0.82

  let pension = baseReguladora * pct * sustainabilityFactor

  // Apply max/min caps (2024 figures)
  const maxPension = 3175
  const minPension = yearsCotizados >= 15 ? 800 : 0
  pension = Math.min(Math.max(pension, minPension), maxPension)

  const gap = Math.max(monthlySalary - pension, 0)
  const total30Years = gap * 12 * 30

  return {
    pension: Math.round(pension),
    gap: Math.round(gap),
    total30Years: Math.round(total30Years),
    replacementRate: monthlySalary > 0 ? Math.round((pension / monthlySalary) * 100) : 0,
  }
}

export default function Simulator() {
  const sectionRef = useRef(null)
  const [age, setAge] = useState('')
  const [years, setYears] = useState('')
  const [salary, setSalary] = useState('')
  const [result, setResult] = useState(null)
  const [calculated, setCalculated] = useState(false)
  const [loading, setLoading] = useState(false)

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

  const handleCalculate = () => {
    const ageNum = parseInt(age)
    const yearsNum = parseInt(years)
    const salaryNum = parseInt(salary)

    if (!ageNum || !yearsNum || !salaryNum || ageNum < 20 || ageNum > 80 || salaryNum < 100) return

    setLoading(true)
    setTimeout(() => {
      const res = calculatePension(ageNum, yearsNum, salaryNum)
      setResult(res)
      setCalculated(true)
      setLoading(false)
    }, 600)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleCalculate()
  }

  const isValid = age && years && salary && parseInt(age) > 0 && parseInt(years) >= 0 && parseInt(salary) > 0

  return (
    <section id="simulador" ref={sectionRef} className="py-24 lg:py-32 gradient-hero relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#7CC8A0]/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#2B7A78]/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12 lg:mb-16">
          <div className="reveal inline-flex items-center gap-2 bg-white/10 border border-[#7CC8A0]/30 rounded-full px-4 py-2 text-sm text-[#7CC8A0] font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[#7CC8A0]" />
            Herramienta gratuita
          </div>
          <h2 className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2 mb-4">
            Simulador de{' '}
            <span className="shimmer-text">Brecha Pensional</span>
          </h2>
          <p className="reveal text-white/60 text-lg max-w-2xl mx-auto">
            Descubre en segundos cuánto necesitarás ahorrar para mantener tu nivel de vida en la jubilación.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-3xl p-8 md:p-10 border border-white/10">
            {/* Inputs */}
            <div className="reveal grid md:grid-cols-3 gap-5 mb-8">
              {/* Age */}
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-[#7CC8A0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Edad actual
                  </span>
                </label>
                <input
                  type="number"
                  placeholder="Ej: 45"
                  min="20"
                  max="80"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:border-[#7CC8A0] focus:bg-white/15 transition-all text-base"
                />
              </div>

              {/* Years cotizados */}
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-[#7CC8A0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Años cotizados
                  </span>
                </label>
                <input
                  type="number"
                  placeholder="Ej: 20"
                  min="0"
                  max="50"
                  value={years}
                  onChange={(e) => setYears(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:border-[#7CC8A0] focus:bg-white/15 transition-all text-base"
                />
              </div>

              {/* Salary */}
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-[#7CC8A0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Salario mensual (€)
                  </span>
                </label>
                <input
                  type="number"
                  placeholder="Ej: 2500"
                  min="100"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:border-[#7CC8A0] focus:bg-white/15 transition-all text-base"
                />
              </div>
            </div>

            {/* Button */}
            <div className="reveal text-center mb-8">
              <button
                onClick={handleCalculate}
                disabled={!isValid || loading}
                className="btn-primary text-base px-10 py-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
              >
                {loading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Calculando...
                  </>
                ) : (
                  <>
                    Calcular brecha
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7l5 5-5 5" />
                    </svg>
                  </>
                )}
              </button>
            </div>

            {/* Results */}
            {calculated && result && (
              <div className="animate-fade-in-up">
                <div className="section-divider mb-8" />
                <h3 className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-6 text-center">
                  Tu diagnóstico pensional
                </h3>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  {/* Pension */}
                  <div className="bg-white/8 rounded-2xl p-5 text-center border border-white/10 hover-lift">
                    <div className="text-white/50 text-xs font-medium mb-1 uppercase tracking-wide">Pensión estimada</div>
                    <div className="text-2xl md:text-3xl font-bold text-[#7CC8A0] mb-1 animate-count-up">
                      {formatEuro(result.pension)}
                    </div>
                    <div className="text-white/40 text-xs">al mes</div>
                    <div className="mt-2 text-xs text-white/40">
                      Tasa de reposición: <span className="text-white/60">{result.replacementRate}%</span>
                    </div>
                  </div>

                  {/* Gap */}
                  <div className="bg-white/8 rounded-2xl p-5 text-center border border-red-400/20 hover-lift">
                    <div className="text-white/50 text-xs font-medium mb-1 uppercase tracking-wide">Brecha mensual</div>
                    <div className="text-2xl md:text-3xl font-bold text-red-400 mb-1 animate-count-up">
                      {result.gap > 0 ? `−${formatEuro(result.gap)}` : formatEuro(0)}
                    </div>
                    <div className="text-white/40 text-xs">cada mes</div>
                    {result.gap > 0 && (
                      <div className="mt-2 text-xs text-red-400/70">
                        Lo que perderás vs tu salario
                      </div>
                    )}
                  </div>

                  {/* Total */}
                  <div className="bg-white/8 rounded-2xl p-5 text-center border border-white/10 hover-lift">
                    <div className="text-white/50 text-xs font-medium mb-1 uppercase tracking-wide">Total en 30 años</div>
                    <div className="text-2xl md:text-3xl font-bold text-white mb-1 animate-count-up">
                      {formatEuro(result.total30Years)}
                    </div>
                    <div className="text-white/40 text-xs">brecha acumulada</div>
                    <div className="mt-2 text-xs text-white/40">
                      Si no creas un fondo propio
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="bg-white/8 rounded-2xl p-5 border border-white/10">
                  <div className="flex justify-between text-xs text-white/60 mb-2">
                    <span>Pensión pública ({result.replacementRate}%)</span>
                    <span>Tu salario actual (100%)</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#7CC8A0] to-[#2B7A78] transition-all duration-1000"
                      style={{ width: `${result.replacementRate}%` }}
                    />
                  </div>
                  {result.gap > 0 && (
                    <p className="text-center text-white/60 text-sm mt-4">
                      Necesitarás un fondo privado que cubra el{' '}
                      <span className="text-[#7CC8A0] font-bold">{100 - result.replacementRate}%</span>{' '}
                      de tu salario actual.
                    </p>
                  )}
                </div>

                <div className="text-center mt-6">
                  <a href="#planes" className="btn-primary inline-flex">
                    Ver cómo cerramos tu brecha
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            )}

            {!calculated && (
              <div className="reveal text-center text-white/30 text-sm">
                * Cálculo orientativo basado en el sistema de pensiones español. No constituye asesoría financiera.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
