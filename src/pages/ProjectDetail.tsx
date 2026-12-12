import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { categoryLabel, getProject, projects, type Project } from '../data/projects'
import Media from '../components/Media'
import SplitLines from '../components/SplitLines'
import Footer from '../components/Footer'
import NotFound from './NotFound'
import { asset } from '../lib/asset'
import { site } from '../config/site'

type HeroItem = { kind: 'image'; src: string } | { kind: 'video'; src: string; poster?: string }

const SLOTS = 4

/**
 * 대표 영역 미디어
 * · main: 처음 보이는 것 — 대표 영상이 있으면 영상, 없으면 썸네일
 * · slots: 미리보기 4칸 — 대표 영상(있을 때) → 상세 이미지 → 상세 영상 순, 최대 4개
 */
function heroMedia(p: Project): { main?: HeroItem; slots: HeroItem[] } {
  const main: HeroItem | undefined = p.video ? { kind: 'video', src: p.video, poster: p.thumbnail } : p.thumbnail ? { kind: 'image', src: p.thumbnail } : undefined
  const slots: HeroItem[] = []
  if (p.video && main) slots.push(main)
  for (const src of p.images) if (src) slots.push({ kind: 'image', src })
  for (const v of p.videos ?? []) slots.push({ kind: 'video', src: v.src, poster: v.poster })
  return { main, slots: slots.slice(0, SLOTS) }
}

