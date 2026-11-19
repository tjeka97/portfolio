import ArtPlaceholder from './ArtPlaceholder'
import { asset } from '../lib/asset'

interface Props {
  src?: string
  alt: string
  seed: string
  tone?: 'dark' | 'light'
  caption?: string
  className?: string
}

/** 이미지가 있으면 이미지, 없으면 추상 자리표시 그래픽. 비율은 부모가 결정(object-cover). */
export default function Media({ src, alt, seed, tone, caption, className = '' }: Props) {
  if (src) return <img src={asset(src)}alt={alt} loading="lazy" decoding="async" className={`h-full w-full object-cover ${className}`} />
  return <ArtPlaceholder seed={seed} tone={tone} caption={caption} className={className} />
}
