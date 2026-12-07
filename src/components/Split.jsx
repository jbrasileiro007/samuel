import { Fragment } from 'react'
// Divide o texto em palavras e letras para a tipografia cinética.
export default function Split({ text, as: Tag = 'span', className = '', scroll = false }) {
  return (
    <Tag className={`split ${className}`} aria-label={text} data-scroll={scroll ? '' : undefined}>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          <span className="word" aria-hidden="true"><span>{[...w].map((c, j) => <span className="char" key={j}>{c}</span>)}</span></span>{' '}
        </Fragment>
      ))}
    </Tag>
  )
}
