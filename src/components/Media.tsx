import ArtPlaceholder from './ArtPlaceholder'
import { asset } from '../lib/asset'

interface Props {
  src?: string
  alt: string
  seed: string
  tone?: 'dark' | 'light'
  caption?: string
  className?: string
  /** true 면 화면에 가까워지기를 기다리지 않고 바로 불러옴 (3D·고정 스크롤 구간용) */
  eager?: boolean
}

/** 이미지가 있으면 이미지, 없으면 추상 자리표시 그래픽. 비율은 부모가 결정(object-cover). */
export default function Media({ src, alt, seed, tone, caption, className = '', eager = false }: Props) {
  if (src)
    return (
      <img
        src={asset(src)}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        className={`h-full w-full object-cover ${className}`}
      />
    )
  return <ArtPlaceholder seed={seed} tone={tone} caption={caption} className={className} />
}
