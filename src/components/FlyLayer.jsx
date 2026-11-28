import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext.jsx'

function Dot({ flight, onDone }) {
  const target = document.querySelector('[data-cart-target]')
  const r = target?.getBoundingClientRect()
  const tx = r ? r.left + r.width / 2 : window.innerWidth - 40
  const ty = r ? r.top + r.height / 2 : 32
  return (
    <motion.span
      className="fly"
      initial={{ x: flight.x - 10, y: flight.y - 10, scale: 1, opacity: 1 }}
      animate={{ x: tx - 10, y: ty - 10, scale: 0.35, opacity: [1, 1, 0.3] }}
      transition={{ duration: 0.75, ease: [0.5, 0, 0.2, 1] }}
      onAnimationComplete={onDone}
    />
  )
}

export default function FlyLayer() {
  const { flights, removeFlight } = useCart()
  return (
    <div className="fly-layer" aria-hidden="true">
      {flights.map((f) => (
        <Dot key={f.key} flight={f} onDone={() => removeFlight(f.key)} />
      ))}
    </div>
  )
}
