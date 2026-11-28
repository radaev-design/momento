import Reveal from './Reveal.jsx'

const STEPS = [
  { n: '01', title: 'Выбираете подарок', text: 'Добавляете в корзину то, что подходит поводу: видео, худи, иллюстрацию, сайт или целую коробку.' },
  { n: '02', title: 'Рассказываете историю', text: 'Оформляете заявку: кому, по какому поводу и к какой дате. Остальные детали уточним в мессенджере.' },
  { n: '03', title: 'Создаём и согласуем', text: 'Присылаем макет или черновик. Правим, пока вы не скажете: «Да, это именно оно».' },
  { n: '04', title: 'Дарите момент', text: 'Доставляем коробку или присылаем ссылку. Остаётся только увидеть реакцию.' },
]

export default function HowItWorks() {
  return (
    <section id="how" className="how">
      <div className="container how__grid">
        <Reveal className="how__head">
          <p className="eyebrow">Как это работает</p>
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
