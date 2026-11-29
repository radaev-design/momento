import { useMemo, useRef, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { RUSH_RATE, SERVICES, TIERS, tierLabel, unitPrice } from '../data/services.js'
import { formatPrice, makeOrderId, todayISO, pluralize } from '../lib/format.js'
import { mailtoFallback, sendOrder } from '../lib/order.js'

const WISHES = ['Согласовать сценарий заранее', 'Подарочное оформление', 'Отправить получателю от моего имени', 'Нужна консультация']

const TG = /^@?[A-Za-z0-9_]{5,32}$/
const TG_LINK = /^(https?:\/\/)?(t\.me|telegram\.me)\/[A-Za-z0-9_]{5,32}\/?$/i

function validContact(raw) {
  const v = raw.trim()
  if (!v) return false
  if (/[A-Za-zА-Яа-я]/.test(v)) return TG.test(v) || TG_LINK.test(v)
  const d = v.replace(/\D/g, '')
  return d.length >= 10 && d.length <= 15
}

function validate(v, needService) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Укажите имя'
  if (!validContact(v.contact)) e.contact = 'Укажите Telegram (@username) или телефон'
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Проверьте адрес почты'
  if (v.date && v.date < todayISO()) e.date = 'Дата уже прошла'
  if (needService && !v.svc) e.svc = 'Выберите услугу'
  if (!v.agree) e.agree = 'Нужно ваше согласие'
  return e
}

