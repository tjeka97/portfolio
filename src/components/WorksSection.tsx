import { useMemo, useRef, useState } from 'react'
import { gsap, useGSAP, prefersReducedMotion, ScrollTrigger } from '../lib/motion'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectFilter, { type Filter } from './ProjectFilter'
import SplitLines from './SplitLines'

export default function WorksSection() {
  const root = useRef<HTMLElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)), [filter])

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      gsap.from(q('.works-title .line-mask > span'), { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: q('.works-title')[0], start: 'top 82%' } })
    },
    { scope: root },
  )

  // 필터가 바뀔 때마다 카드 등장
  useGSAP(
    () => {
      if (prefersReducedMotion() || !grid.current) return
      const cards = grid.current.querySelectorAll('.work-card')
      cards.forEach((c, i) =>
        gsap.fromTo(c, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', delay: (i % 2) * 0.1, scrollTrigger: { trigger: c, start: 'top 92%', once: true } }),
      )
      ScrollTrigger.refresh()
    },
    { scope: grid, dependencies: [filter], revertOnUpdate: true },
  )

  return (
    <section ref={root} id="works" data-theme="light" className="bg-paper pb-[clamp(96px,12vw,180px)] text-ink">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-ink pt-8">
          <div>
            <p className="label text-purple">( 01 ) Selected Works</p>
            <h2 className="works-title display mt-4 fs-title">
              <SplitLines lines={['SELECTED', <>WORKS<sup className="mono ml-2 align-top text-[0.18em] font-medium tracking-normal text-purple">({String(projects.length).padStart(2, '0')})</sup></>]} />
            </h2>
          </div>
          <p className="max-w-[340px] pb-3 text-[16px] leading-relaxed text-gray">카테고리를 골라 작업을 살펴보세요. 각 프로젝트를 누르면 상세 과정을 볼 수 있습니다.</p>
        </div>

        <div className="mt-10 py-4">
          <ProjectFilter value={filter} onChange={setFilter} />
        </div>

        <div ref={grid} className="mt-10 grid grid-cols-1 gap-x-[clamp(16px,2.6vw,40px)] gap-y-[clamp(56px,6vw,96px)] md:grid-cols-2">
          {list.map((p, i) => (
            <div key={p.id} className={i % 2 === 1 ? 'md:mt-[clamp(0px,8vw,140px)]' : ''}>
              <ProjectCard project={p} index={projects.indexOf(p)} />
            </div>
          ))}
        </div>
        {list.length === 0 && <p className="py-20 text-center text-gray">이 카테고리에는 아직 공개한 프로젝트가 없습니다.</p>}
      </div>
    </section>
  )
}
