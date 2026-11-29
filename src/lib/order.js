import { formatDateRu, formatDateShort, formatPrice } from './format.js'

// Почта, на которую приходят заявки (через FormSubmit, бэкенд не нужен).
// При первой отправке FormSubmit пришлёт на эту почту письмо со ссылкой
// «Activate Form» — её нужно нажать один раз (проверьте и «Спам»).
export const ORDER_EMAIL = 'momento.info24@gmail.com'
const ENDPOINT = `https://formsubmit.co/ajax/${ORDER_EMAIL}`

const SENT_KEY = 'momento-last-sent-v1'
const DUPLICATE_WINDOW = 10 * 60 * 1000
const MIN_GAP = 20 * 1000

let inflight = null

function fingerprint(order) {
  const raw = JSON.stringify([
    order.customer.contact.trim().toLowerCase(),
    order.lines.map((l) => [l.title, l.tierLabel, l.optLabels, l.qty]),
    order.customer.comment.trim(),
    order.rush,
  ])
  let h = 5381
  for (let i = 0; i < raw.length; i++) h = ((h << 5) + h + raw.charCodeAt(i)) | 0
  return String(h)
}

const readLast = () => {
  try {
    return JSON.parse(localStorage.getItem(SENT_KEY) || 'null')
  } catch {
    return null
  }
}
const writeLast = (fp) => {
  try {
    localStorage.setItem(SENT_KEY, JSON.stringify({ fp, t: Date.now() }))
  } catch {
    /* private mode */
  }
}

export function buildPayload(order) {
  const c = order.customer
  const items = order.lines
    .map((l) => {
      const opts = l.optLabels.length ? ` + ${l.optLabels.join(', ')}` : ''
      const price = l.unit ? ` × ${l.qty} = ${formatPrice(l.unit * l.qty)}` : ''
      return `${l.title} [${l.tierLabel}]${opts}${price}`
    })
    .join(' | ')

  // Порядок ключей = порядок строк в письме
  return {
    _subject: `Новая заявка MOMENTO ${order.id}`,
    _template: 'table',
    _captcha: 'false',
    _honey: '',
    ...(c.email.trim() ? { _replyto: c.email.trim() } : {}),

    'ID заказа': order.id,
    'Имя': c.name.trim(),
    'Telegram / телефон': c.contact.trim(),
    'Email': c.email.trim() || '—',
    'Услуги и пакеты': items,
    'Срочно': order.rush ? 'ДА (+30%)' : 'нет',
    'Сумма': order.total ? formatPrice(order.total) : 'нужно рассчитать',
    'Желаемый срок': c.date ? formatDateRu(c.date) : '—',
    'Доп. пожелания': c.wishes.length ? c.wishes.join(', ') : '—',
    'Комментарий': c.comment.trim() || '—',
    'Дата заявки': formatDateShort(new Date(order.createdAt)),
    'Источник': 'сайт MOMENTO',
  }
}

// Запасной вариант: письмо через почтовое приложение клиента
export function mailtoFallback(order) {
  const body = Object.entries(buildPayload(order))
    .filter(([k]) => !k.startsWith('_'))
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')
  return `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent('Заявка MOMENTO ' + order.id)}&body=${encodeURIComponent(body.slice(0, 1500))}`
}

async function post(order) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000)
  let res
  try {
    res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(buildPayload(order)),
      signal: controller.signal,
    })
  } catch (e) {
    const err = new Error(e?.name === 'AbortError' ? 'timeout' : 'network')
    err.code = err.message
    throw err
  } finally {
    clearTimeout(timer)
  }
  const data = await res.json().catch(() => ({}))
  const ok = res.ok && data.success !== false && data.success !== 'false'
  if (!ok) {
    console.error('[MOMENTO] FormSubmit ответил ошибкой:', res.status, data)
    const err = new Error(data.message || `HTTP ${res.status}`)
    err.code = 'server'
    throw err
  }
  return data
}

export async function sendOrder(order) {
  if (inflight) return inflight
  const fp = fingerprint(order)
  const last = readLast()
  if (last && last.fp === fp && Date.now() - last.t < DUPLICATE_WINDOW) return { duplicate: true }
  if (last && Date.now() - last.t < MIN_GAP) {
    const e = new Error('rate')
    e.code = 'rate'
    throw e
  }
  inflight = post(order)
    .then((d) => {
      writeLast(fp)
      return d
    })
    .finally(() => {
      inflight = null
    })
  return inflight
}
