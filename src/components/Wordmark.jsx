import { useLayoutEffect, useRef } from 'react'
import { stretch } from '../lib/stretch'

/**
 * One word in the site's lettering, filling its box. The letters under the pointer widen.
 * @param order which letters show, and in what order (positions in `text`)
 * @param slow take longer when the letters change places
 */
export default function Wordmark({ text, order, slow = false, className = '' }) {
  const svg = useRef(null)
  const word = useRef(null)
  const key = order.join(' ')

  useLayoutEffect(() => {
    word.current = stretch(svg.current, text, slow)
    return () => word.current.stop()
  }, [text, slow])

  useLayoutEffect(() => {
    word.current.show(key.split(' ').map(Number))
  }, [key, text, slow])

  return (
    <svg ref={svg} className={`wordmark ${className}`} aria-hidden="true" focusable="false">
      {[...text].map((_, i) => <path key={i} />)}
    </svg>
  )
}
