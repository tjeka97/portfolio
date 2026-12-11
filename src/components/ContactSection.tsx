import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { site, type ContactKey } from '../config/site'
import SplitLines from './SplitLines'
import Footer from './Footer'

const LABELS: Record<ContactKey, string> = { email: 'Email', phone: 'Phone', instagram: 'Instagram', behance: 'Behance', linkedin: 'LinkedIn' }

const toHref = (k: ContactKey, v: string) => (k === 'email' ? `mailto:${v}` : k === 'phone' ? `tel:${v.replace(/[^0-9+]/g, '')}` : v.startsWith('http') ? v : `https://${v}`)

export default function ContactSection() {
  const root = useRef<HTMLElement>(null)
  // 값이 입력된 연락처만 표시
  const links = (Object.keys(site.contact) as ContactKey[]).filter((k) => site.contact[k].trim() !== '')

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      gsap.from(q('.contact-title .line-mask > span'), { yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: q('.contact-title')[0], start: 'top 80%' } })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="contact" data-theme="light" className="relative overflow-hidden bg-paper text-ink">
      <div className="wrap relative pb-[clamp(64px,8vw,120px)] pt-[clamp(120px,14vw,220px)]">
        <p className="label text-purple">( 05 ) Contact</p>
        <h2 className="contact-title display mt-6 fs-title">
          <SplitLines lines={["LET'S MAKE", 'SOMETHING', <span className="text-purple">SPECIAL.</span>]} />
        </h2>

        {links.length > 0 ? (
          <ul className={`mt-[clamp(48px,6vw,96px)] grid grid-cols-1 border-t border-ink/15 sm:grid-cols-2 ${links.length > 2 ? 'lg:grid-cols-4' : ''}`}>
            {links.map((k) => (
              <li key={k} className="border-b border-ink/15 sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0">
                <a href={toHref(k, site.contact[k])} target={k === 'email' || k === 'phone' ? undefined : '_blank'} rel="noreferrer" className="group flex items-center justify-between gap-4 px-1 py-6 sm:px-5">
                  <span>
                    <span className="label block text-gray">{LABELS[k]}</span>
                    <span className="mono mt-1 block break-all fs-body font-medium">{site.contact[k].replace(/^https?:\/\//, '')}</span>
                  </span>
                  <ArrowUpRight className="h-7 w-7 shrink-0 transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          import.meta.env.DEV && (
            <p className="mono mt-12 max-w-[520px] border border-dashed border-ink/30 p-5 text-[15px] leading-relaxed text-ink/80">
              연락처가 아직 입력되지 않았습니다. <b>src/config/site.ts</b>의 contact 항목에 이메일·SNS 주소를 넣으면 이 자리에 표시됩니다.
              <span className="block text-gray">(이 안내는 개발 화면에서만 보입니다)</span>
            </p>
          )
        )}
      </div>
      <Footer tone="light" />
    </section>
  )
}
