import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { modeFor } from './experiments/study'

const Study = lazy(() => import('./experiments/Laboratory'))
const mode = modeFor(location.pathname)
const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')
createRoot(root).render(
  <StrictMode>
    <Suspense fallback={<p role="status">Loading experiment…</p>}>
      {mode ? <Study initial={mode} /> : <App path={location.pathname} />}
    </Suspense>
  </StrictMode>
)
