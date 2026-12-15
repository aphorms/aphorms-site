import { useId, useState } from 'react'
import { Container, Icon } from '../components/ui'
import './Sandbox.css'

const DEFAULT_TITLE = 'On the Quietness of Dawn'
const DEFAULT_BODY =
  'Silence is not the absence of sound, but the presence of attention.'

/**
 * Section 6 — Interactive Taste Test.
 * The only live widget on the page: typing updates the note draft,
 * and saving gives explicit local preview feedback.
 */
export function Sandbox() {
  const titleId = useId()
  const bodyId = useId()

  const [title, setTitle] = useState(DEFAULT_TITLE)
  const [body, setBody] = useState(DEFAULT_BODY)
  const [sealed, setSealed] = useState(false)
  /* SPEC §7: saving increments the draft note number rather than reusing one. */
  const [plateNo, setPlateNo] = useState(408)

  const handleTitle = (value: string) => {
    setTitle(value)
    setSealed(false)
  }

  const handleBody = (value: string) => {
    setBody(value)
    setSealed(false)
  }

  const handleAffix = () => {
    setSealed(true)
    setPlateNo((current) => current + 1)
  }

  return (
    <section className="sandbox" id="sandbox" aria-labelledby="sandbox-title" data-reveal>
      <Container className="sandbox__inner">
        <header className="sandbox__head">
          <p className="sandbox__label">Try It Now</p>
          <h2 className="sandbox__title" id="sandbox-title">
            Write a Short Thought
          </h2>
          <p className="sandbox__sub">
            Type an idea below to preview how a private note feels on the page.
          </p>
        </header>

        <div className="sandbox-card">
          <div className="sandbox-card__head">
            <p className="sandbox-card__status">
              <span className="sandbox-card__dot" aria-hidden="true" />
              Live Note Preview
            </p>
            <p className="sandbox-card__engine">aphorms.casa</p>
          </div>

          <div className="sandbox-card__fields">
            <div className="field">
              <label className="visually-hidden" htmlFor={titleId}>
                Thought title
              </label>
              <input
                className="field__title"
                id={titleId}
                type="text"
                value={title}
                placeholder="Name this thought"
                onChange={(event) => handleTitle(event.target.value)}
              />
            </div>

            <div className="field">
              <label className="visually-hidden" htmlFor={bodyId}>
                Thought body
              </label>
              <textarea
                className="field__body"
                id={bodyId}
                rows={4}
                value={body}
                placeholder="Write without an audience in mind…"
                onChange={(event) => handleBody(event.target.value)}
              />
            </div>
          </div>

          <div className="sandbox-deck">
            <div className="sandbox-deck__meta">
              <span className="sandbox-deck__chip">Personal Note</span>
              <span className="sandbox-deck__folio">
                {sealed ? `Saved as Note #${plateNo}` : 'Draft • Private to you'}
              </span>
            </div>

            <button className="sandbox-deck__cta" type="button" onClick={handleAffix}>
              <Icon name="icon-stamp" width={15} height={14} />
              {sealed ? 'Saved' : 'Save Note'}
            </button>
          </div>

          <p className="sandbox-card__feedback" role="status" aria-live="polite">
            {sealed
              ? 'Saved privately in this preview. Edit any field to continue drafting.'
              : ''}
          </p>
        </div>
      </Container>
    </section>
  )
}
