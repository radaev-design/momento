import Reveal from './Reveal.jsx'
import { useCart } from '../context/CartContext.jsx'
import { ORDER_EMAIL } from '../lib/order.js'

export default function FinalCta() {
  const { openCart } = useCart()
  return (
    <section className="final">
      <div className="container">
        <Reveal className="final__inner">
          <h2 className="final__title">
            Расскажите свою историю — <em>мы упакуем её в подарок</em>
          </h2>
          <div className="final__actions">
            <a href="#collection" className="btn btn--light">Выбрать подарок</a>
            <button type="button" className="btn btn--ghost" onClick={() => openCart('checkout')}>Индивидуальный заказ</button>
            <a href={`mailto:${ORDER_EMAIL}`} className="btn btn--ghost">Написать нам</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
