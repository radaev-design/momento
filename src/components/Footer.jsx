import { ORDER_EMAIL } from '../lib/order.js'

export default function Footer() {
  return (
    <footer id="contacts" className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#top" className="logo" aria-label="MOMENTO — наверх">
            Momento<span className="logo__dot">.</span>
          </a>
          <p>Дарите не вещи. Дарите моменты.</p>
        </div>

        <div className="footer__col">
          <h3>Разделы</h3>
          <a href="#collection">Коллекция</a>
          <a href="#how">Как это работает</a>
          <a href="#occasions">Поводы</a>
        </div>

        <div className="footer__col">
          <h3>Контакты</h3>
          <a href={`mailto:${ORDER_EMAIL}`}>{ORDER_EMAIL}</a>
          <span>Отвечаем в течение дня</span>
        </div>
      </div>
      <div className="container footer__bottom">© 2026 MOMENTO. Все права защищены.</div>
    </footer>
  )
}
