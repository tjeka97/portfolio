/**
 * 프로젝트 데이터 — 이 파일만 수정하면 목록·필터·상세 페이지가 함께 바뀝니다.
 *
 *   - thumbnail / images : public/projects/... 아래 파일 경로 (예: '/projects/p01/thumb.jpg')
 *   - video              : mp4 경로. 비워두면 그래픽 자리표시가 나옵니다.
 *   이미지가 비어 있으면 자동 생성 그래픽(ArtPlaceholder)이 대신 표시됩니다.
 *   sample() 로 만든 항목은 내용을 채울 빈 자리입니다 (카드에 Sample 표시).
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
  process: [], // 진행 과정은 항상 숨김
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
const opening = (o: { id: string; title: string; date?: string; year?: string; details?: number; description: string; overview: string; role?: string; output?: string }): Project => ({
  id: o.id,
  title: o.title,
  category: 'motion',
  year: o.year ?? '2024',
  thumbnail: `/projects/${o.id}/thumb.webp`,
  video: `/projects/${o.id}/main.mp4`,
  previewVideo: `/projects/${o.id}/preview.mp4`, // 홈 미리보기용 8초 클립
  images: Array.from({ length: o.details ?? 0 }, (_, i) => `/projects/${o.id}/detail-${i + 1}.webp`),
  description: o.description,
  role: o.role ?? '오프닝 영상 구성, 모션 그래픽, 편집',
  tools: ['After Effects', 'Premiere Pro', 'Illustrator'],
  detailContent: { overview: o.overview, process: [], blocks: [], output: o.output ?? `${o.date} 행사 현장의 메인 스크린에서 개막 영상으로 상영되었습니다.` },
})

/**
 * 행사 인쇄·사인물 — 개별 Print · Sign 프로젝트
 * 원본: img/<폴더>/썸네일 · 상세1~4 → public/projects/<id>/thumb.webp · detail-N.webp (16:9 크롭)
 * 상세4 가 영상이면 film/clip.mp4 (+ 포스터) 로 넣어 미리보기 4번째 칸에 표시
 */
