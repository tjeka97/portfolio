import { useEffect, useRef, useState } from 'react'
import { canAutoplayVideo } from '../lib/motion'
import ArtPlaceholder from './ArtPlaceholder'
import { asset } from '../lib/asset'

interface Props {
  src?: string
  poster?: string
  seed: string
  title: string
  /** true 면 화면에 들어와도 받지 않고, 부모 .group 에 마우스를 올렸을 때만 영상을 불러와 재생 */
  hoverOnly?: boolean
}

/**
 * 화면에 들어왔을 때만 음소거 미리보기 재생.
 * 모바일·데이터 절약 모드·모션 줄이기 설정에서는 재생하지 않고 포스터만 보여줍니다.
 * src 가 없으면 추상 그래픽 자리표시.
 */
export default function VideoPreview({ src, poster, seed, title, hoverOnly = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [allowed] = useState(canAutoplayVideo)
  const [armed, setArmed] = useState(!hoverOnly)

  useEffect(() => {
    const v = ref.current
    if (!v || !allowed) return
    if (hoverOnly) {
      const host = v.closest('.group') ?? v
      const enter = () => { setArmed(true); v.play().catch(() => {}) }
      const leave = () => v.pause()
      host.addEventListener('mouseenter', enter)
      host.addEventListener('mouseleave', leave)
      return () => { host.removeEventListener('mouseenter', enter); host.removeEventListener('mouseleave', leave) }
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 })
    io.observe(v)
    return () => io.disconnect()
  }, [allowed, hoverOnly])

  // 처음 마우스를 올려 src 가 붙은 직후 재생
  useEffect(() => { if (armed && hoverOnly) ref.current?.play().catch(() => {}) }, [armed, hoverOnly])

  if (!src) {
    return (
      <div className="relative h-full w-full">
        <ArtPlaceholder seed={seed} tone="dark" />
        <span className="label absolute bottom-3 right-3 text-[11px] text-ink/40">Video slot — add mp4</span>
      </div>
    )
  }
  return (
    <video
      ref={ref}
      src={allowed && armed ? asset(src) : undefined}
      poster={asset(poster)}
      muted
      loop
      playsInline
      preload={allowed && armed ? 'metadata' : 'none'}
      aria-label={`${title} 미리보기`}
      className="h-full w-full object-cover"
    />
  )
}
