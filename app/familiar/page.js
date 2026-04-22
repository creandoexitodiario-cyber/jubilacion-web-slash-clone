import LandingNav from '../components/landing/LandingNav'
import FamilyForm from '../components/landing/FamilyForm'

export const metadata = {
  title: 'Plan Familiar | Jubilación Tranquila',
  description:
    'Construye un fondo familiar que proteja tu futuro y el de tus hijos sin depender del sistema ni tomar decisiones complejas.',
}

function CTA({ text = 'Solicitar acceso al programa familiar', big = false }) {
  return (
    <a
      href="#formulario"
      className={`inline-block bg-[#1F7A63] text-white font-black rounded-xl hover:bg-[#186652] transition-colors text-center ${
        big ? 'px-10 py-5 text-xl' : 'px-8 py-4 text-lg'
      }`}
    >
      {text}
    </a>
  )
}

const steps = [
  {
    n: '1',
    title: 'Introduces 2 datos del mercado',
    desc: 'No necesitas analizar nada. Solo registras los dos datos que el sistema necesita.',
  },
  {
    n: '2',
    title: 'El sistema calcula automáticamente',
    desc: 'Los puntos de entrada se calculan solos. Sin interpretación, sin opiniones.',
  },
  {
    n: '3',
    title: 'La herramienta te indica cuánto capital usar',
    desc: 'Cada posición tiene su tamaño exacto. Gestionas el riesgo sin pensarlo.',
  },
  {
    n: '4',
    title: 'Tú solo ejecutas',
    desc: 'Sigues las instrucciones. El sistema hace el trabajo. Sin decisiones.',
  },
]

