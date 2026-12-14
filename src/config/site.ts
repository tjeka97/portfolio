/**
 * 사이트 설정 — 이름·연락처는 여기에서만 바꾸면 됩니다.
 * 값이 빈 문자열('')인 연락처 항목은 화면에 표시되지 않습니다.
 * (실제 주소가 없는 항목에 임의 주소를 넣지 마세요.)
 */
export const site = {
  /** 브라우저 탭 제목 */
  title: 'HI, Portfolio',
  name: 'HONG-SEODAM',
  /** 한글 이름 (현재 화면에는 영문 name 사용) */
  nameKo: '홍서담',
  role: 'Visual Designer & Motion Graphics',
  roles: ['Motion Graphics', 'UI / UX · Web', 'Print · Sign', 'Branding'],
  location: 'Seoul, KR',
  /** 빈 값이면 숨김 */
  contact: {
    email: 'lucki22@naver.com',
    phone: '010-3937-2276',
    instagram: '',
    behance: '',
    linkedin: '',
  },
  /** "Explore Works ↗" 버튼(헤더·Showcase)으로 내려받는 포트폴리오 PDF — public/files/ */
  portfolioPdf: {
    href: '/files/2026_hongseodam_portfolio.pdf',
    /** 내려받을 때 저장되는 파일 이름 */
    filename: '2026_홍서담_포트폴리오.pdf',
  },
  /** 실험 작업 갤러리를 아직 공개하지 않으려면 false */
  showExperiments: true,
}

export type ContactKey = keyof typeof site.contact
