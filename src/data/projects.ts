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
  { id: 'motion', label: 'Motion Graphics' },
  { id: 'uiux', label: 'UI / UX · Web' },
  { id: 'print', label: 'Print · Sign' },
  { id: 'branding', label: 'Branding' },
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
  /** 여러 편짜리 영상 — 상세 페이지 상단 플레이어 아래에 목록으로 표시, 누르면 전환 */
  videos?: { title: string; src: string; poster?: string; meta?: string }[]
  /** 결과물 바로가기 링크 (상세 페이지 FINAL OUTPUT 에 버튼으로 표시) */
  link?: string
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
  motion: ['Main Video', 'Storyboard', 'Motion Process', 'Final Output'],
  print: ['Print Concept', 'Layout & Grid', 'Production Spec', 'Printed Output'],
  branding: ['Brand Concept', 'Identity System', 'Graphic Assets', 'Applications'],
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

/** 행사 오프닝 영상 — 개별 모션 프로젝트 (public/projects/<id>/main.mp4 · thumb.webp) */
const opening = (o: { id: string; title: string; date: string; description: string; overview: string }): Project => ({
  id: o.id,
  title: o.title,
  category: 'motion',
  year: '2024',
  thumbnail: `/projects/${o.id}/thumb.webp`,
  video: `/projects/${o.id}/main.mp4`,
  previewVideo: `/projects/${o.id}/preview.mp4`, // 홈 미리보기용 8초 클립
  images: [],
  description: o.description,
  role: '오프닝 영상 구성, 모션 그래픽, 편집',
  tools: ['After Effects', 'Premiere Pro', 'Illustrator'],
  detailContent: { overview: o.overview, process: [], blocks: [], output: `${o.date} 행사 현장의 메인 스크린에서 개막 영상으로 상영되었습니다.` },
})

