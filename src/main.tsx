import '@fontsource/geist-sans/400.css'
import '@fontsource/geist-sans/500.css'
import '@fontsource/geist-sans/600.css'
import '@fontsource/geist-sans/700.css'
import '@fontsource/geist-mono/400.css'
import '@fontsource/geist-mono/500.css'
import '@fontsource/geist-mono/600.css'
import './styles/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'

// The page-load entrance holds until Geist has loaded, so no text changes face while it fades
// in. It never waits more than 600ms.
Promise.race([
  Promise.all(
    ['400 1em "Geist Sans"', '500 1em "Geist Sans"', '600 1em "Geist Sans"', '500 1em "Geist Mono"'].map((font) =>
      document.fonts.load(font),
    ),
  ),
  new Promise((resolve) => setTimeout(resolve, 600)),
]).finally(() => document.documentElement.classList.add('fonts-ready'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