const printProject = (o: { id: string; title: string; year: string; details: number; film?: string; description: string; overview: string; role?: string; category?: CategoryId; tools?: string[]; previewVideo?: string }): Project => ({
  id: o.id,
  title: o.title,
  category: o.category ?? 'print',
  year: o.year,
  previewVideo: o.previewVideo,
  thumbnail: `/projects/${o.id}/thumb.webp`,
  images: Array.from({ length: o.details }, (_, i) => `/projects/${o.id}/detail-${i + 1}.webp`),
  videos: o.film ? [{ title: '현장 영상', src: `/projects/${o.id}/${o.film}.mp4`, poster: `/projects/${o.id}/${o.film}-poster.webp` }] : undefined,
  description: o.description,
  role: o.role ?? '행사 사인물 디자인, 인쇄 감리, 현장 설치',
  tools: o.tools ?? ['Illustrator', 'Photoshop'],
  detailContent: { overview: o.overview, process: [], blocks: [], output: '' },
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
    // 원본: img/UIUX/다입찰 홈페이지 썸네일 · 상세1~4 (16:9 크롭)
    images: ['/projects/dabid-web/detail-1.webp', '/projects/dabid-web/detail-2.webp', '/projects/dabid-web/detail-3.webp', '/projects/dabid-web/detail-4.webp'],
    link: 'https://kpgroup-dabidai.vercel.app',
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
  // ── 행사 인쇄·사인물 6건 — 각각 개별 프로젝트 ──
  printProject({ id: 'aws-familyday-2024', title: '2024 AWS Family Day 사인물', year: '2024', details: 4,
    description: '정글 콘셉트로 꾸민 AWS 임직원 가족 행사의 안내·체험 부스 사인물을 디자인했습니다.',
    overview: '동물과 열대 식물 일러스트를 키 그래픽으로 삼아 웰컴 보드, 배너 스탠드, 프로그램별 안내물까지 하나의 정글 테마로 연결했습니다. 아이와 가족 단위 방문객이 많은 행사 특성에 맞춰 밝은 그린 톤과 큰 타이포로 동선과 프로그램 시간을 한눈에 읽히게 했습니다.' }),
  printProject({ id: 'ea-openhouse-2024', title: '2024 EA Open House 할로윈 사인물', year: '2024', details: 4,
    description: 'Electronic Arts 사옥에서 열린 할로윈 오픈하우스의 포스터와 배너 사인물을 디자인했습니다.',
    overview: '오렌지와 퍼플의 할로윈 팔레트에 달과 호박 모티프를 더해 리셉션 배너, 프로그램 안내, 이벤트 부스 배너, 복도 포스터까지 같은 톤으로 이어지게 구성했습니다. 사옥 곳곳에 흩어진 체험 공간을 사인물만으로 찾아갈 수 있도록 동선 안내를 정리했습니다.' }),
  printProject({ id: 'ezl-newday-2023', title: 'LOCA NEW DAY, EZL 행사 사인물', year: '2023', details: 3, film: 'film',
    description: 'LOCA 신규 서비스 EZL 런칭 행사 “NEW DAY, EZL”의 무대·연회장 사인물을 디자인했습니다.',
    overview: '포시즌스 호텔 서울 그랜드 볼룸의 대형 무대 백월과 포토월, 연회장 사인물에 “이동의 즐거움” 메시지와 EZL 브랜드 블루를 일관되게 적용했습니다. 오프닝 영상과 같은 그래픽 언어를 공유해 행사 전체가 하나의 캠페인처럼 보이도록 맞췄습니다.' }),
  printProject({ id: 'bottega-kickoff-2023', title: '2023 Bottega Veneta Kick Off Meeting', year: '2023', details: 3, film: 'film',
    description: '보테가 베네타 킥오프 미팅의 포토월과 무대 그래픽, 연회장 사인물을 디자인했습니다.',
    overview: '“Value over Volume, Craft & Creativity” 메시지를 담은 포토월을 중심으로, 브랜드 그린 조명이 깔린 연회장과 무대 스크린 그래픽까지 절제된 하이엔드 톤으로 정리했습니다.' }),
  printProject({ id: 'sap-online-seminar-2024', title: 'SAP Business AI 온라인 세미나', year: '2024', details: 3, film: 'clip',
    description: 'SAP Business AI 온라인 세미나의 LED 월 스튜디오 그래픽을 디자인했습니다.',
    overview: '곡면 LED 월 해상도에 맞춰 타이틀, 세션 전환, 발표 화면 그래픽을 제작했습니다. 촬영 카메라 앵글에서 연사와 그래픽이 함께 읽히도록 텍스트 위치와 컬러 대비를 조정했습니다.',
    role: 'LED 월 그래픽 디자인, 세션 화면 구성',
    // Motion Graphics 로 분류 — 홈 Motion 섹션 미리보기는 상세 클립(5초) 사용
    category: 'motion', tools: ['After Effects', 'Illustrator'], previewVideo: '/projects/sap-online-seminar-2024/clip.mp4' }),
  printProject({ id: 'toss-f5-day-2024', title: 'Jumping into F5 Day 사인물', year: '2024', details: 3, film: 'film',
    description: '토스 임직원 야외 행사 “Jumping into F5 Day”의 무대·부스·안내 사인물을 디자인했습니다.',
    overview: '리조트 야외 광장 전체를 행사장으로 쓰는 만큼, 멀리서도 보이는 무대 LED 그래픽과 게이트, 푸드 부스와 체험존 안내물을 블루 톤으로 통일해 넓은 공간을 하나의 행사장으로 묶었습니다.' }),
  // ── 행사 오프닝 영상 — 각각 개별 프로젝트 ──
  opening({ id: 'lotte-opening-2024', title: '롯데 행사 오프닝', date: '05.09', details: 3,
    description: '롯데 기업 행사의 개막을 알리는 오프닝 영상입니다.',
    overview: '데이터센터 실사 소스에 라인 그래픽과 빛의 흐름을 더해, 디지털 전환과 기술 인프라를 상징하는 시네마틱한 오프닝으로 구성했습니다.' }),
  opening({ id: 'teamviewer-xday-2024', title: 'TeamViewer Experience Day 오프닝', date: '06.18', details: 3,
    description: 'TeamViewer Experience Day의 슬로건 “Find Your Better”를 담은 오프닝 영상입니다.',
    overview: '네온 라인 화살표와 아웃라인·솔리드 타이포 대비로 “Find Your Better” 메시지에 리듬을 주고, 브랜드 네이비 배경 위에서 그래픽 중심의 키네틱 모션으로 완성했습니다.' }),
  opening({ id: 'loca-newday-2024', title: 'LOCA NEW DAY, EZL 오프닝', date: '10.31', details: 3,
    description: 'LOCA 신규 서비스 EZL 발표 행사 “NEW DAY, EZL”의 오프닝 영상입니다.',
    overview: '시네마스코프 비율의 실사 영상에 “Easy Link, Easy Life” 카피와 EZL 로고를 얹어, 일상의 이동을 가볍게 만드는 서비스의 메시지를 감성적인 톤으로 전달했습니다.' }),
  // ── img/모션그래픽 — 영상 + 상세 3컷 (썸네일은 영상 프레임에서 추출) ──
  opening({ id: 'sap-innovation-day-2023', title: 'SAP Leadership Roundtable Innovation Day 오프닝', year: '2023', details: 3,
    description: 'SAP Leadership Roundtable Innovation Day의 막을 여는 오프닝 영상입니다.',
    overview: '도시의 야경과 사람들의 장면 위에 “Innovation”, “Roundtable” 같은 키워드를 큼직한 타이포로 교차시켜, 리더들이 모여 혁신을 이야기하는 자리의 분위기를 짧고 힘 있게 전달했습니다.',
    output: '2023년 3월 웨스틴 조선 서울 행사장의 메인 스크린에서 개막 영상으로 상영되었습니다.' }),
  opening({ id: 'bottega-opening-2023', title: '2023 Bottega Veneta Kick Off Meeting 오프닝', year: '2023', details: 3,
    description: '보테가 베네타 2023 킥오프 미팅을 여는 브랜드 오프닝 영상입니다.',
    overview: '인트레치아토 공예 장면과 런웨이 컷을 분할 화면과 절제된 타이포로 엮어, 장인 정신과 컬렉션의 무드를 브랜드 톤 그대로 담아냈습니다.',
    output: '킥오프 미팅 현장의 메인 스크린에서 개막 영상으로 상영되었습니다.' }),
  opening({ id: 'hanwha-awards-opening', title: '한화손해보험 연말 시상식 오프닝', year: '2024', details: 3,
    description: '한화손해보험 연말 시상식의 시작을 알리는 오프닝 영상입니다.',
    overview: '골드 파티클과 빛줄기, 트로피 실루엣으로 시상식 특유의 화려함과 긴장감을 쌓아 올려, 수상자를 맞이하는 무대의 첫 장면을 만들었습니다.',
    output: '연말 시상식 현장의 메인 스크린에서 개막 영상으로 상영되었습니다.' }),
  opening({ id: 'hanwha-event-guide', title: '한화손해보험 행사 안내영상', year: '2024', details: 3,
    description: '한화손해보험 행사장의 와이드 LED에 송출한 행사 안내 영상입니다.',
    role: '안내 영상 구성, 모션 그래픽, 인포그래픽',
    overview: '3500×1000 와이드 LED 비율에 맞춰 슬로건 “Bring out your best.”와 점심 장소·층별 동선 같은 안내 정보를 라인 도면과 아이콘으로 풀어, 참석자가 멀리서도 한눈에 읽을 수 있게 구성했습니다.',
    output: '행사 당일 와이드 LED에서 반복 송출되었습니다.' }),
  // 원본: img/UIUX/가정의달
  {
    id: 'iboss-may-promo-2026',
    title: '다보냄 × 아이보스 5월 가정의 달 프로모션',
    category: 'uiux',
    year: '2026',
    thumbnail: '/projects/iboss-may-promo-2026/thumb.webp',
    images: ['/projects/iboss-may-promo-2026/detail-1.webp', '/projects/iboss-may-promo-2026/detail-2.webp', '/projects/iboss-may-promo-2026/detail-3.webp', '/projects/iboss-may-promo-2026/detail-4.webp'],
    link: 'https://kpgroup-iboss.vercel.app',
    description: '문자 발송 서비스 ‘다보냄’의 아이보스 회원 대상 5월 가정의 달 프로모션 랜딩페이지를 디자인하고 퍼블리싱했습니다.',
    role: '이벤트 랜딩페이지 UI 디자인, 퍼블리싱',
    tools: ['Claude', 'Figma', 'Illustrator'],
    detailContent: {
      overview:
        '카네이션과 리본, 파스텔 핑크 톤으로 가정의 달 분위기를 살리면서, “문자 발송 비용 45만 원 절약”이라는 핵심 혜택을 영수증 그래픽으로 직관적으로 보여 주도록 구성했습니다. 이벤트 코드 복사 후 바로 가입으로 이어지는 CTA를 처음과 끝에 반복 배치해 전환 흐름을 단순하게 만들었습니다.',
      process: [],
      blocks: [],
      output: '2026년 5월 한 달간 이벤트 페이지로 운영되었습니다.',
    },
  },
  // 원본: img/UIUX/커먼유니크
  {
    id: 'dangseon-munja-2026',
    title: '당선문자 디지털 본부 랜딩페이지',
    category: 'uiux',
    year: '2026',
    thumbnail: '/projects/dangseon-munja-2026/thumb.webp',
    images: ['/projects/dangseon-munja-2026/detail-1.webp', '/projects/dangseon-munja-2026/detail-2.webp', '/projects/dangseon-munja-2026/detail-3.webp', '/projects/dangseon-munja-2026/detail-4.webp'],
    description: '선거 후보자용 RCS 문자·모바일 웹페이지 서비스 ‘당선문자’의 랜딩페이지를 디자인하고 퍼블리싱했습니다.',
    role: '랜딩페이지 UI 디자인, 퍼블리싱',
    tools: ['Claude', 'Figma', 'Illustrator'],
    detailContent: {
      overview:
        '밤하늘 위에 꽂힌 기표 깃발을 키 비주얼로 삼아 ‘승리의 깃발’이라는 메시지를 상징적으로 보여 주고, 모바일 본부 페이지·RCS 프리미엄 메시지·20건 수동 발송 같은 핵심 기능을 휴대폰 화면 목업과 아이콘 카드로 풀어 후보자 캠프가 한눈에 이해할 수 있도록 구성했습니다. 퍼플 포인트 컬러로 상담 신청 CTA를 처음과 끝에 반복 배치했습니다.',
      process: [],
      blocks: [],
      output: '',
    },
  },
]

export const getProject = (id: string) => projects.find((p) => p.id === id)
export const categoryLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? id