export const projects: Project[] = [
  {
    id: 'gsitm-sap',
    title: 'GS ITM SAP 파트너 홍보영상',
    category: 'motion',
    year: '2024',
    thumbnail: '/projects/gsitm-sap/thumb.webp',
    video: '/projects/gsitm-sap/main.mp4',
    previewVideo: '/projects/gsitm-sap/preview.mp4', // 홈 미리보기용 8초 클립
    // 영상 핵심 장면 캡처: 00:26 핵심 모듈 / 00:14 패키지 소개 / 00:41 비용 절감
    images: ['/projects/gsitm-sap/scene-01.jpg', '/projects/gsitm-sap/scene-02.jpg', '/projects/gsitm-sap/scene-03.jpg'],
    // ⚠ description·overview·output 은 임시 문구입니다 — 확정 문구로 교체하세요.
    description: 'SAP S/4HANA Cloud 기반 ERP 패키지 ‘SmartFlow ERP’를 1분 안에 소개하는 GS ITM 홍보영상입니다.',
    role: '영상 구성, 모션 그래픽, 편집',
    tools: ['After Effects', 'Premiere Pro', 'Illustrator'],
    detailContent: {
      overview:
        '중견·강소 기업을 위한 SAP S/4HANA Cloud 패키지의 핵심 메시지를 짧고 명확하게 전달하는 것이 목표였습니다. 복잡한 ERP 기능을 아이콘과 인포그래픽 모션으로 풀어내고, 실사 소스와 그래픽을 교차 편집해 신뢰감 있는 기업 톤을 유지했습니다.',
      process: [],
      blocks: [],
      output:
        '1분 분량의 브랜드 홍보영상으로 완성해, SmartFlow ERP의 핵심 모듈과 도입 효과(구축형 대비 최대 85% 비용 절감)를 한 흐름으로 보여주었습니다.',
    },
  },
  {
    id: 'dabid-web',
    title: '다입찰 홈페이지',
    category: 'uiux',
    year: '2026',
    thumbnail: '/projects/dabid-web/thumb.webp',
    // 원본 화면을 16:9 로 크롭: 서비스 네 영역 / 서비스 소개 / 요금 안내
    images: ['/projects/dabid-web/scene-01.webp', '/projects/dabid-web/scene-02.webp', '/projects/dabid-web/scene-03.webp'],
    link: 'https://kpgroup-dabidai.vercel.app',
    // ⚠ description·overview 는 임시 문구입니다 — 확정 문구로 교체하세요.
    description: '사업자번호 하나로 맞춤 공공 입찰 알림을 받는 서비스 ‘다입찰’의 홈페이지를 디자인하고 퍼블리싱했습니다.',
    role: '웹사이트 UI 디자인, 퍼블리싱',
    tools: ['Claude', 'Figma', 'Illustrator'],
    detailContent: {
      overview:
        '복잡한 공공 입찰 정보를 누구나 쉽게 이해할 수 있도록, 서비스를 네 영역(시작하기·알림 받기·회사·PMS)으로 나눠 카드형 UI로 정리했습니다. 블루 계열의 신뢰감 있는 톤과 실제 알림톡 화면을 활용해 서비스 소개부터 요금 안내, 가입까지 자연스럽게 이어지도록 구성했습니다.',
      process: [],
      blocks: [],
      output: '실제 서비스 홈페이지로 오픈해 운영 중입니다.',
    },
  },
  {
    id: 'siemens-simcenter-2023',
    title: 'Siemens Simcenter Day 2023 행사 디자인',
    category: 'print',
    year: '2023',
    // 썸네일 = 키노트 세션 사진 (상세 페이지 맨 위 이미지로도 사용)
    thumbnail: '/projects/siemens-simcenter-2023/thumb.webp',
    // 갤러리: 체험존 전경(크게) / X배너 목업 / 파트너 부스 / 메인 무대(크게)
    images: [
      '/projects/siemens-simcenter-2023/experience-zone.webp',
      '/projects/siemens-simcenter-2023/banner.webp',
      '/projects/siemens-simcenter-2023/booth.webp',
      '/projects/siemens-simcenter-2023/stage.webp',
    ],
    // ⚠ description·overview·output 은 임시 문구입니다 — 확정 문구로 교체하세요.
    description: '지멘스 Simcenter Day 2023 컨퍼런스의 포스터·배너·현장 사인물을 하나의 비주얼 시스템으로 디자인했습니다.',
    role: '포스터·배너·현장 사인물 디자인',
    tools: ['Illustrator', 'Photoshop'],
    detailContent: {
      overview:
        '“Accelerate transformation. Transform the everyday.”라는 행사 메시지를 무한대(∞) 심볼과 딥 네이비·청록 컬러로 시각화했습니다. 메인 무대 스크린부터 X배너, 체험존 월그래픽, 세션 안내 사인까지 같은 그리드와 타이포 규칙을 적용해 행사장 전체가 하나의 브랜드 경험으로 읽히도록 구성했습니다.',
      process: [],
      blocks: [],
      output: '2023년 7월 6일 코엑스 인터컨티넨탈 하모니볼룸·다이아몬드홀에서 열린 행사 현장에 메인 무대, 체험존, 부스, 세션장 사인물로 적용되었습니다.',
    },
  },
  {
    id: 'dabid-bi',
    title: '다입찰 BI 로고 디자인',
    category: 'branding',
    year: '2026',
    // 썸네일 = 최종 로고 (상세 페이지 맨 위 이미지로도 사용)
    thumbnail: '/projects/dabid-bi/thumb.webp',
    // 갤러리: BI 가이드(크게) / 로고 시안 / 심볼 / 봉투 적용(크게) / 뉴스레터 적용
    images: [
      '/projects/dabid-bi/bi-overview.webp',
      '/projects/dabid-bi/logo-variations.webp',
      '/projects/dabid-bi/symbol.webp',
      '/projects/dabid-bi/envelope.webp',
      '/projects/dabid-bi/newsletter.webp',
    ],
    // ⚠ description·overview·output 은 임시 문구입니다 — 확정 문구로 교체하세요.
    description: '입찰 정보 서비스 다입찰의 로고와 심볼을 무드보드부터 최종 BI까지 설계했습니다.',
    role: '무드보드, 로고 시안, 최종 로고·심볼',
    tools: ['Illustrator'],
    detailContent: {
      overview:
        '돋보기와 도형을 조합해 “쉬운 서칭, 빠른 서칭”을 뜻하는 심볼을 만들고, 슬로건 “DeepResearch. Find more. Win more.”와 함께 쓰는 로고 시스템을 설계했습니다. 블루 계열의 포인트 컬러와 SB 어그로·G마켓산스·Pretendard 서체 조합으로 여러 시안을 비교한 뒤 최종 로고를 확정했습니다.',
      process: [],
      blocks: [],
      output: '확정된 로고와 심볼은 홈페이지, 우편 봉투, 뉴스레터 등 다입찰의 온·오프라인 접점에 적용되었습니다.',
    },
  },
  sample({ id: 'print-02', title: 'Sample Poster Series', category: 'print', year: '2025', description: '인쇄·사인물 프로젝트 자리입니다. 실제 작업으로 교체하세요.', role: 'Print Design', tools: ['Illustrator', 'Photoshop'] }),
  // ── 행사 오프닝 영상 4편 — 각각 개별 프로젝트 ──
  // ⚠ 제목·description·role·overview·output 은 임시 문구 — 확정 문구로 교체하세요. 상세 이미지는 추후 img/ 폴더로 받아 추가
  opening({ id: 'cid-busan-2024', title: 'Corporate Innovation Day 부산 오프닝', date: '04.22',
    description: 'SAP Corporate Innovation Day 부산 행사의 시작을 여는 오프닝 영상입니다.',
    overview: '행사 키워드 “Unleashed”를 중심으로 브랜드 블루와 기하학 패턴을 키네틱 타이포그래피로 풀어, 대형 스크린에서 첫 몇 초 안에 행사 메시지가 각인되도록 구성했습니다.' }),
  opening({ id: 'lotte-opening-2024', title: '롯데 행사 오프닝', date: '05.09',
    description: '롯데 기업 행사의 개막을 알리는 오프닝 영상입니다.',
    overview: '데이터센터 실사 소스에 라인 그래픽과 빛의 흐름을 더해, 디지털 전환과 기술 인프라를 상징하는 시네마틱한 오프닝으로 구성했습니다.' }),
  opening({ id: 'teamviewer-xday-2024', title: 'TeamViewer Experience Day 오프닝', date: '06.18',
    description: 'TeamViewer Experience Day의 슬로건 “Find Your Better”를 담은 오프닝 영상입니다.',
    overview: '네온 라인 화살표와 아웃라인·솔리드 타이포 대비로 “Find Your Better” 메시지에 리듬을 주고, 브랜드 네이비 배경 위에서 그래픽 중심의 키네틱 모션으로 완성했습니다.' }),
  opening({ id: 'loca-newday-2024', title: 'LOCA NEW DAY, EZL 오프닝', date: '10.31',
    description: 'LOCA 신규 서비스 EZL 발표 행사 “NEW DAY, EZL”의 오프닝 영상입니다.',
    overview: '시네마스코프 비율의 실사 영상에 “Easy Link, Easy Life” 카피와 EZL 로고를 얹어, 일상의 이동을 가볍게 만드는 서비스의 메시지를 감성적인 톤으로 전달했습니다.' }),
  sample({ id: 'uiux-02', title: 'Sample Dashboard', category: 'uiux', year: '2024', description: 'UI/UX 프로젝트 자리입니다. 실제 작업으로 교체하세요.', role: 'UI / UX Design', tools: ['Figma'] }),
  sample({ id: 'branding-02', title: 'Sample Campaign', category: 'branding', year: '2024', description: '브랜딩 프로젝트 자리입니다. 실제 작업으로 교체하세요.', role: 'Art Direction', tools: ['Photoshop', 'Premiere Pro'] }),
]

export const getProject = (id: string) => projects.find((p) => p.id === id)
export const categoryLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? id
