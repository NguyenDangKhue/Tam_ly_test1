import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { DataProvider } from './context/DataContext'
import { HomePage } from './pages/HomePage'
import { PlayPage } from './pages/PlayPage'
import { AdminLoginPage, AdminDashboardPage } from './pages/AdminPage'
import './index.css'

// GitHub Pages: chuyển ?/play thành /play sau khi 404.html redirect
if (window.location.search.startsWith('?/')) {
  const path =
    window.location.search.slice(2).replace(/~and~/g, '&') + window.location.hash
  window.history.replaceState(null, '', `${import.meta.env.BASE_URL}${path}`)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DataProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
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
