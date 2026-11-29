import { useState } from 'react'
import { LOGO_FILE } from '../data/site.js'

// Показывает картинку public/<LOGO_FILE>. Если файла нет — текстовый логотип.
export default function Logo() {
  const [failed, setFailed] = useState(false)

  if (failed || !LOGO_FILE) {
    return (
      <>
        Momento<span className="logo__dot">.</span>
      </>
    )
  }

  return (
    <img
      className="logo__img"
      src={`${import.meta.env.BASE_URL}${LOGO_FILE}`}
      alt="MOMENTO"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
