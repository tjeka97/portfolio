/**
 * 회전하며 올라오는 티켓 카드(DisciplineSection) 내용.
 * 문구·카드 수는 여기서 바꿀 수 있습니다. (4장 기준으로 배치가 가장 자연스럽습니다)
 * glow: 카드 상단 빛 번짐 색 — 퍼플 계열 안에서만 변화를 줍니다.
 */
export interface Discipline {
  title: string
  word: string
  desc: [string, string]
  glow: string
  tone: 'dark' | 'light'
}

export const disciplines: Discipline[] = [
  { title: '모션 그래픽', word: 'MOTION', desc: ['움직임으로 이야기를 전하는', '영상과 모션 그래픽을 만듭니다.'], glow: '#853CFF', tone: 'dark' },
  { title: 'UI·UX 디자인', word: 'INTERFACE', desc: ['쓰는 사람의 흐름을 먼저 보고', '화면과 경험을 설계합니다.'], glow: '#B99AFF', tone: 'dark' },
  { title: '인쇄·사인물', word: 'PRINT', desc: ['화면 밖에서도 완성도를 지키는', '인쇄물과 사인물을 디자인합니다.'], glow: '#853CFF', tone: 'light' },
  { title: '브랜딩', word: 'IDENTITY', desc: ['기억에 남는 얼굴을 위해', '아이덴티티와 출력물을 만듭니다.'], glow: '#c9b0ff', tone: 'dark' },
]
