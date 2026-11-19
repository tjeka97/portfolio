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
  { image: '', alt: '작업 이미지 01' },
  { image: '', alt: '작업 이미지 02' },
  { image: '', alt: '작업 이미지 03' },
  { image: '', alt: '작업 이미지 04' },
  { image: '', alt: '작업 이미지 05' },
  { image: '', alt: '작업 이미지 06' },
  { image: '', alt: '작업 이미지 07' },
  { image: '', alt: '작업 이미지 08' },
  { image: '', alt: '작업 이미지 09' },
  { image: '', alt: '작업 이미지 10' },
]