export default function FamiliarPage() {
  return (
    <div className="bg-white min-h-screen text-[#111111]">
      <LandingNav />

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="bg-[#0B1F3A] py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-[#1F7A63] font-bold text-sm uppercase tracking-widest mb-5">
            Método Sin Decisiones — Plan Familiar
          </p>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8">
            Construye un fondo familiar que proteja tu futuro y el de tus hijos sin depender del sistema
          </h1>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            Tus ahorros pierden valor. Las pensiones son inciertas. Y probablemente no existe ningún
            plan real para el futuro de tu familia. Aquí tienes un sistema simple para crear una base
            financiera sólida sin conocimientos técnicos ni complicaciones.
          </p>
          <CTA big />
        </div>
      </section>

      {/* ── PROBLEMA ──────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-black text-[#0B1F3A] text-center mb-10">
            Si tienes familia, esto te afecta más de lo que crees:
          </h2>
          <ul className="space-y-4">
            {[
              'No sabes qué pensión tendrás en el futuro',
              'Tus hijos probablemente lo tendrán peor que tú',
              'No existe una estructura financiera familiar real',
              'Tus ahorros no están trabajando con un plan claro',
              'Todo depende de decisiones externas que no controlas',
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl border border-gray-200"
              >
                <span className="text-red-500 font-bold text-lg flex-shrink-0 mt-0.5">✕</span>
                <span className="text-base md:text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── RUPTURA ───────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-gray-50 border-y border-gray-200">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-black text-[#0B1F3A] mb-6">
            No es solo tu jubilación.
            <br />
            Es el futuro de tu familia.
          </h2>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
            Porque si no construyes algo hoy:{' '}
            <span className="font-bold text-[#111111]">
              Tus hijos empezarán desde cero. Dependerán del mismo sistema incierto. No habrá una
              base sobre la que construir.
            </span>
          </p>
        </div>
      </section>

      {/* ── SOLUCIÓN ──────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-black text-[#0B1F3A] mb-4">
              Método Sin Decisiones — Plan Familiar
            </h2>
            <p className="text-gray-600 text-lg max-w-xl mx-auto">
              Un sistema diseñado para crear un fondo familiar estructurado sin necesidad de
              conocimientos financieros ni toma de decisiones complejas.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {steps.map((s) => (
              <div
                key={s.n}
                className="flex items-start gap-5 p-6 bg-gray-50 rounded-2xl border border-gray-200"
              >
                <span className="text-4xl font-black text-[#0B1F3A]/15 leading-none flex-shrink-0 w-10">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-black text-[#0B1F3A] text-lg mb-1">{s.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTADOS ────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-[#0B1F3A]">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-black text-white text-center mb-10">
            En 90 días:
          </h2>
          <ul className="space-y-4 mb-12">
            {[
              'Tenéis vuestra estructura familiar funcionando',
              'Sabéis exactamente qué hacer en cada momento',
              'Dejáis de improvisar con el dinero de la familia',
              'Empezáis a construir algo que va más allá de vosotros',
            ].map((item) => (
              <li key={item} className="flex items-start gap-4 p-5 bg-white/5 rounded-xl border border-white/10">
                <span className="text-[#1F7A63] font-bold text-lg flex-shrink-0">✓</span>
                <span className="text-white text-base md:text-lg">{item}</span>
              </li>
            ))}
          </ul>
          <div className="text-center">
            <CTA big />
          </div>
        </div>
      </section>

      {/* ── PARA QUIÉN ────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-black text-[#0B1F3A] text-center mb-10">
            ¿Es para vosotros?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 bg-green-50 rounded-2xl border-2 border-green-100">
              <h3 className="font-black text-green-800 text-lg mb-5">✓ Es para vosotros si...</h3>
              <ul className="space-y-3">
                {[
                  'Tenéis familia o estáis pensando en tenerla',
                  'Tenéis ahorros o capacidad de ahorro mensual',
                  'No queréis que vuestros hijos dependan del sistema',
                  'Buscáis algo práctico, sin teoría innecesaria',
                  'Estáis dispuestos a seguir un sistema claro',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-green-900 text-sm">
                    <span className="text-green-600 font-bold flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 bg-red-50 rounded-2xl border-2 border-red-100">
              <h3 className="font-black text-red-800 text-lg mb-5">✕ No es para vosotros si...</h3>
              <ul className="space-y-3">
                {[
                  'Buscáis dinero rápido',
                  'No tenéis capacidad de ahorro',
                  'No estáis dispuestos a seguir reglas',
                  'No os preocupa el largo plazo',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-red-900 text-sm">
                    <span className="text-red-500 font-bold flex-shrink-0">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTEXTO ──────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-gray-50 border-y border-gray-200">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed italic">
            "Este sistema ya lo utilizo personalmente y lo estoy implementando en un grupo reducido
            de personas. El objetivo ahora es aplicarlo a estructuras familiares, documentar
            resultados reales y crear casos sólidos a largo plazo."
          </p>
        </div>
      </section>

      {/* ── OFERTA ────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-black text-[#0B1F3A] text-center mb-10">
            Programa Método Sin Decisiones — Plan Familiar
          </h2>
          <div className="border-2 border-gray-200 rounded-2xl overflow-hidden">
            <div className="bg-[#0B1F3A] p-8 text-center">
              <p className="text-gray-400 text-sm mb-2 uppercase tracking-widest">Inversión</p>
              <p className="text-white text-6xl font-black mb-1">1.200€</p>
              <p className="text-gray-400 text-sm">Pago único · 3 meses de acompañamiento</p>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4 text-center text-sm">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-gray-500 mb-1">Duración</p>
                  <p className="font-black text-[#0B1F3A]">3 meses</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-gray-500 mb-1">Objetivo</p>
                  <p className="font-black text-[#0B1F3A]">Estructura familiar</p>
                </div>
              </div>

              <div>
                <p className="font-bold text-[#0B1F3A] mb-3">Qué incluye:</p>
                <ul className="space-y-2.5">
                  {[
                    'Sistema completo paso a paso para la unidad familiar',
                    'Herramienta de cálculo adaptada',
                    'Definición de estructura financiera familiar',
                    'Distribución de capital entre miembros',
                    'Acompañamiento directo durante todo el proceso',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                      <span className="text-[#1F7A63] font-bold flex-shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <p className="text-amber-800 text-sm leading-relaxed">
                  <span className="font-bold">Nota:</span> No es un programa abierto. Estoy
                  seleccionando un grupo reducido de familias para trabajar de forma directa y
                  asegurar una implementación correcta.
                </p>
              </div>

              <div className="text-center">
                <CTA big />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FORMULARIO ────────────────────────────────────── */}
      <section id="formulario" className="py-16 md:py-24 bg-gray-50 border-t border-gray-200">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-4xl font-black text-[#0B1F3A] mb-3">
              Solicitar acceso al programa familiar
            </h2>
            <p className="text-gray-600 text-lg">
              Completa el formulario y veré si encajas en este grupo.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
            <FamilyForm />
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────── */}
      <footer className="py-8 bg-[#0B1F3A] text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Jubilación Tranquila ·{' '}
          <a href="/" className="hover:text-gray-300 transition-colors">Web principal</a>
        </p>
      </footer>
    </div>
  )
}
