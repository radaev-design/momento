import { useMemo, useRef, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { formatPhone, formatPrice, makeOrderId, todayISO, pluralize } from '../lib/format.js'
import { sendOrder } from '../lib/order.js'

const MESSENGERS = ['Telegram', 'WhatsApp', 'VK', 'Звонок']

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Укажите имя'
  if (v.phone.replace(/\D/g, '').length < 11) e.phone = 'Введите номер полностью'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Проверьте адрес почты'
  if (!v.date) e.date = 'Выберите дату'
  else if (v.date < todayISO()) e.date = 'Дата уже прошла'
  if (!v.agree) e.agree = 'Нужно ваше согласие'
  return e
}

function Field({ id, label, error, children, hint }) {
  return (
    <div className="field" data-invalid={Boolean(error)}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? <p className="field__error" id={`${id}-err`} role="alert">{error}</p> : hint ? <p className="field__hint">{hint}</p> : null}
    </div>
  )
}

export default function CheckoutForm() {
  const { lines, total, count, clear, setStep, setLastOrder } = useCart()
  const [v, setV] = useState({ name: '', phone: '', email: '', messenger: 'Telegram', date: '', comment: '', agree: false })
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | error
  const formRef = useRef(null)
  const errors = useMemo(() => validate(v), [v])
  const show = (k) => (touched[k] ? errors[k] : undefined)

  const set = (k) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setV((p) => ({ ...p, [k]: k === 'phone' ? formatPhone(value) : value }))
  }
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'loading') return
    const keys = Object.keys(errors)
    if (keys.length) {
      setTouched({ name: true, phone: true, email: true, date: true, agree: true })
      formRef.current?.querySelector(`[name="${keys[0]}"]`)?.focus()
      return
    }
    setStatus('loading')
    const order = {
      id: makeOrderId(),
      createdAt: Date.now(),
      lines: lines.map((l) => ({ id: l.id, qty: l.qty })),
      total,
      customer: v,
    }
    try {
      await sendOrder(order)
      setLastOrder({ id: order.id, messenger: v.messenger, email: v.email.trim() })
      clear()
      setStep('success')
    } catch {
      setStatus('error')
    }
  }

  const aria = (k) => ({
    'aria-invalid': Boolean(show(k)),
    'aria-describedby': show(k) ? `${k}-err` : undefined,
  })

  return (
    <form className="checkout" ref={formRef} onSubmit={submit} noValidate>
      <div className="checkout__sum">
        <span>{count} {pluralize(count, 'позиция', 'позиции', 'позиций')}</span>
        <strong>{formatPrice(total)}</strong>
      </div>

      <Field id="name" label="Ваше имя" error={show('name')}>
        <input id="name" name="name" type="text" autoComplete="name" value={v.name} onChange={set('name')} onBlur={blur('name')} placeholder="Иван Иванов" {...aria('name')} />
      </Field>

      <Field id="phone" label="Номер для связи" error={show('phone')}>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} onBlur={blur('phone')} placeholder="+7 999 123-45-67" {...aria('phone')} />
      </Field>

      <Field id="email" label="Email" error={show('email')}>
        <input id="email" name="email" type="email" inputMode="email" autoComplete="email" value={v.email} onChange={set('email')} onBlur={blur('email')} placeholder="ivan@mail.ru" {...aria('email')} />
      </Field>

      <fieldset className="field field--chips">
        <legend>Где удобнее общаться</legend>
        <div className="chips">
          {MESSENGERS.map((m) => (
            <label key={m} className="chipradio">
              <input type="radio" name="messenger" value={m} checked={v.messenger === m} onChange={set('messenger')} />
              <span>{m}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="date" label="Дата получения" error={show('date')}>
        <input id="date" name="date" type="date" min={todayISO()} value={v.date} onChange={set('date')} onBlur={blur('date')} {...aria('date')} />
      </Field>

      <Field id="comment" label="Комментарий" hint="Необязательно: пожелания, имя героя подарка, время доставки">
        <textarea id="comment" name="comment" rows={3} value={v.comment} onChange={set('comment')} placeholder="Хочу оформить доставку к вечеру" />
      </Field>

      <div className="field field--check" data-invalid={Boolean(show('agree'))}>
        <label className="check">
          <input type="checkbox" name="agree" checked={v.agree} onChange={set('agree')} onBlur={blur('agree')} {...aria('agree')} />
          <span className="check__box" aria-hidden="true" />
          <span>Согласен на обработку персональных данных для связи по заявке</span>
        </label>
        {show('agree') && <p className="field__error" id="agree-err" role="alert">{errors.agree}</p>}
      </div>

      {status === 'error' && (
        <p className="form-error" role="alert">
          Не удалось отправить заявку. Проверьте интернет и попробуйте ещё раз — или напишите нам на почту.
        </p>
      )}

      <button type="submit" className="btn btn--primary btn--block" data-state={status === 'idle' ? undefined : status}>
        {status === 'error' ? 'Повторить отправку' : 'Отправить заявку'}
      </button>
    </form>
  )
}
