export const formatPrice = (n) =>
  new Intl.NumberFormat('ru-RU').format(n).replace(/ /g, ' ') + ' ₽'

export function pluralize(n, one, few, many) {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return one
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few
  return many
}

export function formatPhone(value) {
  let d = value.replace(/\D/g, '')
  if (!d) return ''
  if (d[0] === '8') d = '7' + d.slice(1)
  if (d[0] !== '7') d = '7' + d
  d = d.slice(0, 11)
  let s = '+7'
  if (d.length > 1) s += ' ' + d.slice(1, 4)
  if (d.length > 4) s += ' ' + d.slice(4, 7)
  if (d.length > 7) s += '-' + d.slice(7, 9)
  if (d.length > 9) s += '-' + d.slice(9, 11)
  return s
}

export function todayISO() {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

// "2026-12-25" -> "25 декабря"
export function formatDateRu(iso) {
  if (!iso) return '—'
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const sameYear = y === new Date().getFullYear()
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    ...(sameYear ? {} : { year: 'numeric' }),
  })
}

export function formatDateShort(date = new Date()) {
  return date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

// Номер заявки вида #00124: минуты с 28.11.2026, 5 знаков
export function makeOrderId() {
  const n = Math.max(1, Math.floor((Date.now() - Date.UTC(2026, 10, 28)) / 60000))
  return '#' + String(n).padStart(5, '0')
}
