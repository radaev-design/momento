import { ORDER_EMAIL } from '../lib/order.js'
import { SOCIALS } from '../data/site.js'

function Social({ href, children }) {
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
  ) : (
    <span className="footer__soon">{children} — скоро</span>
  )
}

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
          <a href="#collection">Каталог</a>
          <a href="#bundles">Наборы</a>
          <a href="#how">Как заказать</a>
          <a href="#reviews">Отзывы</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="footer__col">
          <h3>Контакты</h3>
          <a href={`mailto:${ORDER_EMAIL}`}>{ORDER_EMAIL}</a>
          <Social href={SOCIALS.telegram}>Telegram</Social>
          <Social href={SOCIALS.instagram}>Instagram*</Social>
          <span>Отвечаем в течение дня</span>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>© 2026 MOMENTO. Все права защищены.</p>
        <p className="footer__note">*Instagram — социальная сеть, запрещённая на территории Российской Федерации.</p>
      </div>
    </footer>
  )
}
