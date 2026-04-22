'use client'
import { useState } from 'react'

function RadioGroup({ label, name, options, value, onChange }) {
  return (
    <div className="space-y-3">
      <p className="font-bold text-[#0B1F3A] text-base">{label}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {options.map((opt) => (
          <label
            key={opt}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
              value === opt
                ? 'border-[#0B1F3A] bg-[#0B1F3A]/5 text-[#0B1F3A]'
                : 'border-gray-200 text-gray-600 hover:border-gray-300 bg-white'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(name, opt)}
              className="sr-only"
            />
            <span
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                value === opt ? 'border-[#0B1F3A]' : 'border-gray-300'
              }`}
            >
              {value === opt && <span className="w-2.5 h-2.5 rounded-full bg-[#0B1F3A]" />}
            </span>
            <span className="text-sm leading-snug">{opt}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

const INITIAL = {
  situacion: '',
  ahorros: '',
  capacidad: '',
  problema: '',
  objetivo: '',
  experiencia: '',
  compromiso: '',
  inversion: '',
  timing: '',
  nombre: '',
  email: '',
  telefono: '',
}

export default function IndividualForm() {
  const [form, setForm] = useState(INITIAL)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const set = (name, value) => setForm((f) => ({ ...f, [name]: value }))

  const validate = () => {
    const e = {}
    if (!form.nombre.trim()) e.nombre = 'Campo obligatorio'
    if (!form.email.trim()) e.email = 'Campo obligatorio'
    if (!form.situacion) e.situacion = 'Selecciona una opción'
    if (!form.ahorros) e.ahorros = 'Selecciona una opción'
    if (!form.inversion) e.inversion = 'Selecciona una opción'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    const lines = [
      `SOLICITUD INDIVIDUAL — Jubilación Tranquila`,
      ``,
      `Nombre: ${form.nombre}`,
      `Email: ${form.email}`,
      `Teléfono: ${form.telefono}`,
      ``,
      `1. Situación actual: ${form.situacion}`,
      `2. Ahorros actuales: ${form.ahorros}`,
      `3. Capacidad mensual: ${form.capacidad}`,
      `4. Problema principal: ${form.problema}`,
      `5. Objetivo: ${form.objetivo}`,
      `6. Experiencia en inversión: ${form.experiencia}`,
      `7. Compromiso: ${form.compromiso}`,
      `8. Inversión en el programa: ${form.inversion}`,
      `9. Timing: ${form.timing}`,
    ].join('\n')

    const subject = encodeURIComponent('Solicitud de acceso — Método Sin Decisiones (Individual)')
    const body = encodeURIComponent(lines)
    window.open(`mailto:aplicaciones@jubilaciontranquila.es?subject=${subject}&body=${body}`)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-4">✓</div>
        <h3 className="text-2xl font-black text-[#0B1F3A] mb-3">Solicitud enviada</h3>
        <p className="text-gray-600 text-lg max-w-md mx-auto">
          Revisaré tu solicitud y me pondré en contacto contigo en 48 horas.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Q1 */}
      <div>
        <RadioGroup
          label="1. ¿Cuál es tu situación profesional actual?"
          name="situacion"
          options={['Empleado por cuenta ajena', 'Autónomo / Freelance', 'Empresario / Directivo', 'Otro']}
          value={form.situacion}
          onChange={set}
        />
        {errors.situacion && <p className="text-red-500 text-sm mt-1">{errors.situacion}</p>}
      </div>

      {/* Q2 */}
      <div>
        <RadioGroup
          label="2. ¿Cuántos ahorros tienes actualmente?"
          name="ahorros"
          options={['Menos de 10.000€', '10.000€ – 50.000€', '50.000€ – 150.000€', 'Más de 150.000€']}
          value={form.ahorros}
          onChange={set}
        />
        {errors.ahorros && <p className="text-red-500 text-sm mt-1">{errors.ahorros}</p>}
      </div>

      {/* Q3 */}
      <RadioGroup
        label="3. ¿Cuánto puedes aportar mensualmente?"
        name="capacidad"
        options={['Menos de 200€/mes', '200€ – 500€/mes', '500€ – 1.000€/mes', 'Más de 1.000€/mes']}
        value={form.capacidad}
        onChange={set}
      />

      {/* Q4 */}
      <div className="space-y-3">
        <label className="block font-bold text-[#0B1F3A] text-base">
          4. ¿Cuál es tu mayor preocupación respecto a tu jubilación?
        </label>
        <textarea
          rows={3}
          placeholder="Descríbelo con tus palabras..."
          value={form.problema}
          onChange={(e) => set('problema', e.target.value)}
          className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#0B1F3A] resize-none"
        />
      </div>

      {/* Q5 */}
      <div className="space-y-3">
        <label className="block font-bold text-[#0B1F3A] text-base">
          5. ¿Qué quieres conseguir con este programa?
        </label>
        <textarea
          rows={3}
          placeholder="Describe tu objetivo principal..."
          value={form.objetivo}
          onChange={(e) => set('objetivo', e.target.value)}
          className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#0B1F3A] resize-none"
        />
      </div>

      {/* Q6 */}
      <RadioGroup
        label="6. ¿Tienes experiencia invirtiendo?"
        name="experiencia"
        options={['Ninguna', 'He invertido algo, sin sistema', 'Tengo experiencia pero quiero mejorar']}
        value={form.experiencia}
        onChange={set}
      />

      {/* Q7 */}
      <RadioGroup
        label="7. Si accedes, ¿te comprometes a seguir el sistema durante 3 meses?"
        name="compromiso"
        options={['Sí, estoy comprometido', 'Necesito más información primero']}
        value={form.compromiso}
        onChange={set}
      />

      {/* Q8 */}
      <div>
        <RadioGroup
          label="8. El programa tiene un coste de 500€. ¿Puedes hacer esa inversión?"
          name="inversion"
          options={['Sí, puedo invertir 500€', 'Necesito pensarlo']}
          value={form.inversion}
          onChange={set}
        />
        {errors.inversion && <p className="text-red-500 text-sm mt-1">{errors.inversion}</p>}
      </div>

      {/* Q9 */}
      <RadioGroup
        label="9. ¿Cuándo quieres empezar?"
        name="timing"
        options={['Quiero empezar lo antes posible', 'En los próximos 1-3 meses', 'Todavía lo estoy valorando']}
        value={form.timing}
        onChange={set}
      />

      {/* Contact */}
      <div className="pt-4 border-t border-gray-200 space-y-4">
        <p className="font-bold text-[#0B1F3A] text-base">10. Tus datos de contacto</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <input
              type="text"
              placeholder="Nombre completo *"
              value={form.nombre}
              onChange={(e) => set('nombre', e.target.value)}
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0B1F3A]"
            />
            {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>}
          </div>
          <div>
            <input
              type="email"
              placeholder="Email *"
              value={form.email}
              onChange={(e) => set('email', e.target.value)}
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0B1F3A]"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
        </div>
        <input
          type="tel"
          placeholder="Teléfono (opcional)"
          value={form.telefono}
          onChange={(e) => set('telefono', e.target.value)}
          className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0B1F3A]"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-[#1F7A63] text-white py-5 rounded-xl text-lg font-black hover:bg-[#186652] transition-colors"
      >
        Aplicar ahora →
      </button>
      <p className="text-center text-gray-400 text-sm">
        Revisaré tu solicitud personalmente y te responderé en 48h.
      </p>
    </form>
  )
}
