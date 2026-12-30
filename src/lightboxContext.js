import { createContext, useContext } from 'react'

// Any gallery can open the one shared lightbox: open(items, index).
// Kept out of Lightbox.jsx because oxlint wants component files to export
// components only.
export const LightboxContext = createContext({ open: () => {} })

export function useLightbox() {
  return useContext(LightboxContext)
}
