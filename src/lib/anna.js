// Простой бот «Анна»: без AI, на правилах и данных каталога сайта.
// Понимает ключевые слова, помнит последнюю тему (услугу / категорию), иначе переспрашивает.
import { BUNDLES, CATEGORIES, ITEMS_BY_ID, RUSH_RATE, SERVICES, TIERS } from '../data/services.js'
import { SOCIALS } from '../data/site.js'
import { ORDER_EMAIL } from './order.js'
import { formatPrice } from './format.js'

const norm = (s) =>
  s.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()

const CAT_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]))
const CAT_WORD = { design: 'дизайну', sites: 'сайтам', video: 'AI-видео', photo: 'фото' }

const SERVICE_RULES = [
  ['p-family', (k) => k.s(['семейн'])],
  ['s-anim', (k) => k.s(['интерактив']) || (k.s(['сайт']) && k.s(['анимац']))],
  ['s-love', (k) => k.s(['романт', 'любов']) || (k.s(['сайт']) && k.s(['поздрав']))],
  ['s-gift', (k) => k.s(['сайт']) && k.s(['подар', 'персонал', 'именн'])],
  ['s-card', (k) => k.s(['визитк'])],
  ['v-ai', (k) => k.e(['ai', 'ии']) || k.s(['нейросет', 'искусствен'])],
  ['v-photo', (k) => k.s(['видео', 'ролик', 'слайд']) && k.s(['фото', 'снимк'])],
  ['v-creative', (k) => k.s(['креатив'])],
  ['v-greet', (k) => k.s(['видеопоздрав']) || (k.s(['видео']) && k.s(['поздрав']))],
  ['p-restore', (k) => k.s(['реставр', 'восстанов', 'царапин', 'потерт'])],
  ['p-color', (k) => k.s(['цветокор', 'раскрас', 'колоризац', 'черно']) || (k.s(['цвет']) && k.s(['фото', 'снимк']))],
  ['p-enhance', (k) => k.s(['качеств', 'резк', 'размыт', 'улучшен'])],
  ['p-animate', (k) => k.s(['анимац', 'оживл', 'ожив']) && !k.s(['сайт'])],
  ['d-cloth', (k) => k.s(['одежд', 'худи', 'футбол', 'свитшот', 'толстовк'])],
  ['d-print', (k) => k.s(['принт', 'макет', 'постер'])],
  ['d-gift', (k) => k.s(['упаковк', 'открытк', 'бирк', 'конверт'])],
]

const CAT_RULES = [
  ['photo', (k) => k.s(['фото', 'снимк'])],
  ['video', (k) => k.s(['видео', 'ролик'])],
  ['sites', (k) => k.s(['сайт', 'веб'])],
  ['design', (k) => k.s(['дизайн', 'макет', 'принт', 'одежд'])],
]

