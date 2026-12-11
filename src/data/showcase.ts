/**
 * 사선으로 펼쳐지는 카드(ShowcaseSection) 이미지 목록.
 *
 * 이미지 교체 방법
 *  1) public/showcase/ 폴더에 이미지를 넣습니다. (예: public/showcase/01.jpg)
 *  2) 아래 image 값에 '/showcase/01.jpg' 처럼 경로를 적습니다.
 *  - 세로형(3:4) 이미지가 가장 잘 맞습니다. 다른 비율도 잘려서 꽉 채워집니다.
 *  - image 가 비어 있으면 추상 그래픽이 대신 표시됩니다.
 *  - 첫 번째 항목이 맨 앞 카드입니다. 항목 수를 늘리거나 줄여도 됩니다.
 */
export interface ShowcaseCard {
  image: string
  alt: string
}

export const showcase: ShowcaseCard[] = [
  // 원본: img/Showcase/Frame N.png → 3:4 크롭. 맨 앞 카드 = Frame 7
  { image: '/showcase/01-frame-7.webp', alt: '2024 한화손해보험 연도대상 포스터' },
  { image: '/showcase/02-frame-2.webp', alt: 'Jumping into FS Day 포스터' },
  { image: '/showcase/03-frame-3.webp', alt: '2024 EA Open House 포스터' },
  { image: '/showcase/04-frame-4.webp', alt: '2024 AWS Family Day 포스터' },
  { image: '/showcase/05-frame-5.webp', alt: '2023 Bottega Veneta Kick Off Meeting 포스터' },
  { image: '/showcase/06-frame-6.webp', alt: 'Siemens Simcenter Day 2023 포스터' },
  { image: '/showcase/07-frame-8.webp', alt: '다보냄 × 토스페이 혜택 프로모션' },
  { image: '/showcase/08-frame-9.webp', alt: '문자·알림톡·RCS 서비스 소개서 배너' },
  { image: '/showcase/09-frame-10.webp', alt: '문자·알림톡 발송 비용 20% SAVE 배너' },
  { image: '/showcase/10-frame-11.webp', alt: '2024 SAP 인턴십 채용 포스터' },
]
