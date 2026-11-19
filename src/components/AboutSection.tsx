import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion, isTouch } from '../lib/motion'
import SplitLines from './SplitLines'
import Media from './Media'

const PHILOSOPHY = [
  { k: 'Idea first', v: '보기 좋은 결과보다, 전달할 이야기를 먼저 정합니다.' },
  { k: 'Motion with purpose', v: '움직임은 시선을 이끌 때만 사용합니다.' },
  { k: 'Craft in detail', v: '작은 간격과 타이밍까지 완성도를 다듬습니다.' },
]

const FIELDS = ['Visual Design', 'Motion Graphics', 'UI / UX', 'Web Design', 'Character', 'Branding']

/** 프로필 이미지 경로 — public/profile.jpg 처럼 넣고 경로를 입력하세요. */
const PROFILE_IMAGE = ''

export default function AboutSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      gsap.from(q('.about-quote .line-mask > span'), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: q('.about-quote')[0], start: 'top 80%' } })
      q('.reveal').forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
      if (!isTouch()) gsap.fromTo(q('.about-visual-inner'), { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: q('.about-visual')[0], scrub: true } })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="about" data-theme="light" className="relative bg-paper py-[clamp(96px,14vw,200px)] text-ink">
      <div className="wrap grid grid-cols-12 gap-x-[clamp(16px,2vw,32px)] gap-y-14">
        {/* 세로 타이틀 */}
        <div className="col-span-12 md:col-span-2">
          <p className="label text-purple">( 01 )</p>
          <h2 className="display mt-3 text-[clamp(44px,6vw,96px)] md:[writing-mode:vertical-rl] md:rotate-180">ABOUT ME</h2>
        </div>

        {/* 인용문 */}
        <div className="col-span-12 md:col-span-10">
          <p className="about-quote display text-[clamp(36px,5.6vw,92px)] leading-[0.95]">
            <SplitLines lines={['Design is more than', 'making things', <>look <span className="text-purple">good.</span></>]} />
          </p>
          <p className="about-quote mono mt-8 text-[clamp(22px,2.4vw,36px)] font-medium leading-tight text-gray">
            <SplitLines lines={["It's about turning ideas", 'into experiences.']} />
          </p>
        </div>

        {/* 비주얼 (비대칭 배치) */}
        <div className="about-visual reveal col-span-12 aspect-[4/5] overflow-hidden md:col-span-5 md:col-start-2 md:mt-10">
          <div className="about-visual-inner h-[116%] -mt-[8%]">
            <Media src={PROFILE_IMAGE} alt="프로필" seed="profile-visual" tone="light" caption="Profile visual — replace" />
          </div>
        </div>

        {/* 소개 + 철학 + 분야 */}
        <div className="col-span-12 flex flex-col gap-14 md:col-span-5 md:col-start-8 md:mt-32">
          <p className="reveal text-[clamp(17px,1.35vw,20px)] leading-[1.8] text-graphite">
            아이디어를 눈에 보이는 경험으로 바꾸는 비주얼 디자이너입니다. 그래픽·모션·디지털 인터페이스를 넘나들며, 하나의 이야기가
            여러 매체에서 같은 인상으로 전달되도록 설계합니다.
            <span className="mt-3 block text-[15px] text-gray">※ 자기소개 문구는 src/components/AboutSection.tsx 에서 수정하세요.</span>
          </p>

          <ol className="reveal border-t border-ink">
            {PHILOSOPHY.map((p, i) => (
              <li key={p.k} className="grid grid-cols-[48px_1fr] gap-2 border-b border-ink/15 py-5">
                <span className="mono text-[15px] text-purple">0{i + 1}</span>
                <div>
                  <p className="display text-[clamp(22px,2vw,30px)] tracking-[-0.03em]">{p.k}</p>
                  <p className="mt-1 text-[16px] leading-relaxed text-gray">{p.v}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="reveal">
            <p className="label text-gray">Fields</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {FIELDS.map((f) => (
                <li key={f} className="mono rounded-full border border-ink/20 px-4 py-2 text-[15px] transition-colors hover:border-purple hover:text-purple">{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
