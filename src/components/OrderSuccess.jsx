import { motion, useReducedMotion } from 'framer-motion'
import { useCart } from '../context/CartContext.jsx'

export default function OrderSuccess() {
  const { lastOrder, closeCart } = useCart()
  const reduce = useReducedMotion()
  const draw = (delay) =>
    reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.7, delay, ease: 'easeOut' } }

  const way = lastOrder?.messenger === 'Звонок' ? 'позвоним вам' : `напишем вам в ${lastOrder?.messenger ?? 'мессенджер'}`

  return (
    <div className="success">
      <svg viewBox="0 0 160 160" className="success__icon" aria-hidden="true">
        <motion.circle cx="80" cy="80" r="64" fill="none" stroke="#C92743" strokeWidth="5" strokeLinecap="round" {...draw(0)} />
        <motion.path d="M52 82 L72 102 L110 58" fill="none" stroke="#E8CDAA" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" {...draw(0.5)} />
        {[[28, 36], [132, 30], [140, 120], [20, 124]].map(([x, y], i) => (
          <path key={i} className="twinkle" style={{ animationDelay: `${i * 0.4}s` }} d="M0 -8 C1 -3 3 -1 8 0 C3 1 1 3 0 8 C-1 3 -3 1 -8 0 C-3 -1 -1 -3 0 -8Z" fill="#E8CDAA" transform={`translate(${x} ${y})`} />
        ))}
      </svg>

      <p className="eyebrow">Заявка {lastOrder?.id}</p>
      <h3 className="success__title">Спасибо! Мы уже читаем вашу историю</h3>
      <p className="success__text">
        Мы {way} в течение дня, уточним детали и согласуем макет. Копия заявки ушла команде MOMENTO.
      </p>

      <button type="button" className="btn btn--primary btn--block" onClick={closeCart}>
        Вернуться к коллекции
      </button>
    </div>
  )
}
