import { SERVICES_BY_ID } from '../data/services.js'
import { formatDateRu, formatDateShort, formatPrice } from './format.js'

// Почта, на которую приходят заявки.
// Отправка идёт через FormSubmit (https://formsubmit.co) — бэкенд не нужен.
// При самой первой отправке FormSubmit пришлёт на эту почту письмо
// со ссылкой «Activate Form» — её нужно нажать один раз.
export const ORDER_EMAIL = 'momento.info24@gmail.com'
const ENDPOINT = `https://formsubmit.co/ajax/${ORDER_EMAIL}`

export function buildPayload(order) {
  const items = order.lines
    .map((l) => `${SERVICES_BY_ID[l.id].title} (${l.qty} шт. × ${formatPrice(SERVICES_BY_ID[l.id].price)})`)
    .join(' • ')
  const qty = order.lines.reduce((s, l) => s + l.qty, 0)

  // Порядок ключей = порядок строк в письме
  return {
    _subject: `🎄 Новая заявка с сайта MOMENTO ${order.id}`,
    _template: 'table',
    _captcha: 'false',
    _replyto: order.customer.email,

    '━━ ИНФОРМАЦИЯ О КЛИЕНТЕ ━━': '',
    'Кто': order.customer.name,
    'Номер для связи': order.customer.phone,
    'Email': order.customer.email,
    'Мессенджер': order.customer.messenger,

    '━━ ДЕТАЛИ ЗАКАЗА ━━': '',
    'Услуга / товар': items,
    'Количество': String(qty),
    'Сумма заказа': formatPrice(order.total),
    'Дата получения': formatDateRu(order.customer.date),
    'Комментарий': order.customer.comment?.trim() || '—',

    '━━ ТЕХНИЧЕСКАЯ ИНФОРМАЦИЯ ━━': '',
    'Дата заявки': formatDateShort(new Date(order.createdAt)),
    'Источник': 'сайт MOMENTO',
    'ID заказа': order.id,
  }
}

export async function sendOrder(order) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000)
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(buildPayload(order)),
      signal: controller.signal,
    })
    const data = await res.json().catch(() => ({}))
    const ok = res.ok && data.success !== false && data.success !== 'false'
    if (!ok) {
      console.error('[MOMENTO] FormSubmit ответил ошибкой:', res.status, data)
      throw new Error(data.message || 'send failed')
    }
    return data
  } finally {
    clearTimeout(timer)
  }
}
