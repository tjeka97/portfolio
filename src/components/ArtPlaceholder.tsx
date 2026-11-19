interface Props {
  /** 이전 그래픽 버전과의 호환용 (현재 사용 안 함) */
  seed?: string
  tone?: 'dark' | 'light'
  /** 좌측 하단 작은 표기 */
  caption?: string
  className?: string
}

/** 이미지 자리표시 색 — 여기 한 곳만 바꾸면 사이트 전체 썸네일 자리 색이 바뀝니다. */
export const PLACEHOLDER_COLOR = '#E6E6E6'

/**
 * 실제 이미지가 없을 때 보여주는 연회색 단색 자리표시.
 * 데이터에 이미지 경로를 넣으면 자동으로 실제 이미지로 대체됩니다.
 */
export default function ArtPlaceholder({ caption, className = '' }: Props) {
  return (
    <div className={`relative h-full w-full ${className}`} style={{ background: PLACEHOLDER_COLOR }} aria-hidden>
      {caption && <span className="label absolute bottom-3 left-3 text-[11px] text-ink/40">{caption}</span>}
    </div>
  )
}
