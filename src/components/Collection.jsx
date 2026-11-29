import { useEffect, useRef, useState } from 'react'
import { CATEGORIES, SERVICES, TIERS, unitPrice } from '../data/services.js'
import { formatPrice } from '../lib/format.js'
import { useCart } from '../context/CartContext.jsx'
import ServiceArt from './art/ServiceArt.jsx'
import Reveal from './Reveal.jsx'

const BTN = { red: 'light', cherry: 'light', champagne: 'dark' }
const CAT_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]))

function ServiceCard({ service, index }) {
  const { add } = useCart()
  const [tier, setTier] = useState('standard')
  const [opts, setOpts] = useState([])
  const [state, setState] = useState('idle') // idle | loading | success
  const btnRef = useRef(null)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const ti = TIERS.findIndex((t) => t.id === tier)
  const [, days, text] = service.tiers[ti]
  const unit = unitPrice(service.id, tier, opts)
  const toggle = (id) => setOpts((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))

  const onAdd = () => {
    if (state !== 'idle') return
    setState('loading')
    timers.current.push(
      setTimeout(() => {
        add({ id: service.id, tier, opts }, btnRef.current)
        setState('success')
        timers.current.push(setTimeout(() => setState('idle'), 1500))
      }, 380)
    )
  }

  return (
    <Reveal as="article" className={`card pcard theme-${service.theme}`} delay={(index % 3) * 0.08} y={40}>
      <div className="card__art">
        <ServiceArt id={service.art} title={service.title} />
      </div>

      <div className="card__body">
        <span className="card__tag">{CAT_LABEL[service.cat]}</span>
        <h3 className="card__title">{service.title}</h3>
        <p className="card__desc">{service.desc}</p>

        <div className="tiers" role="group" aria-label={`Пакет: ${service.title}`}>
          {TIERS.map((t, i) => (
            <button key={t.id} type="button" className="tier" aria-pressed={tier === t.id} onClick={() => setTier(t.id)}>
              <span>{t.label}</span>
              <b>{formatPrice(service.tiers[i][0])}</b>
            </button>
          ))}
        </div>
        <p className="pcard__tier">{text} · {days}</p>

        <details className="pdetails">
          <summary>Что входит и допы</summary>
          <ul>
            {service.includes.map((x) => <li key={x}>{x}</li>)}
          </ul>
          <div className="popts">
            {service.options.map(([id, label, price]) => (
              <label key={id} className="popt">
                <input type="checkbox" checked={opts.includes(id)} onChange={() => toggle(id)} />
                <span>{label}</span>
                <em>+{formatPrice(price)}</em>
              </label>
            ))}
          </div>
        </details>

        <div className="card__foot">
          <div className="card__price-wrap">
            <span className="card__price">{formatPrice(unit)}</span>
            <span className="card__meta">{days}</span>
          </div>
          <button
            ref={btnRef}
            type="button"
            className={`btn btn--${BTN[service.theme] || 'primary'}`}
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
  const { openCart } = useCart()
  const [cat, setCat] = useState('all')
  const list = cat === 'all' ? SERVICES : SERVICES.filter((s) => s.cat === cat)

  return (
    <section id="collection" className="collection">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--red">Каталог</p>
          <h2 className="section-title">
            Цифровые подарки, <em>созданные для одного человека</em>
          </h2>
        </Reveal>

        <div className="filters" role="group" aria-label="Категории">
          {[{ id: 'all', label: 'Все' }, ...CATEGORIES].map((c) => (
            <button key={c.id} type="button" className="filter" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
              {c.label}
            </button>
          ))}
        </div>

        <div className="pgrid">
          {list.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>

        <div className="custom-cta">
          <p>Не нашли своё? Опишите идею — рассчитаем индивидуально.</p>
          <button type="button" className="btn btn--primary" onClick={() => openCart('checkout')}>
            Индивидуальный заказ
          </button>
        </div>
      </div>
    </section>
  )
}
