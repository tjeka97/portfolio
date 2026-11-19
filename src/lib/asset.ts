/**
 * public 폴더 파일 경로를 배포 위치에 맞게 바꿔 줍니다.
 * 데이터에는 '/showcase/01.jpg' 처럼 적으면 되고,
 * GitHub Pages(…/portfolio/) 나 더블클릭(file://) 으로 열어도 올바른 위치를 가리킵니다.
 */
export function asset(path?: string) {
  if (!path) return path
  if (/^(https?:|data:|blob:)/.test(path)) return path
  return import.meta.env.BASE_URL + path.replace(/^\.?\//, '')
}
