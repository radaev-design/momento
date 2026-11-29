import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react'
import { ITEMS_BY_ID, TIERS, tierLabel, unitPrice } from '../data/services.js'

const KEY = 'momento-cart-v2'
const MAX_QTY = 20
const TIER_IDS = TIERS.map((t) => t.id)

const lineKey = (id, tier, opts) => [id, tier, ...[...opts].sort()].join('|')

function norm(i) {
  const it = ITEMS_BY_ID[i?.id]
  if (!it) return null
  const qty = Math.min(MAX_QTY, i.qty | 0)
  if (qty < 1) return null
  if (it.kind === 'bundle') return { key: lineKey(i.id, 'set', []), id: i.id, tier: 'set', opts: [], qty }
  const tier = TIER_IDS.includes(i.tier) ? i.tier : 'standard'
  const valid = new Set(it.options.map((o) => o[0]))
  const opts = (Array.isArray(i.opts) ? i.opts : []).filter((o) => valid.has(o))
  return { key: lineKey(i.id, tier, opts), id: i.id, tier, opts, qty }
}

function load() {
  try {
    const arr = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(arr) ? arr.map(norm).filter(Boolean) : []
  } catch {
    return []
  }
}

function reducer(state, a) {
  switch (a.type) {
    case 'add': {
      const n = norm({ ...a.item, qty: 1 })
      if (!n) return state
      const ex = state.find((i) => i.key === n.key)
      return ex
        ? state.map((i) => (i.key === n.key ? { ...i, qty: Math.min(MAX_QTY, i.qty + 1) } : i))
        : [...state, n]
    }
    case 'qty':
      return a.qty <= 0
        ? state.filter((i) => i.key !== a.key)
        : state.map((i) => (i.key === a.key ? { ...i, qty: Math.min(MAX_QTY, a.qty) } : i))
    case 'remove':
      return state.filter((i) => i.key !== a.key)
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

  // item: { id, tier, opts }
  const add = useCallback(
    (item, el) => {
      dispatch({ type: 'add', item })
      launch(el)
    },
    [launch]
  )

  const addMany = useCallback((list) => list.forEach((item) => dispatch({ type: 'add', item })), [])
  const setQty = useCallback((key, qty) => dispatch({ type: 'qty', key, qty }), [])
  const remove = useCallback((key) => dispatch({ type: 'remove', key }), [])
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])
  const removeFlight = useCallback((key) => setFlights((f) => f.filter((x) => x.key !== key)), [])

  const openCart = useCallback((s = 'cart') => {
    setStep(s)
    setOpen(true)
  }, [])
  const closeCart = useCallback(() => setOpen(false), [])

  const value = useMemo(() => {
    const lines = items.map((i) => {
      const service = ITEMS_BY_ID[i.id]
      const optLabels = service.kind === 'service'
        ? service.options.filter((o) => i.opts.includes(o[0])).map((o) => o[1])
        : []
      return { ...i, service, unit: unitPrice(i.id, i.tier, i.opts), tierLabel: tierLabel(i.tier), optLabels }
    })
    const count = lines.reduce((s, l) => s + l.qty, 0)
    const total = lines.reduce((s, l) => s + l.qty * l.unit, 0)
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
