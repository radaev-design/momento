import Reveal from './Reveal.jsx'

const ITEMS = [
  { t: 'Индивидуальный подход', d: 'Каждый подарок создаётся под конкретного человека и вашу историю, без шаблонов.' },
  { t: 'Согласование результата', d: 'Показываем черновик или превью до финальной версии и учитываем ваши правки.' },
  { t: 'Прозрачные условия', d: 'Состав, цена и срок фиксируются до начала работы. Допы — только по вашему выбору.' },
  { t: 'Личная коммуникация', d: 'Общаемся напрямую в Telegram или по телефону, без анонимных менеджеров.' },
  { t: 'Понятные сроки', d: 'Срок указан в каждой карточке. Нужно быстрее — есть срочное выполнение.' },
]

export default function Trust() {
  return (
    <section id="trust" className="dark-sec">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Почему MOMENTO</p>
          <h2 className="section-title">
            Делаем подарки, <em>за которые не стыдно</em>
          </h2>
        </Reveal>
        <div className="trust-grid">
          {ITEMS.map((x, i) => (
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
