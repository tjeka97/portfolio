import { useId } from 'react'

type Kind = 'sphere' | 'torus' | 'capsule' | 'cone'

/** 가벼운 SVG 기반 퍼플 크롬 오브젝트 (WebGL 없이 3D 질감 표현) */
export default function ChromeShape({ kind, className = '' }: { kind: Kind; className?: string }) {
  const id = useId().replace(/:/g, '')
  const body = `b${id}`, rim = `r${id}`, spec = `s${id}`
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs>
        <radialGradient id={body} cx="34%" cy="28%" r="80%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".14" stopColor="#e6dbff" />
          <stop offset=".38" stopColor="#a777ff" />
          <stop offset=".6" stopColor="#853CFF" />
          <stop offset=".85" stopColor="#2e0f66" />
          <stop offset="1" stopColor="#0d0420" />
        </radialGradient>
        <linearGradient id={rim} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".25" stopColor="#c9b0ff" />
          <stop offset=".5" stopColor="#853CFF" />
          <stop offset=".75" stopColor="#1c0840" />
          <stop offset="1" stopColor="#B99AFF" />
        </linearGradient>
        <radialGradient id={spec}>
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {kind === 'sphere' && (
        <>
          <circle cx="100" cy="100" r="92" fill={`url(#${body})`} />
          <ellipse cx="72" cy="62" rx="26" ry="16" fill={`url(#${spec})`} transform="rotate(-30 72 62)" />
        </>
      )}
      {kind === 'torus' && (
        <>
          <ellipse cx="100" cy="100" rx="78" ry="78" fill="none" stroke={`url(#${rim})`} strokeWidth="34" />
          <ellipse cx="100" cy="100" rx="78" ry="78" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="3" strokeDasharray="60 430" transform="rotate(200 100 100)" />
        </>
      )}
      {kind === 'capsule' && (
        <>
          <rect x="62" y="8" width="76" height="184" rx="38" fill={`url(#${body})`} />
          <rect x="76" y="22" width="14" height="70" rx="7" fill="#fff" opacity=".55" />
        </>
      )}
      {kind === 'cone' && (
        <>
          <path d="M100 10 L176 170 Q100 200 24 170 Z" fill={`url(#${rim})`} />
          <ellipse cx="100" cy="170" rx="76" ry="18" fill={`url(#${body})`} />
        </>
      )}
    </svg>
  )
}
