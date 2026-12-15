import { Container, Icon } from '../components/ui'
import './DualRitual.css'

const READER_BULLETS = [
  'Zero ads, sidebars, or distracting recommendation carousels.',
  'Calm spacing that lets you read one short thought at a time.',
]

const WRITER_BULLETS = [
  'Menus fade away as soon as you start typing.',
  'Simple topic tags without breaking your flow.',
  'Ask the AI companion to challenge or sharpen an idea whenever you want.',
]

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="ritual__list">
      {items.map((item) => (
        <li key={item}>
          <Icon name="icon-bullet" width={11} height={14} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function DualRitual() {
  return (
    <section className="ritual" id="ritual" aria-labelledby="ritual-title" data-reveal>
      <Container className="ritual__inner">
        <header className="ritual__head">
          <p className="ritual__label">Reading &amp; Writing</p>
          <h2 className="ritual__title" id="ritual-title">
            Built for Quiet Focus
          </h2>
          <p className="ritual__sub">
            Whether you are reading someone else’s thought or capturing your own.
          </p>
        </header>

        <div className="ritual__grid">
          <article className="ritual-card">
            <header className="ritual-card__head">
              <p className="ritual-card__label">
                <Icon name="icon-reader" width={20} height={16} />
                Reading
              </p>
              <span className="ritual-card__chip">Unhurried</span>
            </header>
            <Bullets items={READER_BULLETS} />
          </article>

          <article className="ritual-card">
            <header className="ritual-card__head">
              <p className="ritual-card__label">
                <Icon name="icon-writer" width={18} height={18} />
                Writing
              </p>
              <span className="ritual-card__chip">Distraction-Free</span>
            </header>
            <Bullets items={WRITER_BULLETS} />
          </article>
        </div>
      </Container>
    </section>
  )
}