export default function ProjectDetail() {
  const { id = '' } = useParams()
  const project = getProject(id)
  const root = useRef<HTMLElement>(null)
  // 대표 영역에 띄운 미디어 + 미리보기를 눌러 영상으로 바꿨을 땐 바로 재생
  // active: 고른 미리보기 칸 번호, null 이면 처음 상태(대표 영상 또는 썸네일)
  const [active, setActive] = useState<number | null>(null)
  const [autoplay, setAutoplay] = useState(false)
  useEffect(() => { setActive(null); setAutoplay(false) }, [id])

  useGSAP(
    () => {
      if (!project) return
      document.title = `${project.title} — ${site.title}`
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      gsap.from(q('.pd-title .line-mask > span'), { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.08, delay: 0.1 })
      gsap.from(q('.pd-hero-media'), { clipPath: 'inset(30% 10% 0 10%)', duration: 1.6, ease: 'expo.out', delay: 0.2 })
      gsap.from(q('.pd-thumb'), { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.06, delay: 0.6 })
      q('.pd-reveal').forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
    },
    { scope: root, dependencies: [id], revertOnUpdate: true },
  )

  if (!project) return <NotFound />

  const idx = projects.indexOf(project)
  const next = projects[(idx + 1) % projects.length]
  const d = project.detailContent
  // 미리보기는 4칸 고정 — 5번째 이후 항목은 표시하지 않음
  const { main, slots: items } = heroMedia(project)
  const sel = active ?? (project.video ? 0 : -1) // 테두리 표시할 칸 (-1: 썸네일 상태라 없음)
  const cur = sel >= 0 ? items[sel] : main
  // 대표 영상만 있는 경우(칸 1개 = 대표 자신)는 숨김. 비는 칸은 개발 화면에서만 빈칸 표시
  const showThumbs = items.length > (project.video ? 1 : 0) || import.meta.env.DEV
  const slotCount = SLOTS

  const info: [string, string][] = [
    ['Category', categoryLabel(project.category)],
    ['Year', project.year],
    ['Role', project.role],
    ['Tools', project.tools.join(', ')],
  ]

  return (
    <main ref={root}>
      {/* 1. PROJECT HERO — 대표 이미지/영상 + 미리보기 칸 */}
      <section data-theme="dark" className="bg-ink pb-[clamp(48px,6vw,96px)] pt-[clamp(120px,14vw,200px)] text-white">
        <div className="wrap">
          <Link to="/" state={{ section: 'works' }} className="mono inline-flex items-center gap-2 text-[15px] text-white/60 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All works
          </Link>
          <p className="label mt-10 text-lavender">
            {categoryLabel(project.category)} — {project.year}
            {project.sample && <span className="ml-3 bg-purple px-2 py-0.5 text-white">Sample</span>}
          </p>
          <h1 className="pd-title display mt-4 fs-display">
            <SplitLines lines={project.title.split(' ').reduce<string[]>((acc, w, i) => (i % 2 ? (acc[acc.length - 1] += ' ' + w, acc) : [...acc, w]), [])} />
          </h1>
        </div>
        <div className="wrap mt-[clamp(40px,5vw,80px)]">
          <div className="pd-hero-media aspect-[16/9] overflow-hidden bg-graphite">
            {cur?.kind === 'video' ? (
              <video key={cur.src} src={asset(cur.src)} poster={asset(cur.poster) || undefined} controls playsInline autoPlay={autoplay} preload="metadata" className="h-full w-full bg-black object-contain" />
            ) : (
              <Media key={cur?.src ?? 'empty'} src={cur?.src ?? ''} alt={project.title} seed={project.id} tone="dark" caption="Hero image — replace" />
            )}
          </div>

          {showThumbs && (
            <ol className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="미리보기">
              {Array.from({ length: slotCount }, (_, i) => {
                const it = items[i]
                if (!it) {
                  return import.meta.env.DEV ? (
                    <li key={`empty-${i}`} className="pd-thumb mono flex aspect-video items-center justify-center border border-dashed border-white/15 text-[12px] text-white/30">
                      Preview slot
                    </li>
                  ) : null
                }
                const on = i === sel
                const thumb = it.kind === 'video' ? it.poster : it.src
                return (
                  <li key={`${it.src}-${i}`} className="pd-thumb">
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-label={`${it.kind === 'video' ? '영상' : '이미지'} ${i + 1} 보기`}
                      // 썸네일이 대표인 프로젝트는 선택된 칸을 다시 누르면 썸네일로 돌아감
                      onClick={() => { if (on && !project.video) { setActive(null); setAutoplay(false) } else { setActive(i); setAutoplay(it.kind === 'video') } }}
                      className="group relative block aspect-video w-full overflow-hidden bg-graphite"
                    >
                      {thumb && <img src={asset(thumb)} alt="" loading="lazy" className={`h-full w-full object-cover transition-[opacity,transform] duration-500 ease-expo group-hover:scale-[1.04] ${on ? 'opacity-100' : 'opacity-50 group-hover:opacity-90'}`} />}
                      {it.kind === 'video' && (
                        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-purple/90 text-white">
                          <Play className="h-4 w-4 translate-x-[1px]" fill="currentColor" strokeWidth={0} aria-hidden />
                        </span>
                      )}
                      <span className={`pointer-events-none absolute inset-0 border-2 transition-colors duration-300 ${on ? 'border-purple' : 'border-transparent'}`} />
                    </button>
                  </li>
                )
              })}
            </ol>
          )}
        </div>
      </section>

      {/* 2. OVERVIEW + 3. INFORMATION */}
      <section data-theme="light" className="bg-paper py-[clamp(80px,10vw,160px)] text-ink">
        <div className="wrap grid grid-cols-12 gap-y-12 md:gap-x-8">
          <div className="pd-reveal col-span-12 md:col-span-7">
            <p className="label text-purple">Overview</p>
            <p className="mt-5 fs-sub font-semibold leading-[1.45] tracking-[-0.02em]">{project.description}</p>
            <p className="mt-6 text-[17px] leading-[1.8] text-graphite">{d.overview}</p>
          </div>
          <dl className="pd-reveal col-span-12 grid grid-cols-2 gap-y-8 border-t border-ink pt-6 md:col-span-4 md:col-start-9 md:grid-cols-1">
            {info.map(([k, v]) => (
              <div key={k}>
                <dt className="label text-gray">{k}</dt>
                <dd className="mono mt-1 text-[18px] font-medium">{v}</dd>
              </div>
            ))}
            {project.link && (
              <div>
                <dt className="label text-gray">Link</dt>
                <dd className="mt-1">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="mono inline-flex items-center gap-1.5 break-all border-b border-purple pb-0.5 text-[16px] font-medium transition-colors hover:text-purple">
                    {project.link.replace(/^https?:\/\//, '')}
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      {/* 4. NEXT PROJECT */}
      <section data-theme="purple" className="bg-purple text-white">
        <Link to={`/work/${next.id}`} data-cursor="NEXT" className="wrap group block py-[clamp(80px,10vw,160px)]">
          <p className="label text-white/80">Next project</p>
          <p className="display mt-4 flex items-center gap-[0.2em] fs-title">
            <span className="transition-transform duration-700 ease-expo group-hover:translate-x-[2vw]">{next.title}</span>
            <ArrowRight className="h-[0.6em] w-[0.6em] shrink-0 transition-transform duration-700 ease-expo group-hover:translate-x-[3vw]" strokeWidth={1.5} aria-hidden />
          </p>
          <p className="mono mt-4 text-[15px] text-white/80">{categoryLabel(next.category)} — {next.year}</p>
        </Link>
        <Footer tone="purple" />
      </section>
    </main>
  )
}