const mailto = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent('Вопрос с сайта MOMENTO')}`
const CTA_CATALOG = { label: 'Открыть каталог', href: '#collection' }
const CTA_ORDER = { label: 'Оформить заявку', action: 'checkout' }
const BASE_CHIPS = ['Цены', 'Сроки', 'Наборы', 'Как заказать']

const tiersText = (sv) =>
  TIERS.map((t, i) => `• ${t.label} — ${formatPrice(sv.tiers[i][0])} (${sv.tiers[i][1]})`).join('\n')

const fromPrice = (sv) => formatPrice(sv.tiers[0][0])
const inCat = (cat) => SERVICES.filter((x) => x.cat === cat)

export function reply(input, prev = {}) {
  const tok = norm(input).split(' ').filter(Boolean)
  const k = {
    s: (stems) => tok.some((w) => stems.some((st) => w.startsWith(st))),
    e: (words) => tok.some((w) => words.includes(w)),
  }
  const ctx = { service: prev.service || null, cat: prev.cat || null, op: prev.op || 0 }
  const out = (text, extra = {}) => ({ ctx, text, ...extra })

  // ---- оператор: 3 и более раза — отдаём контакт ----
  if (k.s(['оператор', 'менеджер'])) {
    ctx.op += 1
    if (ctx.op === 1) {
      return out('Я Анна, виртуальный помощник. Давайте попробую помочь сама: спросите про цены, сроки, состав услуг или как оформить заказ.', { chips: BASE_CHIPS })
    }
    if (ctx.op === 2) {
      return out('Поняла, вам нужен живой специалист. Задайте вопрос — постараюсь ответить. Если всё же нужен человек, напишите «оператор» ещё раз, и я дам прямой контакт.', { chips: BASE_CHIPS })
    }
    const actions = [{ label: ORDER_EMAIL, href: mailto }]
    if (SOCIALS.telegram) actions.push({ label: 'Написать в Telegram', href: SOCIALS.telegram })
    return out('Передаю вам прямой контакт. Напишите нам на почту — ответим в течение дня:', { actions, chips: [] })
  }

  if (k.s(['спасибо', 'благодар', 'спс'])) {
    return out('Пожалуйста! Если появятся вопросы — я здесь. Когда будете готовы, оформите заявку, и мы свяжемся с вами.', { actions: [CTA_ORDER], chips: BASE_CHIPS })
  }

  if (k.s(['бот', 'робот']) || (k.s(['ты', 'вы']) && k.s(['живая', 'живой', 'человек']))) {
    return out('Я Анна — виртуальный помощник MOMENTO. Отвечаю на вопросы по информации с сайта. Если нужен человек, напишите «оператор».', { chips: BASE_CHIPS })
  }

  // ---- что нашли в сообщении ----
  let found = null
  for (const [id, rule] of SERVICE_RULES) {
    if (rule(k)) { found = id; break }
  }
  let foundCat = null
  for (const [id, rule] of CAT_RULES) {
    if (rule(k)) { foundCat = id; break }
  }
  if (found) {
    ctx.service = found
    ctx.cat = ITEMS_BY_ID[found].cat
  } else if (foundCat) {
    ctx.cat = foundCat
    ctx.service = null
  }
  const sv = ctx.service ? ITEMS_BY_ID[ctx.service] : null
  const cat = ctx.cat

  const ctxChips = sv ? ['Цена', 'Срок', 'Что входит', 'Оформить заявку'] : cat ? ['Цены', 'Сроки', 'Оформить заявку'] : BASE_CHIPS

  // ---- наборы ----
  if (k.s(['набор', 'комплект'])) {
    const list = BUNDLES.map((b) => `• ${b.title} — ${b.id === 'b-all' ? 'от ' : ''}${formatPrice(b.price)} (${b.days})`).join('\n')
    return out(`Готовые наборы с выгодой:\n${list}\nСостав каждого набора — в разделе «Наборы».`, { actions: [{ label: 'Смотреть наборы', href: '#bundles' }], chips: ['Как заказать', 'Цены', 'Сроки'] })
  }

  // ---- срочность ----
  if (k.s(['срочн', 'быстр', 'горит', 'ускор'])) {
    return out(`Срочное выполнение доступно: +${Math.round(RUSH_RATE * 100)}% к стоимости заказа. Отметьте это в форме заявки, а точный срок подтвердим при согласовании.`, { actions: [CTA_ORDER], chips: ctxChips })
  }

  // ---- прочие темы ----
  if (k.s(['оплат', 'платит', 'платеж', 'предоплат', 'налич', 'перевод']) || k.e(['картой', 'карта', 'карту'])) {
    return out('Способ и порядок оплаты мы согласуем лично после подтверждения заказа.', { chips: ctxChips })
  }
  if (k.s(['контакт', 'почт', 'телеграм', 'telegram', 'связ', 'написат', 'email', 'mail', 'телефон'])) {
    const actions = [{ label: ORDER_EMAIL, href: mailto }]
    if (SOCIALS.telegram) actions.push({ label: 'Telegram', href: SOCIALS.telegram })
    return out('Связаться с нами можно по почте или через форму заявки — отвечаем в течение дня.', { actions, chips: ctxChips })
  }
  if (k.s(['отзыв'])) {
    return out('Сейчас в блоке «Отзывы» показаны примеры оформления: настоящие отзывы клиентов будут появляться по мере выполнения заказов.', { actions: [{ label: 'К отзывам', href: '#reviews' }], chips: ctxChips })
  }
  if (k.s(['правк', 'переделат', 'исправ', 'понрав'])) {
    return out('Правки в рамках согласованного задания входят в стоимость. Мы показываем черновик заранее, а объём правок уточняем при подтверждении заказа.', { chips: ctxChips })
  }
  if (k.s(['присл', 'материал', 'загруз', 'скинуть'])) {
    return out('Понадобятся фотографии, ваши пожелания и пара фактов о человеке, которому дарите. После заявки мы свяжемся и уточним, что именно нужно для вашей услуги.', { actions: [CTA_ORDER], chips: ctxChips })
  }
  if (k.s(['тариф', 'пакет', 'стандарт', 'премиум', 'старт']) || k.e(['start', 'standard', 'premium'])) {
    if (sv && sv.kind === 'service') {
      return out(`Пакеты для «${sv.title}»:\n${tiersText(sv)}`, { actions: [CTA_CATALOG], chips: ctxChips })
    }
    return out('У каждой услуги три пакета: START — базовый вариант, STANDARD — самый популярный, PREMIUM — максимум деталей и вариантов. Про какую услугу рассказать подробнее?', { chips: CATEGORIES.map((c) => c.label) })
  }

  // ---- «что входит» ----
  if (k.s(['входит', 'состав', 'включ', 'получу', 'получит', 'подробн', 'расскаж', 'опис'])) {
    if (sv && sv.kind === 'service') {
      return out(`«${sv.title}» — ${sv.desc}\nЧто входит:\n${sv.includes.map((x) => `• ${x}`).join('\n')}`, { actions: [CTA_CATALOG], chips: ctxChips })
    }
    if (cat) {
      return out(`По ${CAT_WORD[cat]} у нас:\n${inCat(cat).map((x) => `• ${x.title}`).join('\n')}\nНазовите услугу — расскажу подробнее.`, { chips: ctxChips })
    }
  }

  // ---- цена ----
  if (k.s(['цен', 'стоим', 'сколько', 'прайс', 'руб', 'дорог', 'почем', 'дешев'])) {
    if (sv && sv.kind === 'service') {
      return out(`«${sv.title}»:\n${tiersText(sv)}\nДопы выбираются в карточке услуги.`, { actions: [CTA_CATALOG, CTA_ORDER], chips: ['Срок', 'Что входит', 'Наборы'] })
    }
    if (cat) {
      return out(`Цены по ${CAT_WORD[cat]} (пакет START):\n${inCat(cat).map((x) => `• ${x.title} — от ${fromPrice(x)}`).join('\n')}\nНазовите услугу — покажу все три пакета.`, { actions: [CTA_CATALOG], chips: ['Сроки', 'Наборы', 'Оформить заявку'] })
    }
    const lines = CATEGORIES.map((c) => `• ${c.label} — от ${formatPrice(Math.min(...inCat(c.id).map((x) => x.tiers[0][0])))}`).join('\n')
    return out(`Цены зависят от услуги и пакета:\n${lines}\nО какой теме рассказать подробнее?`, { chips: CATEGORIES.map((c) => c.label) })
  }

  // ---- сроки ----
  if (k.s(['срок', 'долго', 'когда', 'успе', 'готов', 'дн', 'недел'])) {
    if (sv && sv.kind === 'service') {
      return out(`Сроки для «${sv.title}»:\n${tiersText(sv)}`, { chips: ['Цена', 'Что входит', 'Срочно'] })
    }
    if (cat) {
      return out(`Сроки по ${CAT_WORD[cat]} (пакет START):\n${inCat(cat).map((x) => `• ${x.title} — ${x.tiers[0][1]}`).join('\n')}`, { chips: ['Цены', 'Срочно', 'Оформить заявку'] })
    }
    return out('Сроки зависят от услуги: от 1 дня для фото до 2–3 недель для сложных сайтов. Для спешных заказов есть срочное выполнение. Какая услуга интересует?', { chips: CATEGORIES.map((c) => c.label) })
  }

  // ---- оформление ----
  if (k.s(['заказ', 'оформ', 'заявк', 'куп', 'хочу', 'хотел', 'приобр'])) {
    return out('Всё просто:\n1. Выберите услугу и пакет в каталоге\n2. Оставьте заявку — она сразу придёт нам\n3. Мы свяжемся, согласуем детали и сделаем черновик\n4. Вы получите готовый подарок', { actions: [CTA_CATALOG, CTA_ORDER], chips: ctxChips })
  }

  // ---- просто услуга / категория ----
  if (sv && sv.kind === 'service' && found) {
    return out(`«${sv.title}» — ${sv.desc}\nОт ${fromPrice(sv)}, срок от ${sv.tiers[0][1]}. Что рассказать: цену, срок или состав?`, { actions: [CTA_CATALOG], chips: ctxChips })
  }
  if (cat && foundCat) {
    return out(`По ${CAT_WORD[cat]} у нас:\n${inCat(cat).map((x) => `• ${x.title} — от ${fromPrice(x)}`).join('\n')}\nКакая услуга интересна?`, { actions: [CTA_CATALOG], chips: ctxChips })
  }

  // ---- приветствие ----
  if (k.s(['привет', 'здравств', 'добрый', 'добрая', 'хай', 'доброе']) || k.e(['hi', 'hello'])) {
    return out('Здравствуйте! Я Анна из MOMENTO. Подскажу по ценам, срокам и составу услуг. Что вас интересует?', { chips: BASE_CHIPS })
  }

  // ---- не поняла: переспрашиваем с учётом контекста ----
  if (sv && sv.kind === 'service') {
    return out(`Не совсем поняла. По «${sv.title}» могу рассказать цену, срок или что входит — что именно интересует?`, { chips: ctxChips })
  }
  if (cat) {
    return out(`Не совсем поняла. По ${CAT_WORD[cat]} могу рассказать про цены, сроки и состав услуг — что именно интересует?`, { chips: ctxChips })
  }
  return out('Не совсем поняла вас. Уточните, пожалуйста: вас интересует дизайн, сайты, AI-видео или фото? Или спросите про цены, сроки и наборы.', { chips: [...CATEGORIES.map((c) => c.label), 'Наборы'] })
}
