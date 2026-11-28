import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react'
import { SERVICES_BY_ID } from '../data/services.js'

const KEY = 'momento-cart-v1'
const MAX_QTY = 20

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    const arr = raw ? JSON.parse(raw) : []
    if (!Array.isArray(arr)) return []
    return arr
      .filter((i) => SERVICES_BY_ID[i?.id] && i.qty > 0)
      .map((i) => ({ id: i.id, qty: Math.min(MAX_QTY, i.qty | 0) }))
  } catch {
    return []
  }
}

function reducer(state, a) {
  switch (a.type) {
    case 'add': {
      const ex = state.find((i) => i.id === a.id)
      return ex
        ? state.map((i) => (i.id === a.id ? { ...i, qty: Math.min(MAX_QTY, i.qty + 1) } : i))
        : [...state, { id: a.id, qty: 1 }]
    }
    case 'qty':
      return a.qty <= 0
        ? state.filter((i) => i.id !== a.id)
        : state.map((i) => (i.id === a.id ? { ...i, qty: Math.min(MAX_QTY, a.qty) } : i))
    case 'remove':
      return state.filter((i) => i.id !== a.id)
    case 'clear':
      return []
    default:
      return state
  }
}

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, load)
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState('cart') // cart | checkout | success
  const [lastOrder, setLastOrder] = useState(null)
  const [flights, setFlights] = useState([])

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* private mode */
    }
  }, [items])

  const launch = useCallback((el) => {
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    setFlights((f) => [...f, { key: Math.random(), x: r.left + r.width / 2, y: r.top + r.height / 2 }])
  }, [])

  const add = useCallback(
    (id, el) => {
      dispatch({ type: 'add', id })
      launch(el)
    },
    [launch]
  )

  const addMany = useCallback((ids) => ids.forEach((id) => dispatch({ type: 'add', id })), [])
  const setQty = useCallback((id, qty) => dispatch({ type: 'qty', id, qty }), [])
  const remove = useCallback((id) => dispatch({ type: 'remove', id }), [])
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])
  const removeFlight = useCallback((key) => setFlights((f) => f.filter((x) => x.key !== key)), [])

  const openCart = useCallback((s = 'cart') => {
    setStep(s)
    setOpen(true)
  }, [])
  const closeCart = useCallback(() => setOpen(false), [])

  const value = useMemo(() => {
    const lines = items.map((i) => ({ ...i, service: SERVICES_BY_ID[i.id] }))
    const count = lines.reduce((s, l) => s + l.qty, 0)
    const total = lines.reduce((s, l) => s + l.qty * l.service.price, 0)
    return {
      lines, count, total, add, addMany, setQty, remove, clear,
      open, step, setStep, openCart, closeCart,
      lastOrder, setLastOrder, flights, removeFlight,
    }
  }, [items, open, step, lastOrder, flights, add, addMany, setQty, remove, clear, openCart, closeCart, removeFlight])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
