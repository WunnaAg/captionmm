import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'

import '@fontsource/noto-sans-myanmar/400.css'
import '@fontsource/noto-sans-myanmar/600.css'
import './index.css'

import App from './App'
import { colors } from './content'
import { EditorPage } from './pages/EditorPage'
import { LandingPage } from './pages/LandingPage'

// index.css reads the colours from these variables, e.g. --brand-yellow.
for (const [name, value] of Object.entries(colors)) {
  document.documentElement.style.setProperty(`--brand-${name}`, value)
}

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/editor', element: <EditorPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
