import { site } from '../config/site'

const TONES = {
  purple: 'border-white/25 text-white/80 [&_a:hover]:text-white',
  dark: 'border-white/10 text-white/50 [&_a:hover]:text-white',
  light: 'border-ink/15 text-gray [&_a:hover]:text-ink',
} as const

export default function Footer({ tone = 'purple' }: { tone?: keyof typeof TONES }) {
  return (
    <footer className={`wrap flex flex-wrap items-center justify-between gap-4 border-t py-6 ${TONES[tone]}`}>
      <p className="mono text-[13px]">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      <a href="#top" className="mono text-[13px]" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
        Back to top ↑
      </a>
    </footer>
  )
}
