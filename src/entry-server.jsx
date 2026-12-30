import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Used only at build time by scripts/prerender.mjs, so the published HTML
// already contains the whole page: readable without JavaScript, by search
// engines, and by AI tools that fetch the link.
export function render() {
  return renderToString(<App />)
}
