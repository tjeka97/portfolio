import type { ReactNode } from 'react'

/** 줄 단위 텍스트 리빌용 마크업. 애니메이션은 부모에서 `.line-mask > span` 을 대상으로 실행. */
export default function SplitLines({ lines, className = '' }: { lines: ReactNode[]; className?: string }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className={`line-mask ${className}`}>
          <span>{l}</span>
        </span>
      ))}
    </>
  )
}
