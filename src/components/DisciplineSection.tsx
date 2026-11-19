import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { disciplines } from '../data/disciplines'

/** 티켓 양옆 홈(구멍) — 절취선 높이(72%)에 반원 마스크 */
const notchMask = {
  WebkitMask:
    'radial-gradient(circle 16px at 0 72%, transparent 97%, #000) left / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 72%, transparent 97%, #000) right / 51% 100% no-repeat',
  mask: 'radial-gradient(circle 16px at 0 72%, transparent 97%, #000) left / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 72%, transparent 97%, #000) right / 51% 100% no-repeat',
} as const

// 올라오기 전 기울기 (카드마다 다르게)
const START = [
  { rotateZ: -14, rotateY: 28, rotateX: 18 },
  { rotateZ: 10, rotateY: -24, rotateX: 22 },
  { rotateZ: -8, rotateY: 30, rotateX: 16 },
  { rotateZ: 12, rotateY: -28, rotateX: 20 },
]

/**
 * 스크롤하면 티켓 카드가 아래에서 하나씩 회전하며 올라와 한 줄로 정렬되는 장면.
 * 데스크톱: 화면 고정 + 스크롤 연동 / 태블릿·모바일: 카드가 보일 때 하나씩 등장.
 */
export default function DisciplineSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      const cards = q('.tk-card') as HTMLElement[]
      const mm = gsap.matchMedia()

      mm.add('(min-width: 1024px)', () => {
        cards.forEach((c, i) => gsap.set(c, { yPercent: 140 + i * 25, opacity: 0, ...START[i % START.length] }))
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          // refreshPriority: 화면 폭이 바뀌어 이 고정 장면이 나중에 생겨도, 아래쪽 고정 장면보다 먼저 위치를 계산
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=220%', pin: true, scrub: 0.9, refreshPriority: 1 },
        })
        tl.fromTo(q('.tk-bg'), { opacity: 1, filter: 'blur(0px)', scale: 1 }, { opacity: 0.35, filter: 'blur(10px)', scale: 0.94, duration: 1 }, 0)
        cards.forEach((c, i) => {
          tl.to(c, { yPercent: 0, opacity: 1, rotateZ: 0, rotateY: 0, rotateX: 0, duration: 1.2 }, 0.3 + i * 0.55)
        })
        tl.from(q('.tk-note'), { opacity: 0, y: 20, duration: 0.5 }, '>-0.2')
      })

      mm.add('(max-width: 1023px)', () => {
        cards.forEach((c, i) =>
          gsap.fromTo(
            c,
            { y: 140, opacity: 0, ...START[i % START.length] },
            { y: 0, opacity: 1, rotateZ: 0, rotateY: 0, rotateX: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 92%' } },
          ),
        )
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  const total = String(disciplines.length).padStart(2, '0')

  return (
    <section ref={root} id="disciplines" data-theme="light" className="relative overflow-hidden bg-lilac text-ink lg:h-[100svh]">
      {/* 배경 안내 문구 (주인공은 카드) */}
      <div className="tk-bg pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center" aria-hidden>
        <p className="display fs-sub tracking-[-0.03em]">무엇을 만드는지,</p>
        <p className="display mt-2 fs-sub tracking-[-0.03em]">한 장씩 소개합니다.</p>
      </div>

      <h2 className="sr-only">작업 분야</h2>
      <div className="wrap relative grid h-full grid-cols-1 content-center gap-6 py-[clamp(96px,12vw,160px)] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[clamp(16px,1.8vw,32px)] lg:py-0" style={{ perspective: '1400px' }}>
        {disciplines.map((d, i) => (
          <article
            key={d.title}
            className={`tk-card relative mx-auto aspect-[3/4.4] w-full max-w-[340px] overflow-hidden rounded-[18px] will-change-transform ${d.tone === 'light' ? 'bg-paper text-ink' : 'bg-ink text-white'}`}
            style={{ ...notchMask, transformStyle: 'preserve-3d' }}
          >
            {/* 상단 빛 번짐 */}
            <div
              className="absolute inset-x-0 top-0 h-[72%]"
              style={{
                background:
                  d.tone === 'light'
                    ? `radial-gradient(90% 70% at 70% 10%, ${d.glow}55, transparent 70%), radial-gradient(70% 50% at 20% 80%, #ede8f5, transparent 70%)`
                    : `radial-gradient(90% 70% at 75% 5%, ${d.glow}, transparent 65%), radial-gradient(60% 40% at 15% 70%, ${d.glow}40, transparent 70%)`,
              }}
            />
            <div className="relative flex h-[72%] flex-col p-[clamp(20px,1.8vw,28px)]">
              <p className="mono text-[13px] opacity-75">{String(i + 1).padStart(2, '0')} / {total}</p>
              <h3 className="mt-3 fs-sub font-extrabold tracking-[-0.03em]">{d.title}</h3>
              <span
                className={`display absolute right-[clamp(16px,1.6vw,24px)] top-[34%] fs-sub [writing-mode:vertical-rl] ${d.tone === 'light' ? 'text-ink/10' : 'text-white/15'}`}
                aria-hidden
              >
                {d.word}
              </span>
            </div>
            {/* 절취선 */}
            <div className={`absolute inset-x-[20px] top-[72%] border-t-2 border-dashed ${d.tone === 'light' ? 'border-ink/20' : 'border-white/30'}`} />
            <p className={`absolute inset-x-0 bottom-0 flex h-[28%] items-center justify-end px-[clamp(20px,1.8vw,28px)] text-right text-[16px] font-semibold leading-[1.6] ${d.tone === 'light' ? 'text-ink' : 'text-white'}`}>
              {d.desc[0]}
              <br />
              {d.desc[1]}
            </p>
          </article>
        ))}
      </div>

      <p className="tk-note mono wrap pb-12 text-center text-[15px] text-ink/60 lg:absolute lg:inset-x-0 lg:bottom-[6vh] lg:pb-0">
        · 각 분야의 작업은 아래 Selected Works 에서 볼 수 있습니다.
      </p>
    </section>
  )
}
