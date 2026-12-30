import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { workingView } from './viewMode'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The published HTML is prerendered (scripts/prerender.mjs). The public view
// renders exactly that markup, so React adopts it in place. The ?form view
// differs from it, and the dev server serves no prerendered markup, so both
// render fresh.
if (container.hasChildNodes() && !workingView) hydrateRoot(container, app)
else createRoot(container).render(app)
