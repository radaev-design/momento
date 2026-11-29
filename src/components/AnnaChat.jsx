import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useCart } from '../context/CartContext.jsx'
import { reply } from '../lib/anna.js'

const START_CHIPS = ['Цены', 'Сроки', 'Наборы', 'Как заказать']
let uid = 0
const mk = (from, text, actions) => ({ id: ++uid, from, text, actions })

export default function AnnaChat() {
  const { openCart } = useCart()
  const reduce = useReducedMotion()
  const [msgs, setMsgs] = useState([])
  const [typing, setTyping] = useState(false)
  const [chips, setChips] = useState([])
  const [text, setText] = useState('')
  const ctx = useRef({})
  const timers = useRef([])
  const bodyRef = useRef(null)

  const wait = (ms) => (reduce ? Math.min(ms, 150) : ms)
  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms))
  }

  useEffect(() => {
    setTyping(true)
    later(() => {
      setTyping(false)
      setMsgs([mk('anna', 'Здравствуйте! Я Анна, виртуальный помощник MOMENTO. Подскажу по ценам, срокам и составу услуг. Что вас интересует?')])
      setChips(START_CHIPS)
    }, wait(900))
    return () => timers.current.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const el = bodyRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? 'auto' : 'smooth' })
  }, [msgs, typing, chips, reduce])

  const send = (raw) => {
    const value = raw.trim().slice(0, 300)
    if (!value || typing) return
    setMsgs((m) => [...m, mk('me', value)])
    setText('')
    setChips([])
    setTyping(true)
    const r = reply(value, ctx.current)
    ctx.current = r.ctx
    later(() => {
      setTyping(false)
      setMsgs((m) => [...m, mk('anna', r.text, r.actions)])
      setChips(r.chips || START_CHIPS)
    }, wait(700 + Math.min(900, r.text.length * 6)))
  }

  const onAction = (a) => {
    if (a.action === 'checkout') openCart('checkout')
  }

  return (
    <section className="chat" aria-label="Чат с помощником Анной">
      <header className="chat__head">
        <span className="chat__ava" aria-hidden="true">А</span>
        <div>
          <strong>Анна</strong>
          <span className="chat__sub">виртуальный помощник MOMENTO · онлайн</span>
        </div>
      </header>

      <div className="chat__body" ref={bodyRef} role="log" aria-live="polite">
        {msgs.map((m) => (
          <div key={m.id} className={`msg msg--${m.from}`}>
            <p>{m.text}</p>
            {m.actions?.length ? (
              <div className="msg__acts">
                {m.actions.map((a) =>
                  a.href ? (
                    <a key={a.label} className="msg__act" href={a.href} {...(a.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      {a.label}
                    </a>
                  ) : (
                    <button key={a.label} type="button" className="msg__act" onClick={() => onAction(a)}>
                      {a.label}
                    </button>
                  )
                )}
              </div>
            ) : null}
          </div>
        ))}
        {typing && (
          <div className="msg msg--anna" aria-label="Анна печатает">
            <span className="typing"><i /><i /><i /></span>
          </div>
        )}
      </div>

      {chips.length > 0 && !typing && (
        <div className="chat__chips">
          {chips.map((c) => (
            <button key={c} type="button" className="qchip" onClick={() => send(c)}>{c}</button>
          ))}
        </div>
      )}

      <form className="chat__form" onSubmit={(e) => { e.preventDefault(); send(text) }}>
        <label className="sr-only" htmlFor="chat-input">Ваше сообщение</label>
        <input
          id="chat-input"
          type="text"
          value={text}
          maxLength={300}
          autoComplete="off"
          placeholder="Напишите вопрос…"
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="chat__send" disabled={!text.trim() || typing} aria-label="Отправить">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
    </section>
  )
}
