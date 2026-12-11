/**
 * 실험 작업 갤러리 데이터.
 * 아직 공개할 작업이 없으면 배열을 비우세요 → 섹션이 "준비 중" 상태로 바뀝니다.
 * 또는 src/config/site.ts 의 showExperiments 를 false 로 두면 섹션이 숨겨집니다.
 */
export interface Experiment {
  id: string
  title: string
  type?: 'AI Visual' | '3D Artwork' | 'Character Design' | 'Experimental Graphics'
  image: string
  sample?: boolean
}

export const experiments: Experiment[] = [
  // MOGU 표정 컷 — 카드 비율 4:5 에 맞춰 크롭
  { id: 'mogu', title: 'MOGU', type: 'Character Design', image: '/lab/mogu/expression.webp' },
  // 빈칸 — 작업이 생기면 title·type·image 를 채우세요
  { id: 'lab-02', title: 'Coming soon', image: '', sample: true },
  { id: 'lab-03', title: 'Coming soon', image: '', sample: true },
]
