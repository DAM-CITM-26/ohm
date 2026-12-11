import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { GuardadosProvider } from './context/GuardadosContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <GuardadosProvider>
        <App />
      </GuardadosProvider>

        if (import.meta.env.PROD && 'serviceWorker' in navigator) {
          navigator.serviceWorker.register('./sw.js')
        }
    </HashRouter>
  </StrictMode>,
)