import { useState } from 'react'
import { formEndpoint, links } from '../data/config'

const problems = {
  name: (v) => (v.trim() ? '' : 'Write your name, so I know who to answer.'),
  email: (v) => (/^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Write a full email address, like name@company.com.'),
  message: (v) => (v.trim() ? '' : 'Write a few words about the role.'),
}

function Field({ name, label, error, area, ...rest }) {
  const Tag = area ? 'textarea' : 'input'
  return (
    <div className={`field${area ? ' field--wide' : ''}`}>
      <label htmlFor={`f-${name}`}>{label}</label>
      <Tag id={`f-${name}`} name={name} aria-invalid={error ? true : undefined} aria-describedby={error ? `f-${name}-err` : undefined} {...rest} />
      {error && <p className="field__error" id={`f-${name}-err`}>{error}</p>}
    </div>
  )
}

// With a formEndpoint in config.js the form posts there; without one it opens the visitor's mail app, filled in.
export default function Contact() {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  const clear = (e) => {
    const { name } = e.target
    if (errors[name]) setErrors({ ...errors, [name]: '' })
  }

  const send = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const found = Object.fromEntries(Object.entries(problems).map(([k, test]) => [k, test(data[k])]))
    setErrors(found)
    const first = Object.keys(found).find((k) => found[k])
    if (first) {
      setStatus('')
      form.elements[first].focus()
      return
    }

    if (!formEndpoint) {
      const from = data.company.trim() ? `${data.name}, ${data.company}` : data.name
      const subject = encodeURIComponent(`Message from ${from}`)
      const body = encodeURIComponent(`${data.message}\n\n${from}\n${data.email}`)
      window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
      setStatus(`Your mail app should open with the message ready to send. If it doesn’t, write to ${links.email}.`)
      return
    }

    setBusy(true)
    try {
      const res = await fetch(formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) throw new Error(res.statusText)
      form.reset()
      setStatus('Your message is sent. I reply by email.')
    } catch {
      setStatus(`The message didn’t go through. Try again, or write to ${links.email}.`)
    }
    setBusy(false)
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <div className="contact__text">
        <h2 id="contact-h">Write to me about a role</h2>
        <p>Software development or AI/ML engineering, full-time or as an internship. I reply by email.</p>
        <p><a className="contact__mail" href={`mailto:${links.email}`}>{links.email}</a></p>
      </div>
      <form onSubmit={send} onInput={clear} noValidate>
        <Field name="name" label="Your name" autoComplete="name" required error={errors.name} />
        <Field name="email" label="Your email" type="email" autoComplete="email" required error={errors.email} />
        <Field name="message" label="Message" area rows={4} required error={errors.message} />
        <Field name="company" label="Company or team (optional)" autoComplete="organization" />
        <button className="btn btn--fill btn--send" type="submit" disabled={busy}>
          Send a message
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v14h-3.500V11L7 19.500 4.500 17 13 8.500H5z" /></svg>
        </button>
        <p className="form__status" role="status">{status}</p>
      </form>
    </section>
  )
}
