import { useEffect, useState } from 'react'
import { check, tokens, trainedOn } from '../lib/spam'
import { example, samples } from '../data/messages'

const LIMIT = 160 // one text message

// Cut the message into plain pieces and words that counted. `k` (0 to 1) is how much a word counted next to the strongest one.
function pieces(text, terms) {
  const push = new Map(terms.map((t) => [t.term, t.push / t.tf]))
  const most = Math.max(0.3, ...[...push.values()].map(Math.abs))
  const out = []
  let from = 0
  for (const { raw, at, term } of tokens(text)) {
    if (at < from) continue
    const p = push.get(term) ?? 0
    const k = Math.abs(p) / most
    if (k < 0.3) continue
    if (at > from) out.push({ text: text.slice(from, at) })
    // an amount is marked whole: £500, not £
    const word = term === '(money)' ? text.slice(at).match(/^.\s?[\d.,]*\d|^./)[0] : raw
    out.push({ text: word, side: p > 0 ? 'spam' : 'real', k })
    from = at + word.length
  }
  out.push({ text: text.slice(from) })
  return out
}

const list = (words) => words.join(words.length > 2 ? ', ' : ' and ').replace(/, ([^,]*)$/, ' and $1')

function reading(text, { terms, score, known }) {
  if (!text.trim()) return { verdict: 'Nothing to check yet', why: 'Type a message, or pick an example.' }
  if (!known) return { verdict: 'Can’t tell', why: 'None of these words were in the sample texts. Try a longer message.' }
  const isSpam = score >= 0.5
  const percent = Math.min(99, Math.round((isSpam ? score : 1 - score) * 100))
  const said = new Map(tokens(text).map((t) => [t.term, t.term === '(money)' ? `the ${t.raw} sign` : `“${t.raw}”`]))
  const top = terms.filter((t) => t.push > 0 === isSpam).sort((a, b) => Math.abs(b.push) - Math.abs(a.push)).slice(0, 3).map((t) => said.get(t.term))
  return { verdict: `${isSpam ? 'Spam' : 'Not spam'}, ${percent}% sure`, why: `${list(top).replace(/^t/, 'T')} counted most.` }
}

// The words that sway the model stretch, the way the name does.
export default function Checker() {
  const [text, setText] = useState(example)
  const [touched, setTouched] = useState(false)
  const [spoken, setSpoken] = useState('')
  const result = check(text)
  const { verdict, why } = reading(text, result)

  // a screen reader hears the verdict once the typing stops, not on every letter
  useEffect(() => {
    if (!touched) return
    const id = setTimeout(() => setSpoken(`${verdict}. ${why}`), 700)
    return () => clearTimeout(id)
  }, [touched, verdict, why])

  const write = (value) => {
    setTouched(true)
    setText(value.replace(/\n/g, ' '))
  }

  return (
    <section className="checker" id="spamshield" aria-labelledby="checker-h">
      <div className="checker__top">
        <h2 id="checker-h">Is this text spam? Ask SpamShield</h2>
        <div className="checker__in">
          <label htmlFor="sms">Type a text message. Words that sway the model stretch.</label>
          <textarea id="sms" rows={2} maxLength={LIMIT} value={text} spellCheck={false} autoComplete="off" onChange={(e) => write(e.target.value)} />
          <div className="checker__samples" role="group" aria-label="Example messages">
            {samples.map((s) => (
              <button key={s.name} type="button" aria-pressed={text === s.text} onClick={() => write(s.text)}>{s.name}</button>
            ))}
          </div>
        </div>
      </div>

      <p className="checker__out" aria-hidden="true">
        {pieces(text, result.terms).map((p, i) =>
          p.side ? <mark key={i} className={`is-${p.side}`} style={{ '--k': p.k.toFixed(2) }}>{p.text}</mark> : <span key={i}>{p.text}</span>,
        )}
      </p>

      <div className="checker__foot">
        <p className="checker__verdict"><b>{verdict}</b><span>{why}</span></p>
        <p className="checker__key" aria-hidden="true"><mark className="is-spam">Filled</mark> points to spam, <mark className="is-real">underlined</mark> to a real message.</p>
        <p>
          This is a small version of <b>SpamShield</b>, my SMS spam detector. The full project runs Naive Bayes on TF-IDF in a
          Flask service, behind a Node.js API, with a React site and a React Native app.
        </p>
        <p>It learned from {trainedOn} sample texts written for this page. It runs in your browser, so nothing you type is sent anywhere.</p>
      </div>
      <p className="sr-only" role="status">{spoken}</p>
    </section>
  )
}
