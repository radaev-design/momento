import Reveal from './Reveal.jsx'

const STEPS = [
  { n: '01', title: 'Выбираете услугу и пакет', text: 'Добавляете в корзину услугу или готовый набор, выбираете START, STANDARD или PREMIUM и нужные допы.' },
  { n: '02', title: 'Оставляете заявку', text: 'Контакт, пожелания, бюджет и желаемый срок. Заявка сразу приходит нам на почту.' },
  { n: '03', title: 'Согласуем и создаём', text: 'Пишем вам в Telegram или звоним, уточняем задачу, состав и сроки. Показываем черновик и вносим правки.' },
  { n: '04', title: 'Получаете подарок', text: 'Присылаем готовые файлы или ссылку. Остаётся только увидеть реакцию.' },
]

export default function HowItWorks() {
  return (
    <section id="how" className="how">
      <div className="container how__grid">
        <Reveal className="how__head">
          <p className="eyebrow">Как заказать</p>
          <h2 className="section-title">
            От идеи до <em>эмоции</em> за четыре шага
          </h2>
          <a href="#collection" className="btn btn--primary how__cta">Создать свой подарок</a>
        </Reveal>

        <ol className="how__list">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} className="how__item" delay={i * 0.06}>
              <span className="how__num" aria-hidden="true">{s.n}</span>
              <div>
                <h3 className="how__title">{s.title}</h3>
                <p className="how__text">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
