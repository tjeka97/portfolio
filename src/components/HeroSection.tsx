import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import SplitLines from './SplitLines'
import HeroGlobe from './HeroGlobe'
import { site } from '../config/site'

let introPlayed = false

export default function HeroSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduce = prefersReducedMotion()
      const q = gsap.utils.selector(root)

      // ── Intro ──
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      if (!introPlayed && !reduce) {
        const counter = { v: 0 }
        tl.to(counter, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { const el = q('.intro-num')[0]; if (el) el.textContent = String(Math.round(counter.v)).padStart(3, '0') } })
          .to(q('.intro'), { yPercent: -100, duration: 1, ease: 'expo.inOut' })
      } else {
        gsap.set(q('.intro'), { display: 'none' })
      }
      introPlayed = true

      if (reduce) return
      tl.from(q('.hero-title .line-mask > span'), { yPercent: 115, duration: 1.4, stagger: 0.1 }, '-=0.45')
        .from(q('.hero-fade'), { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, '<0.4')
        .from(q('.hero-globe'), { opacity: 0, scale: 0.86, duration: 1.8 }, '<')

      // ── 스크롤: 타이틀이 살짝 밀려 올라가며 흐려짐 ──
      gsap.to(q('.hero-title'), { yPercent: -18, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to(q('.hero-globe'), { yPercent: 14, scale: 0.92, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="top" data-theme="dark" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      {/* Intro overlay */}
      <div className="intro fixed inset-0 z-[60] flex items-end justify-between bg-ink p-[var(--gutter)] text-white" aria-hidden>
        <span className="label text-gray">Loading portfolio</span>
        <span className="intro-num display fs-display text-purple">000</span>
      </div>

      {/* 배경 미세 그리드 */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '120px 120px' }} />
      {/* 은은한 퍼플 광원 */}
      <div className="pointer-events-none absolute left-[30%] top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple/15 blur-[120px]" />
      {/* 키비주얼 — 타이틀 우측 지구 (모바일에선 뒤로 흐리게) */}
      <div className="pointer-events-none absolute right-[-32vw] top-[8%] aspect-square w-[100vw] opacity-45 md:right-0 md:top-1/2 md:w-[min(52vw,760px)] md:-translate-y-1/2 md:opacity-100">
        <div className="absolute inset-[22%] rounded-full bg-purple/25 blur-[90px]" />
        <HeroGlobe className="hero-globe relative block h-full w-full" />
      </div>

      <div className="wrap relative z-10 flex flex-1 flex-col justify-center pt-28">
        <p className="hero-fade label mb-6 text-lavender">[ Personal Creative Portfolio — {new Date().getFullYear()} ]</p>
        <h1 className="hero-title display fs-display">
          <SplitLines lines={['IDEAS INTO', <>VISUALS<span className="text-purple">.</span></>]} />
        </h1>
        <p className="hero-fade mono mt-8 max-w-[520px] fs-body leading-relaxed text-white/75">
          I create visual experiences through design, motion and imagination.
        </p>
      </div>

      {/* 하단 직무 + 스크롤 인디케이터 */}
      <div className="wrap relative z-10 grid grid-cols-2 items-end gap-6 border-t border-white/10 py-6 md:grid-cols-[1fr_auto]">
        <ul className="hero-fade col-span-2 flex flex-wrap gap-x-8 gap-y-2 md:col-span-1">
          {site.roles.map((r, i) => (
            <li key={r} className="mono text-[15px] text-white/80"><span className="mr-2 text-purple">0{i + 1}</span>{r}</li>
          ))}
        </ul>
        <a href="#disciplines" className="hero-fade label col-span-2 flex items-center gap-3 text-white/60 hover:text-white md:col-span-1">
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-white/20">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrolldot_1.8s_ease-in-out_infinite] bg-purple" />
          </span>
        </a>
      </div>
      <style>{`@keyframes scrolldot{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  )
}
