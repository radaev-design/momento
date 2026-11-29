import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

const NAV = [
  { href: '#collection', label: 'Каталог' },
  { href: '#bundles', label: 'Наборы' },
  { href: '#how', label: 'Как заказать' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#contacts', label: 'Контакты' },
]

export default function Header() {
  const { count, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      if (window.scrollY < 300) setActive('')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // подсветка текущего раздела
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const els = NAV.map((n) => document.querySelector(n.href)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <header className="header" data-scrolled={scrolled}>
      <div className="container header__inner">
        <a href="#top" className="logo" aria-label="MOMENTO — на главную">
          Momento<span className="logo__dot">.</span>
        </a>

        <nav className="nav" aria-label="Основная навигация">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? 'true' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="cart-btn"
          data-cart-target
          onClick={() => openCart('cart')}
          aria-label={`Открыть корзину, товаров: ${count}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 8Z" />
            <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
          </svg>
          <span className="cart-btn__label">Корзина</span>
          {count > 0 && (
            <span className="cart-btn__badge" key={count}>
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
