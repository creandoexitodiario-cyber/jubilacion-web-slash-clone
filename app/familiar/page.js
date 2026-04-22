'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import '../landing.css'

function Nav() {
  const path = usePathname()
  return (
    <nav className="l-nav">
      <div className="l-nav-inner">
        <a href="/" className="l-nav-brand">Jubilación Tranquila</a>
        <div className="l-toggle">
          <Link href="/individual" className={`l-toggle-btn${path === '/individual' ? ' active' : ''}`}>Individual</Link>
          <Link href="/familiar" className={`l-toggle-btn${path === '/familiar' ? ' active' : ''}`}>Familiar</Link>
        </div>
        <a href="#formulario" className="l-nav-cta">Solicitar acceso</a>
      </div>
    </nav>
  )
}

const INITIAL = {
  situacionFamiliar: '', hijos: '', ahorros: '', capacidad: '',
  preocupacion: '', objetivo: '', planificacion: '',
  compromiso: '', inversion: '', timing: '',
  nombre: '', email: '', telefono: '',
}

function FamilyForm() {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.nombre.trim()) e.nombre = 'Obligatorio'
    if (!form.email.trim()) e.email = 'Obligatorio'
    if (!form.situacionFamiliar) e.situacionFamiliar = 'Selecciona una opción'
    if (!form.ahorros) e.ahorros = 'Selecciona una opción'
    if (!form.inversion) e.inversion = 'Selecciona una opción'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    console.log('Solicitud familiar:', form)
    alert('Solicitud enviada. Te responderé en 48 horas.')
    setForm(INITIAL)
    setSent(true)
  }

  if (sent) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0' }}>
        <div style={{ fontSize: '3rem', marginBottom: '16px', color: '#1F7A63' }}>✓</div>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0B1F3A', marginBottom: '12px' }}>Solicitud enviada</h3>
        <p style={{ color: '#666', lineHeight: 1.6 }}>Revisaré tu candidatura y me pondré en contacto contigo en 48 horas.</p>
      </div>
    )
  }

  return (
    <form className="l-form" onSubmit={handleSubmit}>
      <div className="l-form-group">
        <label className="l-form-label">1. Situación familiar actual *</label>
        <select className="l-form-select" value={form.situacionFamiliar} onChange={e => set('situacionFamiliar', e.target.value)}>
          <option value="">Selecciona...</option>
          <option>Soltero/a sin hijos</option>
          <option>Pareja sin hijos</option>
          <option>Familia con hijos</option>
          <option>Familia monoparental</option>
        </select>
        {errors.situacionFamiliar && <span style={{ fontSize: '0.78rem', color: '#e53e3e' }}>{errors.situacionFamiliar}</span>}
      </div>

      <div className="l-form-group">
        <label className="l-form-label">2. ¿Tienes o planeas tener hijos?</label>
        <select className="l-form-select" value={form.hijos} onChange={e => set('hijos', e.target.value)}>
          <option value="">Selecciona...</option>
          <option>No tengo hijos</option>
          <option>1-2 hijos</option>
          <option>3 o más hijos</option>
          <option>Planeamos tenerlos</option>
        </select>
      </div>

      <div className="l-form-group">
        <label className="l-form-label">3. Ahorros familiares actuales *</label>
        <select className="l-form-select" value={form.ahorros} onChange={e => set('ahorros', e.target.value)}>
          <option value="">Selecciona...</option>
          <option>Menos de 10.000€</option>
          <option>10.000€ – 50.000€</option>
          <option>50.000€ – 150.000€</option>
          <option>Más de 150.000€</option>
        </select>
        {errors.ahorros && <span style={{ fontSize: '0.78rem', color: '#e53e3e' }}>{errors.ahorros}</span>}
      </div>

      <div className="l-form-group">
        <label className="l-form-label">4. Aportación mensual familiar posible</label>
        <select className="l-form-select" value={form.capacidad} onChange={e => set('capacidad', e.target.value)}>
          <option value="">Selecciona...</option>
          <option>Menos de 200€/mes</option>
          <option>200€ – 500€/mes</option>
          <option>500€ – 1.000€/mes</option>
          <option>Más de 1.000€/mes</option>
        </select>
      </div>

      <div className="l-form-group">
        <label className="l-form-label">5. ¿Cuál es vuestra mayor preocupación financiera como familia?</label>
        <textarea
          className="l-form-input"
          rows={3}
          placeholder="Descríbelo con tus palabras..."
          value={form.preocupacion}
          onChange={e => set('preocupacion', e.target.value)}
          style={{ resize: 'none' }}
        />
      </div>

      <div className="l-form-group">
        <label className="l-form-label">6. ¿Qué quieres haber construido para tu familia en 5-10 años?</label>
        <textarea
          className="l-form-input"
          rows={3}
          placeholder="Describe tu objetivo a largo plazo..."
          value={form.objetivo}
          onChange={e => set('objetivo', e.target.value)}
          style={{ resize: 'none' }}
        />
      </div>

      <div className="l-form-group">
        <label className="l-form-label">7. ¿Tenéis alguna planificación financiera familiar?</label>
        <select className="l-form-select" value={form.planificacion} onChange={e => set('planificacion', e.target.value)}>
          <option value="">Selecciona...</option>
          <option>No tenemos ningún plan</option>
          <option>Algo básico (seguros, cuenta ahorro)</option>
          <option>Tenemos un plan más estructurado</option>
        </select>
      </div>

      <div className="l-form-group">
        <label className="l-form-label">8. ¿Os comprometéis a seguir el sistema los 3 meses?</label>
        <select className="l-form-select" value={form.compromiso} onChange={e => set('compromiso', e.target.value)}>
          <option value="">Selecciona...</option>
          <option>Sí, ambos estamos comprometidos</option>
          <option>Necesitamos más información primero</option>
        </select>
      </div>

      <div className="l-form-group">
        <label className="l-form-label">9. El Plan Familiar cuesta 1.200€. ¿Podéis hacer esa inversión? *</label>
        <select className="l-form-select" value={form.inversion} onChange={e => set('inversion', e.target.value)}>
          <option value="">Selecciona...</option>
          <option>Sí, podemos invertir 1.200€</option>
          <option>Necesitamos pensarlo</option>
        </select>
        {errors.inversion && <span style={{ fontSize: '0.78rem', color: '#e53e3e' }}>{errors.inversion}</span>}
      </div>

      <div className="l-form-group">
        <label className="l-form-label">10. ¿Cuándo queréis empezar?</label>
        <select className="l-form-select" value={form.timing} onChange={e => set('timing', e.target.value)}>
          <option value="">Selecciona...</option>
          <option>Lo antes posible</option>
          <option>En los próximos 1-3 meses</option>
          <option>Todavía lo estamos valorando</option>
        </select>
      </div>

      <div style={{ borderTop: '1px solid #E0E0E0', paddingTop: '18px' }}>
        <p className="l-form-label" style={{ marginBottom: '14px' }}>11. Datos de contacto</p>
        <div className="l-form-row" style={{ marginBottom: '14px' }}>
          <div className="l-form-group">
            <input
              className="l-form-input"
              type="text"
              placeholder="Nombre completo *"
              value={form.nombre}
              onChange={e => set('nombre', e.target.value)}
            />
            {errors.nombre && <span style={{ fontSize: '0.78rem', color: '#e53e3e' }}>{errors.nombre}</span>}
          </div>
          <div className="l-form-group">
            <input
              className="l-form-input"
              type="email"
              placeholder="Email *"
              value={form.email}
              onChange={e => set('email', e.target.value)}
            />
            {errors.email && <span style={{ fontSize: '0.78rem', color: '#e53e3e' }}>{errors.email}</span>}
          </div>
        </div>
        <input
          className="l-form-input"
          type="tel"
          placeholder="Teléfono (opcional)"
          value={form.telefono}
          onChange={e => set('telefono', e.target.value)}
        />
      </div>

      <button type="submit" className="l-submit">Aplicar ahora →</button>
      <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#999', margin: 0 }}>
        Revisaré tu solicitud personalmente y te responderé en 48h.
      </p>
    </form>
  )
}

