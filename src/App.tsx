import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'
import { initSmoothScroll, scrollToTarget } from './lib/smooth'

export default function App() {
  const { pathname, state } = useLocation()

  useEffect(() => initSmoothScroll(), [])

  // 라우트 이동 시 맨 위로 (이동할 섹션이 지정돼 있으면 Home 에서 처리)
  useEffect(() => {
    if (!(state as { section?: string } | null)?.section) scrollToTarget(0, true)
  }, [pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">
        본문 바로가기
      </a>
      <Header />
      <div id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:id" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  )
}
