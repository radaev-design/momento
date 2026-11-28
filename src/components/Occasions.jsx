import { useCart } from '../context/CartContext.jsx'
import { SERVICES_BY_ID } from '../data/services.js'
import { formatPrice } from '../lib/format.js'
import Reveal from './Reveal.jsx'

const SETS = [
  { id: 'her', who: 'Для неё', text: 'Нежное видео и портрет в стиле открытки: чтобы пересматривать и вешать на стену.', items: ['video', 'illustration'], cls: 'occ--1' },
  { id: 'him', who: 'Для него', text: 'Именной худи и цифровая открытка с голосом — тёплый подарок без лишней сентиментальности.', items: ['hoodie', 'card'], cls: 'occ--2' },
  { id: 'parents', who: 'Для родителей', text: 'Сайт-история с семейными фото и музыкой: открывается за столом с телефона.', items: ['site'], cls: 'occ--3' },
  { id: 'team', who: 'Для команды', text: 'Новогодние наборы «Момент» для коллег: одна коробка — один человек, одна история.', items: ['box'], cls: 'occ--4' },
]

export default function Occasions() {
  const { addMany, openCart } = useCart()

  const pick = (items) => {
    addMany(items)
    openCart('cart')
  }

  return (
    <section id="occasions" className="occasions">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--red">Поводы</p>
          <h2 className="section-title">
            Подберём подарок <em>для своего человека</em>
          </h2>
        </Reveal>

        <div className="occ-grid">
          {SETS.map((s, i) => {
            const total = s.items.reduce((sum, id) => sum + SERVICES_BY_ID[id].price, 0)
            return (
              <Reveal as="article" key={s.id} className={`occ ${s.cls}`} delay={(i % 2) * 0.08}>
                <span className="occ__idx" aria-hidden="true">0{i + 1}</span>
                <h3 className="occ__who">{s.who}</h3>
                <p className="occ__text">{s.text}</p>
                <ul className="occ__items">
                  {s.items.map((id) => (
                    <li key={id}>{SERVICES_BY_ID[id].title}</li>
                  ))}
                </ul>
                <button type="button" className="btn btn--primary occ__btn" onClick={() => pick(s.items)}>
                  Добавить · {formatPrice(total)}
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
