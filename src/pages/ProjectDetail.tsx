import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { categoryLabel, getProject, projects } from '../data/projects'
import Media from '../components/Media'
import SplitLines from '../components/SplitLines'
import Footer from '../components/Footer'
import NotFound from './NotFound'
import { asset } from '../lib/asset'
import { site } from '../config/site'

export default function ProjectDetail() {
  const { id = '' } = useParams()
  const project = getProject(id)
  const root = useRef<HTMLElement>(null)
  // 여러 편짜리 영상: 재생 중인 편 + 목록에서 고른 뒤엔 바로 재생
  const [active, setActive] = useState(0)
  const [autoplay, setAutoplay] = useState(false)
  useEffect(() => { setActive(0); setAutoplay(false) }, [id])

  useGSAP(
    () => {
      if (!project) return
      document.title = `${project.title} — ${site.title}`
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      gsap.from(q('.pd-title .line-mask > span'), { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.08, delay: 0.1 })
      gsap.from(q('.pd-hero-media'), { clipPath: 'inset(30% 10% 0 10%)', duration: 1.6, ease: 'expo.out', delay: 0.2 })
      q('.pd-reveal').forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
    },
    { scope: root, dependencies: [id], revertOnUpdate: true },
  )

  if (!project) return <NotFound />

  const idx = projects.indexOf(project)
  const next = projects[(idx + 1) % projects.length]
  const d = project.detailContent
  const isMotion = project.category === 'motion'
  const vids = project.videos ?? []
  const hero = vids.length ? vids[Math.min(active, vids.length - 1)] : project.video ? { src: project.video, poster: project.thumbnail } : null

  return (
    <main ref={root}>
      {/* 1. PROJECT HERO */}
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
            {isMotion && hero ? (
              <video key={hero.src} src={asset(hero.src)} poster={asset(hero.poster || project.thumbnail) || undefined} controls playsInline autoPlay={autoplay} preload="metadata" className="h-full w-full bg-black object-contain" />
            ) : (
              <Media src={project.thumbnail} alt={project.title} seed={project.id} tone="dark" caption={isMotion ? 'Main video slot — add video' : 'Hero image — replace'} />
            )}
          </div>
          {vids.length > 1 && (
            <ol className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4" aria-label="영상 목록">
              {vids.map((v, i) => {
                const on = i === active
                return (
                  <li key={v.src}>
                    <button type="button" aria-pressed={on} onClick={() => { setActive(i); setAutoplay(true) }} className="group block w-full text-left">
                      <span className={`relative block aspect-video overflow-hidden bg-graphite outline outline-2 -outline-offset-2 transition-[outline-color] duration-300 ${on ? 'outline-purple' : 'outline-transparent'}`}>
                        {v.poster && <img src={asset(v.poster)} alt="" loading="lazy" className={`h-full w-full object-cover transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-45 group-hover:opacity-90'}`} />}
                        {on && <span className="mono absolute left-2 top-2 bg-purple px-1.5 py-0.5 text-[12px] text-white">Now playing</span>}
                      </span>
                      <span className="mt-3 flex items-baseline gap-3">
                        <span className="mono text-[14px] text-purple">{String(i + 1).padStart(2, '0')}</span>
                        <span className={`text-[15px] font-medium leading-snug transition-colors ${on ? 'text-white' : 'text-white/60 group-hover:text-white'}`}>{v.title}</span>
                      </span>
                      {v.meta && <span className="mono mt-1 block pl-8 text-[13px] text-white/40">{v.meta}</span>}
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
            {[
              ['Category', categoryLabel(project.category)],
              ['Year', project.year],
              ['Role', project.role],
              ['Tools', project.tools.join(', ')],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label text-gray">{k}</dt>
                <dd className="mono mt-1 text-[18px] font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. DESIGN PROCESS — process 가 비어 있으면 섹션 숨김 */}
      {d.process.length > 0 && (
      <section data-theme="dark" className="bg-ink py-[clamp(80px,10vw,160px)] text-white">
        <div className="wrap">
          <h2 className="pd-reveal display fs-title">PROCESS<span className="text-purple">.</span></h2>
          <ol className="mt-12 grid grid-cols-1 border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {d.process.map((s, i) => (
              <li key={s.step} className="pd-reveal border-b border-white/15 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0">
                <span className="mono text-[15px] text-purple">0{i + 1}</span>
                <p className="display mt-6 fs-sub">{s.step}</p>
                <p className="mt-3 text-[16px] leading-relaxed text-white/60">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      )}

      {/* 카테고리별 전용 구성 (UI Screens / Storyboard / Identity System / Variations …) — blocks 가 비어 있으면 숨김 */}
      {d.blocks.length > 0 && (
      <section data-theme="light" className="bg-paper py-[clamp(80px,10vw,160px)] text-ink">
        <div className="wrap flex flex-col gap-[clamp(72px,9vw,140px)]">
          {d.blocks.map((b, i) => (
            <article key={b.title} className="pd-reveal grid grid-cols-12 gap-y-6 md:gap-x-8">
              <header className={`col-span-12 md:col-span-4 ${i % 2 ? 'md:order-2 md:col-start-9' : ''}`}>
                <p className="mono text-[15px] text-purple">{String(i + 1).padStart(2, '0')} / {String(d.blocks.length).padStart(2, '0')}</p>
                <h3 className="display mt-3 fs-sub">{b.title}</h3>
                <p className="mt-4 text-[16px] leading-relaxed text-gray">{b.body}</p>
              </header>
              <div className={`col-span-12 grid gap-4 md:col-span-8 ${i % 2 ? 'md:order-1' : ''} ${i === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {(b.images?.length ? b.images : i === 2 ? ['', ''] : ['']).map((src, j) => (
                  <div key={j} className={`overflow-hidden bg-lilac ${i === 2 ? 'aspect-[4/5]' : 'aspect-[16/10]'}`}>
                    <Media src={src} alt={`${b.title} ${j + 1}`} seed={`${project.id}-${i}-${j}`} tone={j % 2 ? 'dark' : 'light'} caption="Image slot" />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      )}

      {/* 5. FINAL OUTPUT + 6. GALLERY */}
      <section data-theme="dark" className="bg-ink py-[clamp(80px,10vw,160px)] text-white">
        <div className="wrap">
          <div className="pd-reveal flex flex-wrap items-end justify-between gap-6">
            <h2 className="display fs-title">FINAL<br />OUTPUT<span className="text-purple">.</span></h2>
            <div className="max-w-[420px]">
              <p className="text-[17px] leading-relaxed text-white/70">{d.output}</p>
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="mono mt-5 inline-flex items-center gap-2 border-b border-purple pb-1 text-[15px] text-white transition-colors hover:text-purple">
                  {project.link.replace(/^https?:\/\//, '')}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              )}
            </div>
          </div>
          {/* 영상 프로젝트는 이미지가 들어오기 전까지 갤러리 자리표시를 숨김 */}
          {(project.images.length > 0 || (vids.length === 0 && !project.video)) && (
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
            {(project.images.length ? project.images : ['', '', '']).map((src, i) => (
              /* 영상 캡처 등 16:9 소스가 잘리지 않도록 모두 16:9 — 3장 단위로 [크게 1 + 나란히 2] */
              <div key={i} className={`pd-reveal aspect-video overflow-hidden bg-graphite ${i % 3 === 0 ? 'md:col-span-6' : 'md:col-span-3'}`}>
                <Media src={src} alt={`${project.title} gallery ${i + 1}`} seed={`${project.id}-g${i}`} tone="dark" caption="Gallery slot" />
              </div>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* 7. NEXT PROJECT */}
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
