'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'

const navLinks = [
  {
    label: 'Beneficios',
    dropdown: [
      { label: 'Conoce tu brecha',       href: '#beneficios' },
      { label: 'Aprende sin jerga',       href: '#beneficios' },
      { label: 'Mentoría personalizada',  href: '#beneficios' },
    ],
  },
  {
    label: 'Simulador',
    href: '#simulador',
  },
  {
    label: 'Blog',
    href: '#blog',
  },
  {
    label: 'Planes',
    dropdown: [
      { label: 'Diagnóstico (€500)',       href: '#planes' },
      { label: 'Retiro (€800)',            href: '#planes' },
      { label: 'Acompañamiento (€1.200)',  href: '#planes' },
    ],
  },
  {
    label: 'Comunidad',
    href: '#comunidad',
  },
]

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false)
  const [menuOpen,       setMenuOpen]       = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeAll = () => {
    setMenuOpen(false)
    setMobileExpanded(null)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#1F4F5C]/95 backdrop-blur-md shadow-xl shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ─────────────────────────────────────────────── */}
          <a href="/" className="flex items-center gap-3 group flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="Jubilación Tranquila"
              height={50}
              width={50}
              className="h-[50px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              priority
            />
            <span className="text-white font-bold text-base md:text-lg leading-tight">
              Jubilación <span className="text-[#7CC8A0]">Tranquila</span>
            </span>
          </a>

          {/* ── Desktop nav ───────────────────────────────────────── */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) =>
              link.dropdown ? (
                /* Dropdown item — pure CSS group-hover */
                <div key={link.label} className="group relative">

                  {/* Trigger button */}
                  <button className="flex items-center gap-1 text-sm font-medium text-white/75 group-hover:text-[#7CC8A0] transition-colors duration-150 py-5">
                    {link.label}
                    <svg
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180"
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Dropdown panel — invisible by default, visible on group-hover */}
                  <div className="
                    absolute top-full left-1/2 -translate-x-1/2
                    w-56 pt-1
                    invisible opacity-0 -translate-y-1
                    group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
                    transition-all duration-200 ease-out
                    pointer-events-none group-hover:pointer-events-auto
                  ">
                    <div className="bg-white rounded-2xl shadow-xl shadow-black/15 border border-gray-100 overflow-hidden py-1">
                      {link.dropdown.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={closeAll}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-[#2C3E50] hover:bg-[#F5F7F6] hover:text-[#2B7A78] transition-colors duration-150"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#7CC8A0] flex-shrink-0" />
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* Simple link */
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-white/75 hover:text-[#7CC8A0] transition-colors duration-150 py-5"
                >
                  {link.label}
                </a>
              )
            )}
          </div>

          {/* ── Desktop CTA ───────────────────────────────────────── */}
          <div className="hidden md:block">
            <a href="#reserva" className="btn-primary text-sm px-5 py-2.5">
              Reserva sesión
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* ── Mobile hamburger ──────────────────────────────────── */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {/* ── Mobile menu ───────────────────────────────────────────── */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-[#1F4F5C] rounded-xl mb-4 p-3 flex flex-col gap-1 border border-white/10">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.dropdown ? (
                  <>
                    {/* Accordion trigger */}
                    <button
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-white/80 hover:text-[#7CC8A0] transition-colors rounded-lg hover:bg-white/5"
                      onClick={() =>
                        setMobileExpanded(mobileExpanded === link.label ? null : link.label)
                      }
                    >
                      {link.label}
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          mobileExpanded === link.label ? 'rotate-180' : ''
                        }`}
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Accordion body */}
                    <div className={`overflow-hidden transition-all duration-200 ${
                      mobileExpanded === link.label ? 'max-h-48' : 'max-h-0'
                    }`}>
                      <div className="pl-3 pb-1 flex flex-col gap-0.5">
                        {link.dropdown.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={closeAll}
                            className="flex items-center gap-2 px-3 py-2 text-xs text-white/60 hover:text-[#7CC8A0] transition-colors rounded-lg hover:bg-white/5"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#7CC8A0]/50 flex-shrink-0" />
                            {item.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <a
                    href={link.href}
                    onClick={closeAll}
                    className="flex px-3 py-2.5 text-sm font-medium text-white/80 hover:text-[#7CC8A0] transition-colors rounded-lg hover:bg-white/5"
                  >
                    {link.label}
                  </a>
                )}
              </div>
            ))}

            <div className="h-px bg-white/10 my-1 mx-2" />
            <a
              href="#reserva"
              onClick={closeAll}
              className="btn-primary text-sm text-center justify-center mx-1"
            >
              Reserva sesión
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
