/**
 * 실험 작업 갤러리 데이터.
 * 아직 공개할 작업이 없으면 배열을 비우세요 → 섹션이 "준비 중" 상태로 바뀝니다.
 * 또는 src/config/site.ts 의 showExperiments 를 false 로 두면 섹션이 숨겨집니다.
 */
export interface Experiment {
  id: string
  title: string
  type: 'AI Visual' | '3D Artwork' | 'Character Design' | 'Experimental Graphics'
  image: string
  sample?: boolean
}

export const experiments: Experiment[] = [
  { id: 'exp-01', title: 'Sample — Chrome Study', type: '3D Artwork', image: '', sample: true },
  { id: 'exp-02', title: 'Sample — Generated Forms', type: 'AI Visual', image: '', sample: true },
  { id: 'exp-03', title: 'Sample — Type Distortion', type: 'Experimental Graphics', image: '', sample: true },
  { id: 'exp-04', title: 'Sample — Creature Sketch', type: 'Character Design', image: '', sample: true },
  { id: 'exp-05', title: 'Sample — Orbit Loop', type: '3D Artwork', image: '', sample: true },
]
