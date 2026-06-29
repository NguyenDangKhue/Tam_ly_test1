import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { DataProvider } from './context/DataContext'
import { HomePage } from './pages/HomePage'
import { PlayPage } from './pages/PlayPage'
import { AdminLoginPage, AdminDashboardPage } from './pages/AdminPage'
import './index.css'

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

// GitHub Pages: chuyển ?/play thành /play sau khi 404.html redirect
if (window.location.search.startsWith('?/')) {
  const path =
    window.location.search.slice(2).replace(/~and~/g, '&') + window.location.hash
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`
  window.history.replaceState(null, '', `${base}${path}`)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DataProvider>
      <BrowserRouter basename={routerBasename}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/play" element={<PlayPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
        </Routes>
      </BrowserRouter>
    </DataProvider>
  </StrictMode>,
)
