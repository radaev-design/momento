import { useEffect, useRef } from 'react'
import { startCelebration } from '../lib/celebrate.js'

export default function Fireworks({ onDone }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return undefined
    return startCelebration(ref.current, { onDone })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <canvas ref={ref} className="fx" aria-hidden="true" />
}
