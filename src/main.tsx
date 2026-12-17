import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

const root = createRoot(document.getElementById('root')!)

function renderApplication() {
  root.render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
}

if (import.meta.env.DEV) {
  void import('./lib/devSeed').then(({ seedLocalDemoDataFromQuery }) => {
    seedLocalDemoDataFromQuery()
  })
}

if (import.meta.env.DEV && window.self === window.top) {
  void import('./dev/ResponsivePreview').then(({ ResponsivePreview }) => {
    root.render(
      <StrictMode>
        <ResponsivePreview />
      </StrictMode>,
    )
  })
} else {
  renderApplication()
}
