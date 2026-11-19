import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion, isTouch } from './motion'

let lenis: Lenis | null = null

/** Lenis 부드러운 스크롤 + GSAP ScrollTrigger 동기화. 터치 기기·모션 줄이기에서는 기본 스크롤 사용. */
let inited = false
export function initSmoothScroll() {
  if (inited) return
  inited = true
  if (!prefersReducedMotion() && !isTouch()) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis?.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
  }

  // 같은 페이지 안의 앵커 링크(#about 등)를 부드럽게 이동
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
    if (!a) return
    const h = a.getAttribute('href')!
    // '#works' 같은 섹션 앵커만 처리 ('#/work/..' 같은 페이지 주소는 라우터에 맡김)
    if (!/^#[A-Za-z][\w-]*$/.test(h)) return
    const el = document.querySelector(h)
    if (!el) return
    e.preventDefault()
    scrollToTarget(h)
  })
}

export function scrollToTarget(target: string | number, immediate = false) {
  // 페이지가 바뀌어 문서 높이가 달라졌을 수 있으니, 이동 전에 Lenis 가 높이를 다시 재게 함
  lenis?.resize()
  if (typeof target === 'string') {
    const el = document.querySelector(target) as HTMLElement | null
    if (!el) return
    if (lenis) lenis.scrollTo(el, { immediate, force: true })
    else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
    return
  }
  if (lenis) lenis.scrollTo(target, { immediate, force: true })
  else window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' })
}
