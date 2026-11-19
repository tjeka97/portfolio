import { useEffect, useRef, useState } from 'react'
import { canAutoplayVideo } from '../lib/motion'
import ArtPlaceholder from './ArtPlaceholder'
import { asset } from '../lib/asset'

interface Props {
  src?: string
  poster?: string
  seed: string
  title: string
}

/**
 * 화면에 들어왔을 때만 음소거 미리보기 재생.
 * 모바일·데이터 절약 모드·모션 줄이기 설정에서는 재생하지 않고 포스터만 보여줍니다.
 * src 가 없으면 추상 그래픽 자리표시.
 */
export default function VideoPreview({ src, poster, seed, title }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [allowed] = useState(canAutoplayVideo)

  useEffect(() => {
    const v = ref.current
    if (!v || !allowed) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 })
    io.observe(v)
    return () => io.disconnect()
  }, [allowed])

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
      src={allowed ? asset(src) : undefined}
      poster={asset(poster)}
      muted
      loop
      playsInline
      preload={allowed ? 'metadata' : 'none'}
      aria-label={`${title} 미리보기`}
      className="h-full w-full object-cover"
    />
  )
}
