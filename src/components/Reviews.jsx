import { REVIEWS } from '../data/reviews.js'
import { ORDER_EMAIL } from '../lib/order.js'
import Reveal from './Reveal.jsx'

const T = 'Здесь появится отзыв клиента'
const DEMO = [
  { name: 'Имя клиента', service: 'Реставрация старых фотографий', text: `${T}: что вернули в старом снимке и как отреагировали близкие.` },
  { name: 'Имя клиента', service: 'Персональный сайт в подарок', text: `${T}: как получатель открыл сайт и что почувствовал.` },
  { name: 'Имя клиента', service: 'AI-видео по индивидуальному сценарию', text: `${T}: насколько видео совпало с задумкой и как прошло согласование.` },
  { name: 'Имя клиента', service: 'Оживление семейных фотографий', text: `${T}: какие эмоции вызвали оживлённые семейные кадры.` },
  { name: 'Имя клиента', service: 'Дизайн новогодней одежды', text: `${T}: как получился принт и понравился ли он получателю.` },
  { name: 'Имя клиента', service: 'Подарочный набор', text: `${T}: что вошло в набор и как всё прошло от заявки до подарка.` },
].map((d) => ({ ...d, demo: true }))

const TRUST = [
  { t: 'Индивидуальный подход', d: 'Каждый подарок создаётся под конкретного человека и вашу историю, без шаблонов.' },
  { t: 'Согласование результата', d: 'Показываем черновик или превью до финальной версии и учитываем ваши правки.' },
  { t: 'Прозрачные условия', d: 'Состав, цена и срок фиксируются до начала работы. Допы — только по вашему выбору.' },
  { t: 'Личная коммуникация', d: 'Общаемся напрямую в Telegram или по телефону, без анонимных менеджеров.' },
  { t: 'Понятные сроки', d: 'Срок указан в каждой карточке. Нужно быстрее — есть срочное выполнение.' },
]

const REVIEW_MAIL = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent('Отзыв о MOMENTO')}&body=${encodeURIComponent('Имя:\nУслуга:\nОтзыв:\n')}`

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

        <div className="custom-cta">
          <p>
            {REVIEWS.length
              ? 'Заказывали у нас? Поделитесь впечатлением.'
              : 'Это макет блока: настоящие отзывы клиентов появятся здесь после первых заказов.'}
          </p>
          <a className="btn btn--primary" href={REVIEW_MAIL}>Оставить отзыв</a>
        </div>

        <h3 className="trust-head">Почему нам доверяют</h3>
        <div className="trust-grid">
          {TRUST.map((x, i) => (
            <Reveal key={x.t} className="trust" delay={(i % 3) * 0.06}>
              <span className="trust__n" aria-hidden="true">0{i + 1}</span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
