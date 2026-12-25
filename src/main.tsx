import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { modeFor } from './experiments/study'

const Study = lazy(() => import('./experiments/Laboratory'))
const Engine = lazy(() => import('./engine/Playground'))
const mode = modeFor(location.pathname)
const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')
createRoot(root).render(
  <StrictMode>
    <Suspense fallback={<p role="status">Loading scene…</p>}>
      {mode ? <Study initial={mode} /> : location.pathname === '/engine' ? <Engine /> : <App path={location.pathname} />}
    </Suspense>
  </StrictMode>
)
