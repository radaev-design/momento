import { useCart } from '../context/CartContext.jsx'
import { BUNDLES, ITEMS_BY_ID, bundleWorth } from '../data/services.js'
import { formatPrice } from '../lib/format.js'
import Reveal from './Reveal.jsx'

export default function Bundles() {
  const { add, openCart } = useCart()

  const pick = (b) => {
    add({ id: b.id, tier: 'set', opts: [] })
    openCart('cart')
  }

  return (
    <section id="bundles" className="occasions">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--red">Подарочные наборы</p>
          <h2 className="section-title">
            Готовые комплекты <em>с выгодой</em>
          </h2>
        </Reveal>

        <div className="occ-grid">
          {BUNDLES.map((b, i) => {
            const saving = bundleWorth(b) - b.price
            return (
              <Reveal as="article" key={b.id} className={`occ ${b.cls}`} delay={(i % 2) * 0.08}>
                <span className="occ__idx" aria-hidden="true">0{i + 1}</span>
                <h3 className="occ__who">{b.title}</h3>
                <p className="occ__text">{b.text}</p>
                <ul className="occ__items">
                  {b.parts.map(([id]) => (
                    <li key={id}>{ITEMS_BY_ID[id].title}</li>
                  ))}
                </ul>
                <p className="occ__meta">Срок: {b.days}{saving > 0 ? ` · выгода ${formatPrice(saving)}` : ''}</p>
                <button type="button" className="btn btn--primary occ__btn" onClick={() => pick(b)}>
                  Выбрать · {b.id === 'b-all' ? 'от ' : ''}{formatPrice(b.price)}
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
