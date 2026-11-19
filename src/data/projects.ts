/**
 * 프로젝트 데이터 — 이 파일만 수정하면 목록·필터·상세 페이지가 함께 바뀝니다.
 *
 * ⚠ 아래 항목은 모두 "교체용 샘플"입니다 (sample: true).
 *   실제 작업으로 바꿀 때 sample 값을 지우고, 이미지·영상 경로를 넣으세요.
 *   - thumbnail / images : public/projects/... 아래 파일 경로 (예: '/projects/p01/thumb.jpg')
 *   - video              : mp4 경로. 비워두면 그래픽 자리표시가 나옵니다.
 *   이미지가 비어 있으면 자동 생성 그래픽(ArtPlaceholder)이 대신 표시됩니다.
 */

export const CATEGORIES = [
  { id: 'motion', label: 'Motion Graphics & Video' },
  { id: 'uiux', label: 'UI / UX Design' },
  { id: 'web', label: 'Web Design' },
  { id: 'character', label: 'Character Design' },
  { id: 'branding', label: 'Branding & Advertising' },
] as const

export type CategoryId = (typeof CATEGORIES)[number]['id']

export interface DetailBlock {
  title: string
  body: string
  /** 이 블록에 보여줄 이미지 (비우면 자리표시 그래픽) */
  images?: string[]
}

export interface Project {
  id: string
  title: string
  category: CategoryId
  year: string
  thumbnail: string
  description: string
  role: string
  tools: string[]
  images: string[]
  video?: string
  /** 미리보기용 짧은 영상 (모션 섹션) */
  previewVideo?: string
  sample?: boolean
  detailContent: {
    overview: string
    process: { step: string; body: string }[]
    /** 카테고리별 전용 블록 — 블록 제목은 detailTemplates 기준으로 사용 */
    blocks: DetailBlock[]
    output: string
  }
}

/** 카테고리별 상세 페이지 구성 (블록 제목) */
export const detailTemplates: Record<CategoryId, string[]> = {
  uiux: ['UI Screens', 'Design System', 'User Flow', 'Key Features'],
  web: ['UI Screens', 'Design System', 'User Flow', 'Key Features'],
  motion: ['Main Video', 'Storyboard', 'Motion Process', 'Final Output'],
  branding: ['Brand Concept', 'Identity System', 'Graphic Assets', 'Applications'],
  character: ['Character Concept', 'Character Design', 'Variations', 'Animation'],
}

const placeholderText = '이 영역에 실제 프로젝트 설명을 입력하세요. 문제 정의, 접근 방식, 결과물을 2~3문장으로 정리하면 좋습니다.'

const makeDetail = (cat: CategoryId) => ({
  overview: placeholderText,
  process: [
    { step: 'Research', body: '자료 조사와 방향 설정 단계를 기록합니다.' },
    { step: 'Concept', body: '핵심 아이디어와 시각 언어를 정리합니다.' },
    { step: 'Design', body: '시안 제작과 반복 개선 과정을 담습니다.' },
    { step: 'Delivery', body: '최종 결과물과 적용 방식을 정리합니다.' },
  ],
  blocks: detailTemplates[cat].map((title) => ({ title, body: `${title} 관련 설명과 이미지를 넣는 영역입니다.` })),
  output: '최종 결과물 설명을 입력하세요.',
})

const sample = (p: Omit<Project, 'detailContent' | 'sample' | 'thumbnail' | 'images'> & Partial<Project>): Project => ({
  thumbnail: '',
  images: [],
  sample: true,
  detailContent: makeDetail(p.category),
  ...p,
})

export const projects: Project[] = [
  sample({ id: 'motion-01', title: 'Sample Motion Title', category: 'motion', year: '2026', description: '모션 그래픽 프로젝트 자리입니다. 실제 작업으로 교체하세요.', role: 'Motion Design', tools: ['After Effects', 'Cinema 4D'] }),
  sample({ id: 'uiux-01', title: 'Sample App Interface', category: 'uiux', year: '2026', description: 'UI/UX 프로젝트 자리입니다. 실제 작업으로 교체하세요.', role: 'UI / UX Design', tools: ['Figma', 'Protopie'] }),
  sample({ id: 'web-01', title: 'Sample Web Experience', category: 'web', year: '2025', description: '웹 디자인 프로젝트 자리입니다. 실제 작업으로 교체하세요.', role: 'Web Design', tools: ['Figma', 'Webflow'] }),
  sample({ id: 'character-01', title: 'Sample Character Series', category: 'character', year: '2025', description: '캐릭터 디자인 프로젝트 자리입니다. 실제 작업으로 교체하세요.', role: 'Character Design', tools: ['Illustrator', 'Blender'] }),
  sample({ id: 'branding-01', title: 'Sample Brand Identity', category: 'branding', year: '2025', description: '브랜딩 프로젝트 자리입니다. 실제 작업으로 교체하세요.', role: 'Branding', tools: ['Illustrator', 'Photoshop'] }),
  sample({ id: 'motion-02', title: 'Sample Title Sequence', category: 'motion', year: '2024', description: '모션 그래픽 프로젝트 자리입니다. 실제 작업으로 교체하세요.', role: 'Motion Design', tools: ['After Effects'] }),
  sample({ id: 'uiux-02', title: 'Sample Dashboard', category: 'uiux', year: '2024', description: 'UI/UX 프로젝트 자리입니다. 실제 작업으로 교체하세요.', role: 'UI / UX Design', tools: ['Figma'] }),
  sample({ id: 'branding-02', title: 'Sample Campaign', category: 'branding', year: '2024', description: '광고 캠페인 프로젝트 자리입니다. 실제 작업으로 교체하세요.', role: 'Art Direction', tools: ['Photoshop', 'Premiere Pro'] }),
]

export const getProject = (id: string) => projects.find((p) => p.id === id)
export const categoryLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? id
