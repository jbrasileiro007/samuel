
import { useState } from 'react'
import { validate, buildUrl } from '../lib/whatsapp'
import { site } from '../config/site'
import Split from './Split'

const fields = [
  ['nome', 'Nome', 'text', 'name'],
  ['assunto', 'Assunto', 'text', ''],
  ['mensagem', 'Mensagem', 'textarea', '']
]

export default function Contact() {
  const [v, setV] = useState({ nome: '', assunto: '', mensagem: '' })
  const [err, setErr] = useState({})
  const [msg, setMsg] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const er = validate(v)
    setErr(er)
    setMsg('')

    if (Object.keys(er).length) return

    if (!site.whatsapp) {
      return setMsg('O número do WhatsApp do Samuel ainda não foi configurado em src/config/site.js.')
    }

    window.open(buildUrl(v), '_blank', 'noopener')
    setMsg('Abrindo o WhatsApp com a mensagem preenchida.')
  }

  return (
    <section className="contact" id="contato" data-bg="#0B1422">
      <Split as="h2" text="Fale com o Samuel" scroll />

      <form onSubmit={submit} noValidate>
        {fields.map(([k, l, t, ac]) => (
          <label key={k} className="field">
            <span>{l}</span>

            {t === 'textarea'
              ? <textarea
                  rows="4"
                  value={v[k]}
                  onChange={(e) => setV({ ...v, [k]: e.target.value })}
                  aria-invalid={!!err[k]}
                />
              : <input
                  type={t}
                  autoComplete={ac || 'off'}
                  value={v[k]}
                  onChange={(e) => setV({ ...v, [k]: e.target.value })}
                  aria-invalid={!!err[k]}
                />
            }

            {err[k] && <em role="alert">{err[k]}</em>}
          </label>
        ))}

        <button className="btn btn--solid magnetic" type="submit">
          Enviar pelo WhatsApp
        </button>

        <p className="form__msg" aria-live="polite">{msg}</p>
      </form>
    </section>
  )
}
