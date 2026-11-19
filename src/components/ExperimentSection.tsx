import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { experiments } from '../data/experiments'
import { site } from '../config/site'
import Media from './Media'

/**
 * 실험 작업 — 화면 고정 없이 일반 스크롤로 보는 그리드.
 * (바로 아래 Ideas, unfolded 가 화면 고정 연출이라, 고정 장면이 연달아 나오지 않게 함)
 * 데이터가 없으면 "준비 중" 상태, site.showExperiments=false 면 섹션 숨김.
 */
export default function ExperimentSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      q('.x-reveal').forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
    },
    { scope: root },
  )

  if (!site.showExperiments) return null

  return (
    <section ref={root} id="lab" data-theme="dark" className="relative overflow-hidden bg-ink py-[clamp(96px,12vw,180px)] text-white">
      <div className="wrap">
        {/* 타이틀 */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-purple">( 03 ) Creative Experiment</p>
            <h2 className="display mt-4 fs-title">
              CREATIVE <span className="text-white/45">EXPERIMENT</span><span className="text-purple">.</span>
            </h2>
          </div>
          <p className="max-w-[380px] pb-1 text-[16px] leading-relaxed text-white/60">
            AI 비주얼, 3D 아트워크, 캐릭터, 실험적 그래픽. 결과보다 과정을 즐기는 작업을 전시 공간처럼 걸어 두었습니다.
          </p>
        </div>

        {experiments.length === 0 ? (
          <p className="display mt-14 fs-sub text-white/30">Coming soon.</p>
        ) : (
          <div className="mt-[clamp(40px,5vw,72px)] grid grid-cols-1 gap-x-[clamp(16px,2.6vw,40px)] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {experiments.map((e, i) => (
              <figure key={e.id} className="x-reveal">
                <div className="group relative aspect-[4/5] w-full overflow-hidden bg-graphite">
                  <div className="h-full w-full transition-transform duration-[1.2s] ease-expo group-hover:scale-105">
                    <Media src={e.image} alt={e.title} seed={e.id} tone="dark" />
                  </div>
                </div>
                <figcaption className="mt-4 flex items-baseline justify-between gap-6">
                  <span className="mono text-[15px]"><span className="mr-3 text-purple">Fig.{String(i + 1).padStart(2, '0')}</span>{e.title}</span>
                  <span className="label text-[11px] text-gray">{e.type}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
