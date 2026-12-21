import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import HieuThenPage from './pages/HieuThenPage.jsx'
import NgheThenPage from './pages/NgheThenPage.jsx'
import GapThenPage from './pages/GapThenPage.jsx'
import CungThenPage from './pages/CungThenPage.jsx'
import ArticlePage from './pages/ArticlePage.jsx'
import { PageHeading, RouteButton } from './components/Wireframe.jsx'
import './styles.css'

function NotFoundPage() {
  return (
    <>
      <PageHeading title="Không tìm thấy trang" />
      <div className="container not-found">
        <RouteButton to="/">Về trang chủ</RouteButton>
      </div>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="hieu-then" element={<HieuThenPage />} />
          <Route path="nghe-then" element={<NgheThenPage />} />
          <Route path="gap-then" element={<GapThenPage />} />
          <Route path="cung-then-luu-thanh" element={<CungThenPage />} />
          <Route path="bai-viet/:slug" element={<ArticlePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
