import { Container, Icon } from '../components/ui'
import type { IconName } from '../components/ui'
import { PILLARS } from '../data/content'
import './Pillars.css'

const CHAMBERS = [
  { icon: 'icon-thought-plate' },
  { icon: 'icon-bookshelf' },
  { icon: 'icon-quill' },
  { icon: 'icon-salon' },
] as const satisfies readonly { icon: IconName }[]

export function Pillars() {
  const [plate, shelves, quill, salon] = PILLARS
  const cards = [
    { pillar: plate, icon: CHAMBERS[0].icon, width: 17, height: 15, mod: 'pillar--a' },
    { pillar: shelves, icon: CHAMBERS[1].icon, width: 15, height: 18, mod: 'pillar--b' },
    { pillar: quill, icon: CHAMBERS[2].icon, width: 15, height: 13, mod: 'pillar--c' },
    { pillar: salon, icon: CHAMBERS[3].icon, width: 17, height: 17, mod: 'pillar--d' },
  ] as const

  return (
    <section className="pillars" id="pillars" aria-labelledby="pillars-title" data-reveal>
      <Container className="pillars__inner">
        <header className="pillars__head">
          <div className="pillars__heading">
            <p className="pillars__label">How It Works</p>
            <h2 className="pillars__title" id="pillars-title">
              Four Simple Parts
            </h2>
          </div>
          <p className="pillars__lede">
            Everything you need to capture, organize, explore, and share—without clutter.
          </p>
        </header>

        <div className="pillars__grid">
          {cards.map(({ pillar, icon, width, height, mod }) => (
            <article className={`pillar ${mod}`} key={pillar.chamber}>
              <div className="pillar__head">
                <span className="pillar__icon">
                  <Icon name={icon} width={width} height={height} />
                </span>
                <div className="pillar__meta">
                  <p className="pillar__chamber">{pillar.chamber}</p>
                  <h3 className="pillar__name">{pillar.title}</h3>
                </div>
              </div>
              <p className="pillar__body">{pillar.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
