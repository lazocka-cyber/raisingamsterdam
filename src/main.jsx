import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { captureAttribution } from './lib/tracking.js'
import { applyStoredLang } from './i18n/index.js'

// Zachytit utm_* / fbclid / referrer hned při příchodu — ještě před renderem,
// aby se zdroj neztratil při přesměrování v appce.
captureAttribution()

// Someone who chose Dutch and landed on an English address is sent to the same
// page under /nl; in that case nothing is loaded or rendered here.
// App is imported only AFTER that decision, on purpose: importing it creates the
// Supabase client, which reads sign-in tokens from the address and clears them.
// On the way back from Google that must happen on the /nl page, not here,
// otherwise it can race with the redirect and leave an empty page.
if (!applyStoredLang()) {
  import('./App.jsx').then(({ default: App }) => {
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })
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
