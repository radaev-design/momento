import { REVIEWS } from '../data/reviews.js'
import Reveal from './Reveal.jsx'

const DEMO = [
  { name: 'Имя клиента', service: 'Реставрация старых фотографий' },
  { name: 'Имя клиента', service: 'Персональный сайт в подарок' },
  { name: 'Имя клиента', service: 'AI-видео по индивидуальному сценарию' },
].map((d) => ({
  ...d,
  demo: true,
  text: 'Здесь появится отзыв клиента: что понравилось в работе и как отреагировал получатель подарка.',
}))

export default function Reviews() {
  const items = REVIEWS.length ? REVIEWS : DEMO
  return (
    <section id="reviews" className="collection reviews">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--red">Отзывы</p>
          <h2 className="section-title">
            Что говорят <em>наши клиенты</em>
          </h2>
        </Reveal>

        <div className="rev-grid">
          {items.map((r, i) => (
            <Reveal as="figure" key={i} className="rev" delay={(i % 3) * 0.06}>
              {r.demo && <span className="rev__badge">Пример оформления</span>}
              <blockquote>{r.text}</blockquote>
              <figcaption>
                <strong>{r.name}</strong>
                <span>{r.service}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
        {!REVIEWS.length && (
          <p className="rev-note">Это макет блока: реальные отзывы клиентов появятся здесь после первых заказов.</p>
        )}
      </div>
    </section>
  )
}
