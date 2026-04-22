import Link from 'next/link'

export const metadata = {
  title: 'Jubilación Tranquila | Elige tu programa',
  description: 'Construye tu fondo de jubilación con el Método Sin Decisiones. Versión individual o familiar.',
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B1F3A] flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <p className="text-[#1F7A63] font-bold text-sm uppercase tracking-widest mb-4">
          Jubilación Tranquila
        </p>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
          Método Sin Decisiones
        </h1>
        <p className="text-gray-400 text-lg mb-12">
          Construye tu fondo de jubilación sin depender del Estado. Elige tu programa:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/individual"
            className="bg-white text-[#0B1F3A] p-8 rounded-2xl hover:bg-gray-100 transition-colors group"
          >
            <div className="text-3xl mb-3">👤</div>
            <h2 className="text-xl font-black mb-2">Individual</h2>
            <p className="text-gray-500 text-sm">Construye tu fondo personal. 500€ · 3 meses</p>
            <p className="text-[#1F7A63] font-bold text-sm mt-4 group-hover:underline">
              Ver programa →
            </p>
          </Link>

          <Link
            href="/familiar"
            className="bg-[#1F7A63] text-white p-8 rounded-2xl hover:bg-[#186652] transition-colors group"
          >
            <div className="text-3xl mb-3">👨‍👩‍👧</div>
            <h2 className="text-xl font-black mb-2">Plan Familiar</h2>
            <p className="text-white/70 text-sm">Estructura financiera familiar. 1.200€ · 3 meses</p>
            <p className="text-white font-bold text-sm mt-4 group-hover:underline">
              Ver programa →
            </p>
          </Link>
        </div>
      </div>
    </div>
  )
}
