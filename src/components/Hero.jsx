import { motion, useReducedMotion } from 'framer-motion'
import GiftArt from './GiftArt.jsx'

const EASE = [0.22, 1, 0.36, 1]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } } }
const line = { hidden: { y: '115%' }, show: { y: 0, transition: { duration: 0.95, ease: EASE } } }
const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }

const MARQUEE = [
  'Персональные видео',
  'Именная одежда',
  'Авторские иллюстрации',
  'Сайты-истории',
  'Цифровые открытки',
  'Подарочные коробки',
]

export default function Hero() {
  const reduce = useReducedMotion()

  const float = (delay, amp) =>
    reduce ? {} : {
      animate: { y: [0, -amp, 0] },
      transition: { duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay },
    }

  return (
    <section id="top" className="hero">
      <span className="hero__ghost" aria-hidden="true">M</span>

      <div className="container hero__grid">
        <motion.div className="hero__text" variants={container} initial={reduce ? 'show' : 'hidden'} animate="show">
          <motion.p className="eyebrow" variants={fadeUp}>Новогодняя коллекция 2026</motion.p>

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
            Создаём персональные подарки, которые рассказывают истории, вызывают эмоции и остаются в памяти.
          </motion.p>

          <motion.div className="hero__actions" variants={fadeUp}>
            <a href="#collection" className="btn btn--primary">Создать свой подарок</a>
            <a href="#collection" className="link-arrow">
              Исследовать коллекцию <span aria-hidden="true">↓</span>
            </a>
          </motion.div>
        </motion.div>

        <div className="hero__art">
          <GiftArt />
          <motion.span className="chip chip--1" {...float(0, 8)}>Персональное видео</motion.span>
          <motion.span className="chip chip--2" {...float(0.8, 10)}>Именной худи</motion.span>
          <motion.span className="chip chip--3" {...float(1.6, 7)}>Сайт-история</motion.span>
        </div>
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
