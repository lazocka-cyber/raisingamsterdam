import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { captureAttribution } from './lib/tracking.js'
import { applyStoredLang } from './i18n/index.js'

// Zachytit utm_* / fbclid / referrer hned při příchodu — ještě před renderem,
// aby se zdroj neztratil při přesměrování v appce.
captureAttribution()

// Someone who chose Dutch and landed on an English address is sent to the same
// page under /nl; in that case nothing is rendered here.
if (!applyStoredLang()) {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

// Register the service worker so the app is installable and can receive
// SOS push notifications. Fails silently in unsupported browsers.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('Service worker registration failed:', err)
    })
  })
}
