import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { showcase } from '../data/showcase'
import Media from './Media'
import { asset } from '../lib/asset'
import { site } from '../config/site'

/**
 * 스크롤하면 한 장으로 겹쳐 있던 카드가 오른쪽 위 사선 방향으로 펼쳐지는 장면.
 * 이미지는 src/data/showcase.ts 에서 교체합니다.
 */
export default function ShowcaseSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const cards = q('.sc-card') as HTMLElement[]
      const n = cards.length

      // 화면 크기에 맞춘 펼침 간격
      const spread = (i: number) => {
        const w = window.innerWidth
        const sx = w < 768 ? w * 0.05 : w * 0.052
        const sy = w < 768 ? w * 0.035 : w * 0.024
        return {
          x: i * sx,
          y: -i * sy,
          z: -i * 40,
          rotateY: -24,
          rotateZ: -2,
          scale: 1 - i * 0.025,
        }
      }

      // 겹쳐진 상태: 같은 자리, 맨 앞 카드만 보임
      // 각 카드는 자기만의 원근감(transformPerspective)으로 그려 3D 공간에서 서로 파고들지 않게 하고,
      // 앞뒤 순서는 zIndex 로만 정합니다. (맨 앞 카드 = 가장 큰 zIndex)
      cards.forEach((c, i) => gsap.set(c, { zIndex: n - i, transformPerspective: 1800, x: 0, y: 0, z: 0, rotateY: 0, rotateZ: 0, scale: 1 }))

      if (prefersReducedMotion()) {
        cards.forEach((c, i) => gsap.set(c, spread(i)))
        return
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=180%', pin: true, scrub: 0.8, invalidateOnRefresh: true },
      })
      // 앞 카드가 먼저 기울고, 뒤 카드들이 차례로 사선 방향으로 빠져나감
      cards.forEach((c, i) => {
        tl.to(c, { ...spread(i), duration: 1 }, i * 0.06)
      })
      // 펼친 묶음 전체를 살짝 왼쪽으로 옮겨 화면 중앙에 맞춤
      tl.to(q('.sc-stack'), { x: () => -(n - 1) * window.innerWidth * (window.innerWidth < 768 ? 0.025 : 0.022), duration: 1 }, 0)
    },
    { scope: root },
  )

  return (
    <section ref={root} data-theme="dark" className="relative flex h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink text-white" aria-label="작업 미리보기">
      <div className="sc-stage relative aspect-[3/4] h-[clamp(240px,34vh,340px)]">
        <div className="sc-stack absolute inset-0">
          {showcase.map((c, i) => (
            <div
              key={i}
              className="sc-card absolute inset-0 overflow-hidden rounded-[10px] bg-graphite shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
              style={{ transformOrigin: '50% 50%' }}
            >
              {/* 고정 스크롤 + 3D 카드라 lazy 로딩이면 일부 카드가 늦게/안 그려질 수 있어 바로 불러옴 */}
              <Media src={c.image} alt={c.alt} seed={`showcase-${i}`} tone={i % 3 === 1 ? 'light' : 'dark'} eager />
              {/* 유리 같은 하이라이트 */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.18),transparent_40%)]" />
            </div>
          ))}
        </div>
      </div>

      <div className="sc-copy wrap relative z-10 mt-[clamp(28px,4vh,48px)] text-center">
        <p className="display fs-title">
          Ideas, unfolded<span className="text-purple">.</span>
        </p>
        <a href={asset(site.portfolioPdf.href)} download={site.portfolioPdf.filename} className="mono mt-6 inline-flex items-center gap-2 border border-white/70 px-5 py-3 text-[15px] transition-colors hover:border-purple hover:bg-purple">
          Explore Works ↗
        </a>
      </div>
    </section>
  )
}
