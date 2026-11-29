import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/index.css'
import App from '@/App'
import { capabilities, eras, phases, totalWorks } from '@/data'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// ponytail: one self-check. If the data breaks, this fails in the dev console.
if (import.meta.env.DEV) {
  queueMicrotask(() => {
    console.assert(
      eras.reduce((n, e) => n + e.items.length, 0) === totalWorks,
      'totalWorks does not match the contents of eras',
    )
    console.assert(phases.length === 5, `expected 5 phases, got ${phases.length}`)
    console.assert(
      eras.every((e) => e.items.every((i) => i.title && i.desc && i.type)),
      'a work item is missing title, desc, or type',
    )
    console.assert(
      capabilities.every((c) => c.grup && c.nama && c.isi && c.poin?.length === 3),
      'a capability is missing grup, nama, isi, or its three points',
    )
    console.info(`[zb] ${totalWorks} works, ${eras.length} eras, ${phases.length} phases`)
  })
}
