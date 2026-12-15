import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { Container, Icon, Insignia } from '../components/ui'
import './Invitation.css'

/** Section 7 — Grand Invitation (the only dark band). */
export function Invitation() {
  const emailId = useId()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = email.trim()

    if (!trimmed) {
      setMessage('Enter an email address for early access.')
      setIsError(true)
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setMessage('That address does not look complete.')
      setIsError(true)
      return
    }

    setMessage('Recorded in this preview. Early access opens soon at aphorms.casa.')
    setIsError(false)
  }

  return (
    <section className="invite" id="invitation" aria-labelledby="invite-title" data-reveal>
      <span className="invite__halo" aria-hidden="true" />

      <Container className="invite__inner">
        <Insignia size={36} variant="gold" />

        <h2 className="invite__title" id="invite-title">
          Ready for a calmer place to think?
        </h2>

        <p className="invite__sub">
          Leave your address for early access to private notes, thoughtful AI dialogue,
          and unhurried sharing.
        </p>

        <form className="invite__form" onSubmit={handleSubmit} noValidate>
          <label className="visually-hidden" htmlFor={emailId}>
            Email address
          </label>
          <input
            className="invite__input"
            id={emailId}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@domain.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setMessage('')
              setIsError(false)
            }}
            aria-describedby={`${emailId}-status`}
            aria-invalid={isError}
          />
          <button className="invite__cta" type="submit">
            <Icon name="icon-affix-seal" width={15} height={14} />
            Notify Me
          </button>
        </form>

        <p
          className={isError ? 'invite__status invite__status--error' : 'invite__status'}
          id={`${emailId}-status`}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>
      </Container>
    </section>
  )
}
