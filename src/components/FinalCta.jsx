import Reveal from './Reveal.jsx'
import { ORDER_EMAIL } from '../lib/order.js'

export default function FinalCta() {
  return (
    <section className="final">
      <div className="container">
        <Reveal className="final__inner">
          <h2 className="final__title">
            Расскажите свою историю — <em>мы упакуем её в подарок</em>
          </h2>
          <div className="final__actions">
            <a href="#collection" className="btn btn--light">Создать свой подарок</a>
            <a href={`mailto:${ORDER_EMAIL}`} className="btn btn--ghost">Написать нам</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
