import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import './index.css'

// Ask the OS not to evict IndexedDB under storage pressure: this device holds the only copy of the data.
void navigator.storage?.persist?.()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
