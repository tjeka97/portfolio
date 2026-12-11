import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'

/** 숙련도 막대 대신, 분야명 자체를 타이포 그래픽으로 사용 */
const CAPS = [
  { pre: 'VISUAL', key: 'DESIGN', note: 'Graphic · Editorial · Key Visual' },
  { pre: 'MOTION', key: 'DESIGN', note: 'Motion Graphics · Title · Video' },
  { pre: 'DIGITAL', key: 'EXPERIENCE', note: 'UI / UX · Interaction · Prototype' },
  { pre: 'PRINT', key: 'DESIGN', note: 'Editorial · Poster · Print Spec' },
  { pre: '', key: 'BRANDING', note: 'Identity · Graphic Assets · Application' },
]

export default function SkillsSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.utils.toArray<HTMLElement>('.cap-row').forEach((row, i) => {
        gsap.from(row.querySelector('.cap-text'), {
          xPercent: i % 2 ? 12 : -12,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: row, start: 'top 95%', end: 'top 55%', scrub: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="capabilities" data-theme="dark" className="bg-ink py-[clamp(96px,12vw,180px)] text-white">
      <div className="wrap">
        <div className="flex items-baseline justify-between border-b border-white/40 pb-5">
          <h2 className="label">( 04 ) Capabilities</h2>
          <span className="label text-gray">What I do</span>
        </div>
        <ul>
          {CAPS.map((c, i) => (
            <li key={c.key + i} className="cap-row group relative grid grid-cols-[40px_1fr] items-center gap-3 overflow-hidden border-b border-white/15 py-[clamp(14px,1.8vw,28px)] md:grid-cols-[80px_1fr]">
              <span className="mono text-[15px] text-gray transition-colors group-hover:text-purple">0{i + 1}</span>
              <p className="cap-text display fs-title leading-[0.9] transition-transform duration-700 ease-expo group-hover:translate-x-[1.5vw]">
                {c.pre && <span className="mr-[0.22em]">{c.pre}</span>}
                <span className="text-purple">{c.key}</span>
              </p>
              <span className="mono col-start-2 text-[15px] text-gray md:absolute md:bottom-4 md:right-0 md:text-right md:opacity-0 md:transition-opacity md:duration-500 md:group-hover:opacity-100">
                {c.note}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
