import { useEffect, useRef, useState } from 'react'
import { SERVICES } from '../data/services.js'
import { formatPrice } from '../lib/format.js'
import { useCart } from '../context/CartContext.jsx'
import ServiceArt from './art/ServiceArt.jsx'
import Reveal from './Reveal.jsx'

function ServiceCard({ service, index }) {
  const { add } = useCart()
  const [state, setState] = useState('idle') // idle | loading | success
  const btnRef = useRef(null)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const onAdd = () => {
    if (state !== 'idle') return
    setState('loading')
    timers.current.push(
      setTimeout(() => {
        add(service.id, btnRef.current)
        setState('success')
        timers.current.push(setTimeout(() => setState('idle'), 1500))
      }, 380)
    )
  }

  return (
    <Reveal
      as="article"
      className={`card card--${service.id} theme-${service.theme}`}
      delay={(index % 3) * 0.08}
      y={40}
    >
      <div className="card__art">
        <ServiceArt id={service.id} title={service.title} />
      </div>

      <div className="card__body">
        <span className="card__tag">{service.tag}</span>
        <h3 className="card__title">{service.title}</h3>
        <p className="card__desc">{service.desc}</p>
        <div className="card__foot">
          <div className="card__price-wrap">
            <span className="card__price">от {formatPrice(service.price)}</span>
            <span className="card__meta">{service.meta}</span>
          </div>
          <button
            ref={btnRef}
            type="button"
            className={`btn btn--${service.btn}`}
            data-state={state}
            onClick={onAdd}
            aria-label={`Добавить в корзину: ${service.title}`}
          >
            {state === 'success' ? 'Добавлено ✓' : 'В корзину'}
          </button>
        </div>
      </div>
    </Reveal>
  )
}

export default function Collection() {
  return (
    <section id="collection" className="collection">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--red">Коллекция</p>
          <h2 className="section-title">
            Шесть способов <em>подарить момент</em>
          </h2>
        </Reveal>

        <div className="grid">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
