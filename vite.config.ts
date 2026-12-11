import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * 빌드한 index.html 을 더블클릭(file://)으로 열어도 동작하게 함.
 * 브라우저는 file:// 에서 type="module" 스크립트를 막기 때문에 일반 스크립트(defer)로 바꿉니다.
 */
function fileProtocolFriendly(): Plugin {
  return {
    name: 'file-protocol-friendly',
    apply: 'build',
    transformIndexHtml: (html) =>
      html
        .replace(/<script type="module" crossorigin/g, '<script defer')
        .replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
  }
}

export default defineConfig({
  // 상대 경로로 빌드 — GitHub Pages(저장소 이름 무관)와 index.html 더블클릭 모두에서 동작
  base: './',
  plugins: [react(), tailwindcss(), fileProtocolFriendly()],
  build: {
    modulePreload: false,
    rollupOptions: { output: { format: 'iife' } },
  },
  // img/ 는 원본 보관 폴더 — 감시하면 파일 복사 중 잠금(EBUSY)으로 개발 서버가 꺼짐
  server: { port: 5190, watch: { ignored: ['**/img/**'] } },
})