export default function FamiliarPage() {
  return (
    <div className="l-page">
      <Nav />

      {/* Sticky CTA */}
      <a href="#formulario" className="l-sticky">Solicitar acceso →</a>

      {/* ── HERO ── */}
      <section className="l-hero">
        <div className="l-container" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <p className="l-hero-label">Método Sin Decisiones — Plan Familiar</p>
          <h1>Construye un fondo familiar que proteja tu futuro y el de tus hijos sin depender del sistema</h1>
          <p className="l-hero-lead">
            Tus ahorros pierden valor. Las pensiones son inciertas. Y probablemente no existe ningún plan real
            para el futuro de tu familia. Aquí tienes un sistema simple para crear una base financiera sólida
            sin conocimientos técnicos.
          </p>

          {/* Mechanism flow */}
          <div className="l-flow">
            <div className="l-flow-step">
              <div className="l-flow-num">1</div>
              <div className="l-flow-title">Introduces 2 datos</div>
              <div className="l-flow-desc">Solo los datos que el sistema necesita. Sin análisis.</div>
            </div>
            <div className="l-flow-arrow">→</div>
            <div className="l-flow-step">
              <div className="l-flow-num">2</div>
              <div className="l-flow-title">Sistema calcula</div>
              <div className="l-flow-desc">Puntos de entrada y tamaño de posición. Automático.</div>
            </div>
            <div className="l-flow-arrow">→</div>
            <div className="l-flow-step">
              <div className="l-flow-num">3</div>
              <div className="l-flow-title">Tú ejecutas</div>
              <div className="l-flow-desc">Sigues las instrucciones. Sin decisiones ni dudas.</div>
            </div>
          </div>

          <a href="#formulario" className="l-btn">Solicitar acceso al programa familiar →</a>
        </div>
      </section>

      {/* ── PROBLEMA ── */}
      <section className="l-section">
        <div className="l-container">
          <p className="l-label">El problema</p>
          <h2 className="l-h2">Si tienes familia, esto te afecta más de lo que crees:</h2>
          <ul className="l-problem-list">
            {[
              ['✕', 'No sabes qué pensión tendrás en el futuro'],
              ['✕', 'Tus hijos probablemente lo tendrán peor que tú'],
              ['✕', 'No existe una estructura financiera familiar real'],
              ['✕', 'Tus ahorros no están trabajando con un plan claro'],
              ['✕', 'Todo depende de decisiones externas que no controlas'],
            ].map(([icon, text]) => (
              <li key={text} className="l-problem-item">
                <span className="l-problem-icon" style={{ color: '#ef4444' }}>{icon}</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── RUPTURA (warm) ── */}
      <section className="l-section-warm">
        <div className="l-container">
          <div className="l-warning-box">
            <h3>No es solo tu jubilación. Es el futuro de tus hijos.</h3>
            <div className="l-warning-item">
              <span style={{ fontWeight: 800, flexShrink: 0 }}>→</span>
              <span>Tus hijos empezarán desde cero si no construyes algo hoy.</span>
            </div>
            <div className="l-warning-item">
              <span style={{ fontWeight: 800, flexShrink: 0 }}>→</span>
              <span>Dependerán del mismo sistema incierto en el que estás tú ahora.</span>
            </div>
            <div className="l-warning-item">
              <span style={{ fontWeight: 800, flexShrink: 0 }}>→</span>
              <span>No habrá una base sobre la que construir. Solo improvisación generacional.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOLUCIÓN ── */}
      <section className="l-section">
        <div className="l-container">
          <p className="l-label">La solución</p>
          <h2 className="l-h2">Método Sin Decisiones — Plan Familiar</h2>
          <p className="l-body">Un sistema diseñado para crear un fondo familiar estructurado sin conocimientos financieros ni toma de decisiones complejas.</p>
          <div className="l-steps">
            {[
              ['1', 'Introduces 2 datos del mercado', 'No necesitas analizar nada. Solo registras los dos datos que el sistema necesita.'],
              ['2', 'El sistema calcula automáticamente', 'Los puntos de entrada se calculan solos. Sin interpretación, sin opiniones.'],
              ['3', 'La herramienta indica cuánto capital usar', 'Cada posición tiene su tamaño exacto. Gestionas el riesgo sin pensarlo.'],
              ['4', 'Tú solo ejecutas', 'Sigues las instrucciones. El sistema hace el trabajo. Sin decisiones.'],
            ].map(([n, title, desc]) => (
              <div key={n} className="l-step-box">
                <div className="l-step-num">{n}</div>
                <div className="l-step-title">{title}</div>
                <div className="l-step-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTADOS ── */}
      <section className="l-section-dark">
        <div className="l-container">
          <p className="l-label l-label-dark">Resultados</p>
          <h2 className="l-h2 l-h2-white">En 90 días:</h2>
          <ul className="l-result-list">
            {[
              'Tenéis vuestra estructura familiar funcionando',
              'Sabéis exactamente qué hacer en cada momento',
              'Dejáis de improvisar con el dinero de la familia',
              'Empezáis a construir algo que va más allá de vosotros',
            ].map(item => (
              <li key={item} className="l-result-item">
                <span style={{ color: '#1F7A63', fontWeight: 800, flexShrink: 0 }}>✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="l-cta-block">
            <a href="#formulario" className="l-btn">Solicitar acceso al programa familiar →</a>
          </div>
        </div>
      </section>

      {/* ── PARA QUIÉN ── */}
      <section className="l-section">
        <div className="l-container">
          <p className="l-label">Para quién es</p>
          <h2 className="l-h2">¿Es para vosotros?</h2>
          <div className="l-forwho-grid">
            <div className="l-forwho-yes">
              <p className="l-forwho-title" style={{ color: '#166534' }}>✓ Es para vosotros si...</p>
              {[
                'Tenéis familia o estáis pensando en tenerla',
                'Tenéis ahorros o capacidad de ahorro mensual',
                'No queréis que vuestros hijos dependan del sistema',
                'Buscáis algo práctico, sin teoría innecesaria',
                'Estáis dispuestos a seguir un sistema claro',
              ].map(item => (
                <div key={item} className="l-forwho-item">
                  <span style={{ color: '#16a34a', fontWeight: 800, flexShrink: 0 }}>✓</span>
                  <span style={{ color: '#166534', fontSize: '0.88rem' }}>{item}</span>
                </div>
              ))}
            </div>
            <div className="l-forwho-no">
              <p className="l-forwho-title" style={{ color: '#991b1b' }}>✕ No es para vosotros si...</p>
              {[
                'Buscáis dinero rápido',
                'No tenéis capacidad de ahorro',
                'No estáis dispuestos a seguir reglas',
                'No os preocupa el largo plazo',
              ].map(item => (
                <div key={item} className="l-forwho-item">
                  <span style={{ color: '#ef4444', fontWeight: 800, flexShrink: 0 }}>✕</span>
                  <span style={{ color: '#991b1b', fontSize: '0.88rem' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTEXTO ── */}
      <section className="l-section-warm">
        <div className="l-container">
          <div className="l-quote-box">
            <p>
              "Este sistema ya lo utilizo personalmente y lo estoy implementando en un grupo reducido
              de personas. El objetivo ahora es aplicarlo a estructuras familiares, documentar
              resultados reales y crear casos sólidos a largo plazo."
            </p>
          </div>
        </div>
      </section>

      {/* ── OFERTA ── */}
      <section className="l-section">
        <div className="l-container">
          <p className="l-label">El programa</p>
          <h2 className="l-h2">Programa Método Sin Decisiones — Plan Familiar</h2>
          <div className="l-offer-box">
            <div className="l-offer-header">
              <p style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.45)', marginBottom: '8px' }}>Inversión</p>
              <div className="l-offer-price">1.200€</div>
              <p className="l-offer-meta">Pago único · 3 meses de acompañamiento</p>
            </div>
            <div className="l-offer-body">
              <div className="l-offer-stats">
                <div className="l-offer-stat">
                  <p className="l-offer-stat-label">Duración</p>
                  <p className="l-offer-stat-value">3 meses</p>
                </div>
                <div className="l-offer-stat">
                  <p className="l-offer-stat-label">Objetivo</p>
                  <p className="l-offer-stat-value">Estructura familiar</p>
                </div>
              </div>
              <p className="l-include-title">Qué incluye:</p>
              <ul className="l-include-list">
                {[
                  'Sistema completo paso a paso para la unidad familiar',
                  'Herramienta de cálculo adaptada',
                  'Definición de estructura financiera familiar',
                  'Distribución de capital entre miembros',
                  'Acompañamiento directo durante todo el proceso',
                ].map(item => (
                  <li key={item} className="l-include-item">
                    <span style={{ color: '#1F7A63', fontWeight: 800, flexShrink: 0 }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="l-notice-box">
                <strong>Nota:</strong> No es un programa abierto. Estoy seleccionando un grupo reducido de familias
                para trabajar de forma directa y asegurar una implementación correcta.
              </div>
              <div className="l-cta-block">
                <a href="#formulario" className="l-btn l-btn-full">Solicitar acceso al programa familiar →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FORMULARIO ── */}
      <section id="formulario" className="l-section" style={{ background: '#F0F0F0' }}>
        <div className="l-container">
          <p className="l-label">Solicitud</p>
          <h2 className="l-h2">Solicitar acceso al programa familiar</h2>
          <p className="l-body">Completa el formulario y veré si encajas en este grupo.</p>
          <div className="l-form-box">
            <FamilyForm />
          </div>
        </div>
      </section>

      <footer className="l-footer">
        <p>© {new Date().getFullYear()} Jubilación Tranquila · <a href="/">Web principal</a></p>
      </footer>
    </div>
  )
}