function reasonText(err) {
  if (err?.code === 'network') return 'Нет соединения с сервером заявок.'
  if (err?.code === 'timeout') return 'Сервер заявок долго не отвечает.'
  if (err?.code === 'server') return `Сервер заявок ответил: ${err.message}`
  return ''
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
  const [v, setV] = useState({
    name: '', contact: '', email: '', date: '', comment: '',
    wishes: [], rush: false, svc: '', tier: 'standard', agree: false, website: '',
  })
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | error | rate
  const [reason, setReason] = useState('')
  const [fallback, setFallback] = useState('')
  const [orderId] = useState(() => makeOrderId()) // один номер на все попытки отправки
  const openedAt = useRef(Date.now())
  const formRef = useRef(null)

  const hasCart = lines.length > 0
  const errors = useMemo(() => validate(v, !hasCart), [v, hasCart])
  const show = (k) => (touched[k] ? errors[k] : undefined)

  const set = (k) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setV((p) => ({ ...p, [k]: value }))
  }
  const toggleWish = (w) =>
    setV((p) => ({ ...p, wishes: p.wishes.includes(w) ? p.wishes.filter((x) => x !== w) : [...p.wishes, w] }))
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))

  const orderLines = useMemo(() => {
    if (hasCart) {
      return lines.map((l) => ({ title: l.service.title, tierLabel: l.tierLabel, optLabels: l.optLabels, qty: l.qty, unit: l.unit }))
    }
    if (v.svc === '__custom') return [{ title: 'Индивидуальный заказ', tierLabel: '—', optLabels: [], qty: 1, unit: 0 }]
    const sv = SERVICES.find((s) => s.id === v.svc)
    if (!sv) return []
    return [{ title: sv.title, tierLabel: tierLabel(v.tier), optLabels: [], qty: 1, unit: unitPrice(sv.id, v.tier) }]
  }, [hasCart, lines, v.svc, v.tier])

  const base = hasCart ? total : orderLines.reduce((s, l) => s + l.unit * l.qty, 0)
  const finalTotal = v.rush ? Math.round((base * (1 + RUSH_RATE)) / 100) * 100 : base

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'loading') return
    const keys = Object.keys(errors)
    if (keys.length) {
      setTouched({ name: true, contact: true, email: true, date: true, svc: true, agree: true })
      formRef.current?.querySelector(`[name="${keys[0]}"]`)?.focus()
      return
    }

    const finish = () => {
      setLastOrder({ id: orderId, contact: v.contact.trim() })
      if (hasCart) clear()
      setStep('success')
    }

    // Защита от ботов: заполненная «ловушка» или мгновенная отправка — тихо «успех» без письма
    if (v.website || Date.now() - openedAt.current < 2000) {
      finish()
      return
    }

    setStatus('loading')
    setReason('')
    const order = {
      id: orderId,
      createdAt: Date.now(),
      lines: orderLines,
      rush: v.rush,
      total: finalTotal,
      customer: {
        name: v.name, contact: v.contact, email: v.email,
        date: v.date, comment: v.comment, wishes: v.wishes,
      },
    }
    try {
      await sendOrder(order)
      finish()
    } catch (err) {
      setFallback(mailtoFallback(order))
      setReason(reasonText(err))
      setStatus(err?.code === 'rate' ? 'rate' : 'error')
    }
  }

  const aria = (k) => ({
    'aria-invalid': Boolean(show(k)),
    'aria-describedby': show(k) ? `${k}-err` : undefined,
  })

  return (
    <form className="checkout" ref={formRef} onSubmit={submit} noValidate>
      {hasCart ? (
        <div className="checkout__sum">
          <span>{count} {pluralize(count, 'позиция', 'позиции', 'позиций')}</span>
          <strong>{formatPrice(finalTotal)}</strong>
        </div>
      ) : (
        <>
          <Field id="svc" label="Что хотите заказать" error={show('svc')}>
            <select id="svc" name="svc" value={v.svc} onChange={set('svc')} onBlur={blur('svc')} {...aria('svc')}>
              <option value="">Выберите услугу</option>
              {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
              <option value="__custom">Индивидуальный заказ</option>
            </select>
          </Field>
          {v.svc && v.svc !== '__custom' && (
            <Field id="tier" label="Пакет">
              <select id="tier" name="tier" value={v.tier} onChange={set('tier')}>
                {TIERS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </Field>
          )}
        </>
      )}

      <Field id="name" label="Ваше имя" error={show('name')}>
        <input id="name" name="name" type="text" autoComplete="name" value={v.name} onChange={set('name')} onBlur={blur('name')} placeholder="Анна" {...aria('name')} />
      </Field>

      <Field id="contact" label="Telegram или телефон" error={show('contact')} hint="Так мы свяжемся с вами">
        <input id="contact" name="contact" type="text" inputMode="text" autoComplete="off" value={v.contact} onChange={set('contact')} onBlur={blur('contact')} placeholder="@username или +7 999 123-45-67" {...aria('contact')} />
      </Field>

      <Field id="email" label="Email (необязательно)" error={show('email')}>
        <input id="email" name="email" type="email" inputMode="email" autoComplete="email" value={v.email} onChange={set('email')} onBlur={blur('email')} placeholder="anna@mail.ru" {...aria('email')} />
      </Field>

      <Field id="date" label="Желаемый срок (необязательно)" error={show('date')}>
        <input id="date" name="date" type="date" min={todayISO()} value={v.date} onChange={set('date')} onBlur={blur('date')} {...aria('date')} />
      </Field>

      <fieldset className="field field--chips">
        <legend>Дополнительные пожелания</legend>
        <div className="chips">
          {WISHES.map((w) => (
            <label key={w} className="chipradio">
              <input type="checkbox" checked={v.wishes.includes(w)} onChange={() => toggleWish(w)} />
              <span>{w}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="comment" label="Комментарий к заказу" hint="Для кого подарок, повод, пожелания по стилю">
        <textarea id="comment" name="comment" rows={3} value={v.comment} onChange={set('comment')} placeholder="Подарок для мамы на Новый год…" />
      </Field>

      <div className="field field--check">
        <label className="check">
          <input type="checkbox" name="rush" checked={v.rush} onChange={set('rush')} />
          <span className="check__box" aria-hidden="true" />
          <span>Срочное выполнение (+{Math.round(RUSH_RATE * 100)}% к стоимости)</span>
        </label>
      </div>

      {/* Ловушка для ботов: человек это поле не видит */}
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={v.website} onChange={set('website')} />

      <div className="field field--check" data-invalid={Boolean(show('agree'))}>
        <label className="check">
          <input type="checkbox" name="agree" checked={v.agree} onChange={set('agree')} onBlur={blur('agree')} {...aria('agree')} />
          <span className="check__box" aria-hidden="true" />
          <span>Согласен на обработку персональных данных для связи по заявке</span>
        </label>
        {show('agree') && <p className="field__error" id="agree-err" role="alert">{errors.agree}</p>}
      </div>

      {status === 'error' && (
        <div className="form-error" role="alert">
          <p>Не удалось отправить заявку. Попробуйте ещё раз или отправьте её письмом.</p>
          {reason && <p className="form-error__detail">{reason}</p>}
          {fallback && <a className="form-error__mail" href={fallback}>Отправить письмом</a>}
        </div>
      )}
      {status === 'rate' && (
        <p className="form-error" role="alert">
          Заявка только что отправлялась. Подождите несколько секунд и повторите.
        </p>
      )}

      <button type="submit" className="btn btn--primary btn--block" data-state={status === 'loading' ? 'loading' : undefined} disabled={status === 'loading'}>
        {status === 'error' || status === 'rate' ? 'Повторить отправку' : 'Отправить заявку'}
      </button>
    </form>
  )
}
