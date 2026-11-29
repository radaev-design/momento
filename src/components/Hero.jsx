import { motion, useReducedMotion } from 'framer-motion'
import AnnaChat from './AnnaChat.jsx'
import { BUNDLES, SERVICES } from '../data/services.js'
import { formatPrice } from '../lib/format.js'

const EASE = [0.22, 1, 0.36, 1]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }
const line = { hidden: { y: '115%' }, show: { y: 0, transition: { duration: 0.95, ease: EASE } } }
const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }

const MARQUEE = ['Дизайн', 'Сайты в подарок', 'AI-видео', 'Реставрация фото', 'Оживление фото', 'Подарочные наборы']
const CHECKS = ['Согласуем результат до финала', 'Заявка занимает пару минут', 'Отвечаем в течение дня']

const MIN_PRICE = Math.min(...SERVICES.map((s) => s.tiers[0][0]))
const STATS = [
  [String(SERVICES.length), 'услуг в каталоге'],
  [`от ${formatPrice(MIN_PRICE)}`, 'стоимость'],
  [String(BUNDLES.length), 'готовых наборов'],
]

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="top" className="hero">
      <span className="hero__ghost" aria-hidden="true">M</span>

      <div className="container hero__grid">
        <motion.div className="hero__text" variants={container} initial={reduce ? 'show' : 'hidden'} animate="show">
          <motion.p className="hero__pill" variants={fadeUp}>Новогодние цифровые подарки 2026</motion.p>

          <h1 className="hero__title">
            <span className="mask">
              <motion.span className="mask__in" variants={line}>Дарите не вещи.</motion.span>
            </span>
            <span className="mask">
              <motion.span className="mask__in mask__in--accent" variants={line}>
                Дарите моменты<span className="hero__dot">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p className="hero__sub" variants={fadeUp}>
            AI-видео, персональные сайты, дизайн и оживлённые фотографии — подарок, созданный специально для вашего человека.
          </motion.p>

          <motion.div className="hero__actions" variants={fadeUp}>
            <a href="#collection" className="btn btn--primary">Выбрать подарок</a>
            <a href="#bundles" className="link-arrow">
              Готовые наборы <span aria-hidden="true">↓</span>
            </a>
          </motion.div>

          <motion.ul className="hero__checks" variants={fadeUp}>
            {CHECKS.map((c) => <li key={c}>{c}</li>)}
          </motion.ul>

          <motion.dl className="hero__stats" variants={fadeUp}>
            {STATS.map(([value, label]) => (
              <div key={label}>
                <dt>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          className="hero__chat"
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
        >
          <AnnaChat />
        </motion.div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...MARQUEE, ...MARQUEE].map((text, i) => (
            <span className="marquee__item" key={i}>{text}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
