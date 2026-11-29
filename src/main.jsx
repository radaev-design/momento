import React from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource/playfair-display/latin-600.css'
import '@fontsource/playfair-display/cyrillic-600.css'
import '@fontsource/playfair-display/latin-700.css'
import '@fontsource/playfair-display/cyrillic-700.css'
import '@fontsource/playfair-display/latin-400-italic.css'
import '@fontsource/playfair-display/cyrillic-400-italic.css'
import '@fontsource/playfair-display/latin-600-italic.css'
import '@fontsource/playfair-display/cyrillic-600-italic.css'
import '@fontsource-variable/manrope/index.css'

import './styles/tokens.css'
import './styles/base.css'
import './styles/header.css'
import './styles/hero.css'
import './styles/collection.css'
import './styles/sections.css'
import './styles/cart.css'
import './styles/shop.css'
import './styles/chat.css'
import './styles/ny.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
