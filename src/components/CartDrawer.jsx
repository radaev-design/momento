import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion'
import { useCart } from '../context/CartContext.jsx'
import useMediaQuery from '../lib/useMediaQuery.js'
import { formatPrice, pluralize } from '../lib/format.js'
import ServiceArt from './art/ServiceArt.jsx'
import CheckoutForm from './CheckoutForm.jsx'
import OrderSuccess from './OrderSuccess.jsx'

const FOCUSABLE = 'button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])'

function CartLines() {
  const { lines, total, count, setQty, remove, setStep, closeCart } = useCart()

  if (!lines.length) {
    return (
      <div className="cart-empty">
        <svg viewBox="0 0 200 180" aria-hidden="true">
          <ellipse cx="100" cy="164" rx="70" ry="8" fill="#000" opacity="0.25" />
          <rect x="44" y="84" width="112" height="76" rx="12" fill="none" stroke="#E8CDAA" strokeWidth="2" strokeDasharray="5 6" />
          <rect x="34" y="62" width="132" height="28" rx="10" fill="none" stroke="#E8CDAA" strokeWidth="2" strokeDasharray="5 6" />
          <path d="M100 62 V160" stroke="#C92743" strokeWidth="2.5" strokeDasharray="5 6" />
          <path d="M100 62 C80 28 52 38 64 56 C72 66 92 66 100 62Z" fill="none" stroke="#C92743" strokeWidth="2.5" />
          <path d="M100 62 C120 28 148 38 136 56 C128 66 108 66 100 62Z" fill="none" stroke="#C92743" strokeWidth="2.5" />
        </svg>
        <h3>В корзине пока пусто</h3>
        <p>Выберите первый подарок — мы упакуем в него вашу историю.</p>
        <a href="#collection" className="btn btn--primary" onClick={closeCart}>
          Выбрать подарок
        </a>
        <button type="button" className="btn btn--ghost" onClick={() => setStep('checkout')}>
          Индивидуальный заказ
        </button>
      </div>
    )
  }

  return (
    <>
      <ul className="cart-list">
        {lines.map((l) => (
          <li key={l.key} className="cart-line">
            <div className={`cart-line__thumb theme-${l.service.theme || 'red'}`}>
              <ServiceArt id={l.service.art} />
            </div>
            <div className="cart-line__main">
              <h4>{l.service.title}</h4>
              <span className="cart-line__sub">
                {l.tierLabel}{l.optLabels.length ? ` + ${l.optLabels.join(', ')}` : ''}
              </span>
              <span className="cart-line__price">{formatPrice(l.unit)}</span>
              <div className="qty" role="group" aria-label={`Количество: ${l.service.title}`}>
                <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label="Уменьшить количество">−</button>
                <output aria-live="polite">{l.qty}</output>
                <button type="button" onClick={() => setQty(l.key, l.qty + 1)} aria-label="Увеличить количество" disabled={l.qty >= 20}>+</button>
              </div>
            </div>
            <button type="button" className="cart-line__remove" onClick={() => remove(l.key)} aria-label={`Удалить: ${l.service.title}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5" />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      <div className="cart-foot">
        <div className="cart-total">
          <span>Итого · {count} {pluralize(count, 'позиция', 'позиции', 'позиций')}</span>
          <strong>{formatPrice(total)}</strong>
        </div>
        <button type="button" className="btn btn--primary btn--block" onClick={() => setStep('checkout')}>
          Оформить заявку
        </button>
        <button type="button" className="btn btn--ghost btn--block" onClick={closeCart}>
          Продолжить выбор
        </button>
      </div>
    </>
  )
}

export default function CartDrawer() {
  const { open, step, setStep, closeCart, count } = useCart()
  const isMobile = useMediaQuery('(max-width: 767px)')
  const reduce = useReducedMotion()
  const panelRef = useRef(null)
  const drag = useDragControls()

  // фокус, Esc, ловушка Tab, блокировка скролла
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    panelRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') closeCart()
      if (e.key === 'Tab' && panelRef.current) {
        const list = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter((el) => !el.disabled && el.tabIndex !== -1)
        if (!list.length) return
        const first = list[0]
        const last = list[list.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      if (prev && prev.focus) prev.focus()
    }
  }, [open, closeCart])

  const hidden = isMobile ? { y: '100%' } : { x: '100%' }
  const shown = isMobile ? { y: 0 } : { x: 0 }
  const transition = reduce ? { duration: 0.01 } : { type: 'spring', damping: 34, stiffness: 320 }

  const title = step === 'checkout' ? 'Оформление заявки' : step === 'success' ? 'Заявка принята' : 'Корзина'

  return (
    <AnimatePresence>
      {open && [
        <motion.div
          key="backdrop"
          className="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.01 : 0.3 }}
          onClick={closeCart}
        />,
        <motion.aside
          key="panel"
          ref={panelRef}
          className="drawer"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          tabIndex={-1}
          initial={hidden}
          animate={shown}
          exit={hidden}
          transition={transition}
          drag={isMobile ? 'y' : false}
          dragControls={drag}
          dragListener={false}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.6 }}
          onDragEnd={(_, info) => { if (info.offset.y > 120 || info.velocity.y > 600) closeCart() }}
        >
          <div className="drawer__handle" onPointerDown={(e) => drag.start(e)} aria-hidden="true"><span /></div>

          <header className="drawer__head">
            {step === 'checkout' ? (
              <button type="button" className="icon-btn" onClick={() => setStep('cart')} aria-label="Назад в корзину">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
            ) : null}
            <h2 className="drawer__title">{title}{step === 'cart' && count > 0 ? <sup>{count}</sup> : null}</h2>
            <button type="button" className="icon-btn" onClick={closeCart} aria-label="Закрыть">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </header>

          <div className="drawer__body">
            {step === 'cart' && <CartLines />}
            {step === 'checkout' && <CheckoutForm />}
            {step === 'success' && <OrderSuccess />}
          </div>
        </motion.aside>,
      ]}
    </AnimatePresence>
  )
}
