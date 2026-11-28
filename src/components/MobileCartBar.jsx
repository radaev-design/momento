import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice, pluralize } from '../lib/format.js'

export default function MobileCartBar() {
  const { count, total, open, openCart } = useCart()
  const show = count > 0 && !open

  useEffect(() => {
    document.body.dataset.hasBar = String(count > 0)
    return () => delete document.body.dataset.hasBar
  }, [count])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="cartbar"
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
        >
          <div className="cartbar__info">
            <strong>{formatPrice(total)}</strong>
            <span>{count} {pluralize(count, 'позиция', 'позиции', 'позиций')}</span>
          </div>
          <button type="button" className="btn btn--primary" onClick={() => openCart('cart')}>
            Корзина
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
