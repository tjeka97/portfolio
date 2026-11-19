import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Navigation from './Navigation'
import { site } from '../config/site'

/**
 * 고정 헤더 — 현재 아래에 깔린 섹션의 data-theme(dark/light/purple)을 읽어 글자색을 바꿉니다.
 */
export default function Header() {
  const [theme, setTheme] = useState<'dark' | 'light' | 'purple'>('dark')
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 200)
      last = y
      const el = document.elementsFromPoint(window.innerWidth / 2, 36).find((n) => (n as HTMLElement).closest?.('[data-theme]') && !(n as HTMLElement).closest('header'))
      const t = (el as HTMLElement | undefined)?.closest('[data-theme]')?.getAttribute('data-theme')
      if (t === 'dark' || t === 'light' || t === 'purple') setTheme(t)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const color = open ? 'text-white' : theme === 'light' ? 'text-ink' : 'text-white'

  return (
    <header
      className={`wrap fixed inset-x-0 top-0 z-50 flex items-center justify-between py-5 transition-[transform,color] duration-500 ease-expo ${color} ${
        hidden && !open ? '-translate-y-full' : ''
      }`}
    >
      <Link to="/" className="display relative z-10 text-[22px] leading-none tracking-[-0.04em]" aria-label="홈으로">
        {site.name}
        <span className="text-purple">.</span>
      </Link>

      <Navigation variant="bar" />

      <button
        type="button"
        className="mono relative z-10 flex h-11 items-center gap-3 text-[15px] font-medium md:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? 'Close' : 'Menu'}
        <span className="relative block h-3 w-6">
          <span className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
          <span className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
        </span>
      </button>

      <div
        id="mobile-menu"
        className={`wrap fixed inset-0 flex flex-col justify-end bg-ink pb-16 pt-28 transition-[clip-path] duration-700 ease-expo md:hidden ${
          open ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'
        }`}
        aria-hidden={!open}
      >
        <Navigation variant="overlay" onNavigate={() => setOpen(false)} />
        <p className="label mt-10 text-gray">{site.role}</p>
      </div>
    </header>
  )
}
