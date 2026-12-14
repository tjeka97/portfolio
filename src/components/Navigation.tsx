import { Link, useLocation } from 'react-router-dom'
import type { MouseEvent } from 'react'
import { scrollToTarget } from '../lib/smooth'
import { asset } from '../lib/asset'
import { site } from '../config/site'

export const NAV_ITEMS = [
  { id: 'works', label: 'Works' },
  { id: 'motion', label: 'Motion' },
  { id: 'lab', label: 'Lab' },
  { id: 'contact', label: 'Contact' },
]

interface Props {
  onNavigate?: () => void
  variant: 'bar' | 'overlay'
}

/** 메인에서는 섹션 앵커로, 상세 페이지에서는 메인의 해당 섹션으로 이동 */
export default function Navigation({ onNavigate, variant }: Props) {
  const { pathname } = useLocation()
  // 메인: 그 자리에서 섹션으로 스크롤 / 상세: 메인으로 이동하면서 섹션 정보를 넘김 (Home 에서 스크롤)
  const go = (id: string) => (e: MouseEvent) => {
    onNavigate?.()
    if (pathname === '/') {
      e.preventDefault()
      scrollToTarget(`#${id}`)
    }
  }

  if (variant === 'overlay') {
    return (
      <nav aria-label="모바일 메뉴" className="flex flex-col gap-2">
        {NAV_ITEMS.map((n, i) => (
          <Link key={n.id} to="/" state={{ section: n.id }} onClick={go(n.id)} className="display group flex items-baseline gap-4 fs-title text-white">
            <span className="mono text-sm font-medium tracking-normal text-lavender">0{i + 1}</span>
            <span className="transition-colors group-hover:text-purple">{n.label}</span>
          </Link>
        ))}
        <a
          href={asset(site.portfolioPdf.href)}
          download={site.portfolioPdf.filename}
          onClick={onNavigate}
          className="mono mt-8 inline-flex w-fit items-center gap-2 border border-white/70 px-5 py-3 text-[15px] text-white transition-colors hover:border-purple hover:bg-purple"
        >
          Explore Works ↗
        </a>
      </nav>
    )
  }

  return (
    <nav aria-label="주요 메뉴" className="hidden items-center gap-[clamp(20px,2.6vw,44px)] md:flex">
      {NAV_ITEMS.map((n) => (
        <Link key={n.id} to="/" state={{ section: n.id }} onClick={go(n.id)} className="mono group relative overflow-hidden text-[15px] font-medium">
          <span className="block transition-transform duration-500 ease-expo group-hover:-translate-y-full">{n.label}</span>
          <span className="absolute inset-0 translate-y-full text-purple transition-transform duration-500 ease-expo group-hover:translate-y-0">{n.label}</span>
        </Link>
      ))}
      {/* 포트폴리오 PDF 다운로드 — Showcase 버튼과 같은 모양, 글자색은 헤더 테마를 따름 */}
      <a
        href={asset(site.portfolioPdf.href)}
        download={site.portfolioPdf.filename}
        className="mono inline-flex items-center gap-2 border border-current px-4 py-2 text-[15px] font-medium transition-colors hover:border-purple hover:bg-purple hover:text-white"
      >
        Explore Works ↗
      </a>
    </nav>
  )
}
