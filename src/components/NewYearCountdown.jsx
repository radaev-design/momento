import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import Fireworks from './Fireworks.jsx'
import Reveal from './Reveal.jsx'
import { pluralize } from '../lib/format.js'

const MSK = 3 * 3600 * 1000 // московское время = UTC+3
const GREETING_MS = 10 * 60 * 1000 // 10 минут после полуночи показываем поздравление

const mskYear = (now) => new Date(now + MSK).getUTCFullYear()
// 00:00 1 января следующего года по МСК
const nextTarget = (now) => Date.UTC(mskYear(now) + 1, 0, 1) - MSK
// сколько мс прошло с 00:00 1 января по МСК (null, если сейчас не 1 января)
function sinceMidnight(now) {
  const d = new Date(now + MSK)
  if (d.getUTCMonth() !== 0 || d.getUTCDate() !== 1) return null
  return now - (Date.UTC(d.getUTCFullYear(), 0, 1) - MSK)
}
const pad = (n) => String(n).padStart(2, '0')

export default function NewYearCountdown() {
  const reduce = useReducedMotion()
  const [now, setNow] = useState(() => Date.now())
  const [fx, setFx] = useState(false)
  const [demo, setDemo] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(id)
  }, [])

  // Проверка салюта: добавьте ?salute к адресу сайта
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('salute')) {
      setDemo(true)
      if (!reduce) setFx(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const since = sinceMidnight(now)
  const live = since !== null && since < GREETING_MS
  const greeting = live || demo
  const year = live ? mskYear(now) : mskYear(now) + 1

  // В 00:00 по МСК (или при открытии сайта в первые 10 минут года) — запуск салюта
  useEffect(() => {
    if (live && !reduce) setFx(true)
  }, [live, reduce])

  const diff = Math.max(0, nextTarget(now) - now)
  const parts = [
    [Math.floor(diff / 86400000), 'день', 'дня', 'дней'],
    [Math.floor(diff / 3600000) % 24, 'час', 'часа', 'часов'],
    [Math.floor(diff / 60000) % 60, 'минута', 'минуты', 'минут'],
    [Math.floor(diff / 1000) % 60, 'секунда', 'секунды', 'секунд'],
  ]

  return (
    <section id="newyear" className="ny" aria-label="Отсчёт до Нового года">
      <div className="container ny__inner">
        <Reveal className="ny__head">
          <p className="eyebrow">Новый {year} год · московское время</p>
          {greeting ? (
            <h2 className="ny__title">С Новым {year} годом<em>!</em></h2>
          ) : (
            <h2 className="ny__title">До Нового года <em>осталось</em></h2>
          )}
        </Reveal>

        {greeting ? (
          <>
            <p className="ny__note">Пусть новый год подарит много тёплых моментов. Команда MOMENTO.</p>
            {!reduce && (
              <button type="button" className="btn btn--primary" onClick={() => setFx(true)} disabled={fx}>
                Запустить салют ещё раз
              </button>
            )}
          </>
        ) : (
          <>
            <dl className="ny__timer" role="timer" aria-live="off">
              {parts.map(([value, one, few, many]) => (
                <div className="ny__box" key={one}>
                  <dt>{pad(value)}</dt>
                  <dd>{pluralize(value, one, few, many)}</dd>
                </div>
              ))}
            </dl>
            <p className="ny__note">
              В 00:00 по МСК на сайте запустятся салют, фейерверки и конфетти — оставьте страницу открытой.
            </p>
            <a href="#collection" className="btn btn--primary">Выбрать подарок к празднику</a>
          </>
        )}
      </div>

      {fx && <Fireworks onDone={() => setFx(false)} />}
    </section>
  )
}
