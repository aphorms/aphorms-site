import { Container, Icon } from '../components/ui'
import { PEACE_TENET, TENETS } from '../data/content'
import './Tenets.css'

export function Tenets() {
  return (
    <section className="tenets" id="tenets" aria-labelledby="tenets-title" data-reveal>
      <Container className="tenets__inner">
        <header className="tenets__head">
          <p className="tenets__label">
            <Icon name="icon-tenet-label" width={17} height={17} />
            Core Principles
          </p>
          <h2 className="tenets__title" id="tenets-title">
            Five Quiet Commitments
          </h2>
          <p className="tenets__sub">
            In a web built for clicks, Aphorms gives your thinking room to stay honest.
          </p>
        </header>

        <div className="tenets__grid">
          {TENETS.map((tenet) => (
            <article className="tenet" key={tenet.numeral}>
              <div className="tenet__top">
                <div className="tenet__head-row">
                  <span className="tenet__numeral" aria-hidden="true">
                    {tenet.numeral}
                  </span>
                  <span className="tenet__chip">{tenet.eyebrow}</span>
                </div>
                <h3 className="tenet__name">{tenet.title}</h3>
                <p className="tenet__body">{tenet.body}</p>
              </div>
            </article>
          ))}

          <article className="tenet tenet--peace">
            <div className="tenet__top">
              <div className="tenet__head-row">
                <span className="tenet__numeral tenet__numeral--pale" aria-hidden="true">
                  {PEACE_TENET.numeral}
                </span>
                <span className="tenet__chip tenet__chip--pill">{PEACE_TENET.eyebrow}</span>
              </div>
              <h3 className="tenet__name tenet__name--dark">{PEACE_TENET.title}</h3>
              <p className="tenet__body tenet__body--dark">{PEACE_TENET.body}</p>
            </div>
          </article>
        </div>
      </Container>
    </section>
  )
}
