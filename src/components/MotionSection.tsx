import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { projects } from '../data/projects'
import VideoPreview from './VideoPreview'

export default function MotionSection() {
  const root = useRef<HTMLElement>(null)
  const motion = projects.filter((p) => p.category === 'motion')
  const [feature, ...rest] = motion

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      // 대형 썸네일: 스크롤에 따라 화면을 채우며 확장
      gsap.fromTo(q('.feature-frame'), { clipPath: 'inset(12% 14% 12% 14%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: q('.feature-frame')[0], start: 'top 85%', end: 'top 25%', scrub: true } })
      q('.m-reveal').forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
    },
    { scope: root },
  )

  if (!feature) return null

  return (
    <section ref={root} id="motion" data-theme="dark" className="relative overflow-hidden bg-ink py-[clamp(96px,12vw,180px)] text-white">
      {/* 정적 섹션 제목 — 이 섹션의 주인공은 아래 대표 영상 */}
      <div className="wrap">
        <p className="label text-purple">( 02 ) Motion</p>
        <h2 className="m-reveal display mt-4 fs-title">
          MOTION <span className="text-white/45">PLAYGROUND</span><span className="text-purple">.</span>
        </h2>
      </div>

      <div className="wrap mt-[clamp(40px,6vw,88px)]">
        <Link to={`/work/${feature.id}`} data-cursor="PLAY" className="group block">
          <div className="feature-frame relative aspect-[16/9] overflow-hidden bg-graphite">
            <div className="h-full w-full transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.04]">
              <VideoPreview src={feature.previewVideo} poster={feature.thumbnail || undefined} seed={feature.id + '-v'} title={feature.title} />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-[clamp(72px,8vw,120px)] w-[clamp(72px,8vw,120px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-purple text-white transition-transform duration-500 ease-expo group-hover:scale-110">
              <Play className="h-1/3 w-1/3 translate-x-[6%]" fill="currentColor" strokeWidth={0} aria-hidden />
            </span>
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-[clamp(16px,2.4vw,36px)]">
              <div>
                <p className="label text-lavender">Featured · {feature.year}{feature.sample ? ' · Sample' : ''}</p>
                <p className="display mt-2 fs-sub">{feature.title}</p>
              </div>
              <span className="mono text-[15px] text-white/80 underline-offset-4 group-hover:underline">영상 상세 보기 →</span>
            </div>
          </div>
        </Link>

        {rest.length > 0 && (
          <ul className="mt-[clamp(40px,5vw,72px)] border-t border-white/15">
            {rest.map((p, i) => (
              <li key={p.id} className="m-reveal">
                <Link to={`/work/${p.id}`} data-cursor="PLAY" className="group grid grid-cols-[48px_1fr_auto] items-center gap-4 border-b border-white/15 py-6 md:grid-cols-[80px_1fr_200px_auto]">
                  <span className="mono text-[15px] text-purple">{String(i + 2).padStart(2, '0')}</span>
                  <span className="display fs-sub transition-colors duration-300 group-hover:text-purple">{p.title}</span>
                  <span className="hidden aspect-video overflow-hidden md:block">
                    <span className="block h-full w-full scale-90 opacity-0 transition-all duration-500 ease-expo group-hover:scale-100 group-hover:opacity-100">
                      <VideoPreview src={p.previewVideo} poster={p.thumbnail || undefined} seed={p.id + '-v'} title={p.title} hoverOnly />
                    </span>
                  </span>
                  <span className="mono text-[15px] text-white/60">{p.year}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
