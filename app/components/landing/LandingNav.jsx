'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function LandingNav() {
  const path = usePathname()

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/individual" className="font-black text-[#0B1F3A] text-lg whitespace-nowrap">
          Jubilación Tranquila
        </Link>

        {/* Toggle */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
          <Link
            href="/individual"
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              path === '/individual'
                ? 'bg-white text-[#0B1F3A] shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Individual
          </Link>
          <Link
            href="/familiar"
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              path === '/familiar'
                ? 'bg-white text-[#0B1F3A] shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Familiar
          </Link>
        </div>

        {/* CTA */}
        <a
          href="#formulario"
          className="hidden md:block bg-[#1F7A63] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-[#186652] transition-colors whitespace-nowrap"
        >
          Solicitar acceso
        </a>
      </div>
    </nav>
  )
}
