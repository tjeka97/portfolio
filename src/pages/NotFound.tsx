import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main data-theme="dark" className="wrap flex min-h-[100svh] flex-col justify-center bg-ink text-white">
      <p className="label text-purple">404</p>
      <h1 className="display mt-4 fs-display">LOST IN<br />SPACE<span className="text-purple">.</span></h1>
      <Link to="/" className="mono mt-10 text-[17px] underline underline-offset-4 hover:text-purple">← 메인으로 돌아가기</Link>
    </main>
  )
}
