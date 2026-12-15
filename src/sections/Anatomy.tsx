import { Container, Icon } from '../components/ui'
import { ANATOMY_FEATURES } from '../data/content'
import './Anatomy.css'

export function Anatomy() {
  return (
    <section className="anatomy" id="anatomy" aria-labelledby="anatomy-title" data-reveal>
      <Container className="anatomy__inner">
        <header className="anatomy__head">
          <p className="anatomy__label">Inside a Note</p>
          <h2 className="anatomy__title" id="anatomy-title">
            What a Thought Card Looks Like
          </h2>
          <p className="anatomy__sub">
            Clean, calm, and structured so a single idea is easy to write and return to later.
          </p>
        </header>

        <div className="anatomy__grid">
          <article className="anatomy-card">
            <div className="anatomy-card__callout anatomy-card__callout--head">
              <div className="anatomy-card__ident">
                <span className="anatomy-card__eyebrow">
                  <span className="anatomy-card__dot" aria-hidden="true" />
                  Sample Note
                </span>
                <p className="anatomy-card__name">On Solitude</p>
              </div>
              <div className="anatomy-card__state">
                <span className="anatomy-card__state-chip">
                  <Icon name="icon-private-lock" width={9} height={11} />
                  Private
                </span>
              </div>
            </div>

            <div className="anatomy-card__callout anatomy-card__callout--body">
              <p className="anatomy-card__quote">
                “The house was quiet, and the world was calm. The reader became the book.”
              </p>
              <p className="anatomy-card__prose">
                When the surrounding noise stops, you stop performing for others and start
                thinking clearly for yourself.
              </p>
            </div>
          </article>

          <div className="anatomy__features">
            {ANATOMY_FEATURES.map((feature) => (
              <article className="anatomy-feature" key={feature.index}>
                <div className="anatomy-feature__head">
                  <span className="anatomy-feature__index" aria-hidden="true">
                    {feature.index}
                  </span>
                  <h3 className="anatomy-feature__title">{feature.title}</h3>
                </div>
                <p className="anatomy-feature__body">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
