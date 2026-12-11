import { useEffect, useRef } from 'react'
import { prefersReducedMotion, seeded } from '../lib/motion'

/**
 * 히어로 키비주얼 — 선·점선만으로 그린 레트로 아케이드풍 지구
 * · 와이어프레임 지구(경선·위선 + 도트 대륙)가 천천히 자전
 * · 미로 통로처럼 두 줄 벽 사이에 펠릿(도트)이 놓인 띠가 천천히 회전
 * · 작은 로켓이 기울어진 궤도로 공전 — 지구 뒤로 지나가면 가려짐
 * 2D 캔버스 위에 3D 좌표를 원근 투영해 입체감을 냄 (WebGL 없음)
 */

type V3 = [number, number, number]
const DEG = Math.PI / 180

// 7.5° 격자 대륙 마스크 — 행(위도 90°→-90°)마다 [시작열, 끝열] (열: 경도 -180°→180°)
const LAND: [number, number][][] = [
  [],
  [[8, 14], [15, 20], [26, 26], [30, 31], [37, 38]],
  [[2, 5], [6, 14], [16, 20], [26, 27], [29, 47]],
  [[2, 15], [17, 18], [21, 21], [25, 47]],
  [[7, 11], [14, 15], [23, 23], [25, 42], [45, 45]],
  [[7, 16], [23, 42]],
  [[7, 14], [22, 24], [25, 40], [41, 42]],
  [[8, 13], [23, 40], [42, 42]],
  [[9, 10], [13, 13], [22, 31], [33, 39]],
  [[10, 13], [22, 31], [33, 35], [36, 38]],
  [[12, 12], [14, 15], [22, 30], [34, 34], [37, 38], [40, 40]],
  [[13, 17], [23, 29], [37, 39]],
  [[13, 19], [25, 29], [38, 42]],
  [[13, 19], [25, 29], [41, 42]],
  [[14, 18], [25, 28], [30, 30], [40, 43]],
  [[14, 17], [26, 28], [39, 44]],
  [[14, 16], [26, 26], [39, 43]],
  [[14, 15], [43, 43], [46, 46]],
  [[14, 14]],
]

// 칸마다 2×2 도트 → 픽셀아트처럼 각진 대륙
const LAND_PTS: [number, number][] = []
LAND.forEach((ranges, r) => {
  const lat = 90 - 7.5 * (r + 0.5)
  for (const [a, b] of ranges)
    for (let c = a; c <= b; c++) {
      const lon = -180 + 7.5 * (c + 0.5)
      // 고위도는 경선 간격이 좁아져 도트가 뭉치므로 가로 도트 수를 줄임
      const cos = Math.cos(lat * DEG)
      if (cos < 0.3 && c % 2) continue
      const dxs = cos < 0.55 ? [0] : [-1.875, 1.875]
      for (const dy of [-1.875, 1.875]) for (const dx of dxs) LAND_PTS.push([(lat + dy) * DEG, (lon + dx) * DEG])
    }
})

const rx = ([x, y, z]: V3, a: number): V3 => { const c = Math.cos(a), s = Math.sin(a); return [x, y * c - z * s, y * s + z * c] }
const ry = ([x, y, z]: V3, a: number): V3 => { const c = Math.cos(a), s = Math.sin(a); return [x * c + z * s, y, -x * s + z * c] }
const rz = ([x, y, z]: V3, a: number): V3 => { const c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c, z] }

const C = { white: '255,255,255', lav: '185,154,255', purple: '133,60,255' }
const rgba = (c: string, a: number) => `rgba(${c},${Math.max(0, Math.min(1, a)).toFixed(3)})`

// 장면 상수
const CAM_D = 8                 // 원근 카메라 거리(지구 반지름 단위)
const CAM_PITCH = 18 * DEG      // 위에서 살짝 내려다봄
const AXIS_TILT = -22 * DEG     // 지구 자전축 기울기
const RING = { incl: 6 * DEG, roll: -14 * DEG, pellet: 1.46, walls: [1.33, 1.37, 1.55, 1.59], count: 60, power: 15 }
const ORBIT = { incl: 58 * DEG, roll: 28 * DEG, r: 1.2 }
const SPEED = { globe: (2 * Math.PI) / 48, ring: (2 * Math.PI) / 80, rocket: (2 * Math.PI) / 12 }
const FIT = 1.72                // 캔버스 반폭 = 지구 반지름 × FIT

export default function HeroGlobe({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = prefersReducedMotion()

    let W = 0, H = 0, R = 0, cx = 0, cy = 0, dpr = 1
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = r.width; H = r.height
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
      R = Math.min(W, H) / 2 / FIT
      cx = W / 2; cy = H / 2
    }
    resize()
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(18) })
    ro.observe(canvas)

    // 마우스 방향으로 카메라가 살짝 기울어짐
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e: PointerEvent) => {
      tilt.tx = (e.clientX / window.innerWidth - 0.5) * 2
      tilt.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    if (!reduce) window.addEventListener('pointermove', onMove, { passive: true })

    // 배경 별(+) — 고정 위치, 반짝임만
    const rnd = seeded('hero-globe-stars')
    const stars = Array.from({ length: 14 }, () => ({ x: rnd(), y: rnd(), p: rnd() * Math.PI * 2, s: 0.6 + rnd() * 0.8 }))

    const draw = (t: number) => {
      tilt.x += (tilt.tx - tilt.x) * 0.04
      tilt.y += (tilt.ty - tilt.y) * 0.04
      const yaw = tilt.x * 10 * DEG
      const pitch = CAM_PITCH + tilt.y * 6 * DEG
      const cam = (p: V3) => rx(ry(p, yaw), pitch)
      const proj = (p: V3): [number, number, number] => { const s = CAM_D / (CAM_D - p[2]); return [cx + p[0] * R * s, cy - p[1] * R * s, s] }
      const k = R / 190 // 화면 크기 비례 단위
      const lw = Math.max(1, 1.15 * k)
      const limb = R * CAM_D / Math.sqrt(CAM_D * CAM_D - 1)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      // 3D 폴리라인 — front: 앞면만 / back: 뒷면만
      const stroke3D = (pts: V3[], front: boolean, closed = false) => {
        ctx.beginPath()
        let pen = false
        const n = pts.length + (closed ? 1 : 0)
        for (let i = 0; i < n; i++) {
          const p = pts[i % pts.length]
          if (front ? p[2] >= 0 : p[2] < 0) {
            const [X, Y] = proj(p)
            if (pen) ctx.lineTo(X, Y); else { ctx.moveTo(X, Y); pen = true }
          } else pen = false
        }
        ctx.stroke()
      }
      const square = (X: number, Y: number, size: number) => {
        const s = Math.max(1, Math.round(size))
        ctx.fillRect(Math.round(X - s / 2), Math.round(Y - s / 2), s, s)
      }

      // ── 장면 요소 계산 ──
      const spin = t * SPEED.globe
      const sphere = (lat: number, lon: number): V3 => cam(rz([Math.cos(lat) * Math.sin(lon + spin), Math.sin(lat), Math.cos(lat) * Math.cos(lon + spin)], AXIS_TILT))
      const ringPt = (r: number, u: number): V3 => cam(rz(rx([r * Math.cos(u), 0, r * Math.sin(u)], RING.incl), RING.roll))
      const orbitPt = (u: number): V3 => cam(rz(rx([ORBIT.r * Math.cos(u), 0, ORBIT.r * Math.sin(u)], ORBIT.incl), ORBIT.roll))
      const circle = (fn: (u: number) => V3, steps = 120) => Array.from({ length: steps }, (_, i) => fn((i / steps) * Math.PI * 2))

      const ringWalls = RING.walls.map((r) => circle((u) => ringPt(r, u)))
      const orbitPath = circle(orbitPt, 140)
      const ringRot = t * SPEED.ring
      const pellets = Array.from({ length: RING.count }, (_, i) => ({ p: ringPt(RING.pellet, ringRot + (i / RING.count) * Math.PI * 2), power: i % RING.power === 0 }))
      const ru = t * SPEED.rocket
      const rocket = orbitPt(ru)

      // ── 0. 별 ──
      for (const s of stars) {
        const a = 0.15 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.6 + s.p))
        const X = Math.round(s.x * W), Y = Math.round(s.y * H), L = Math.round(4 * s.s * k + 1)
        ctx.strokeStyle = rgba(C.lav, a); ctx.lineWidth = 1
        ctx.beginPath(); ctx.moveTo(X - L, Y + 0.5); ctx.lineTo(X + L, Y + 0.5); ctx.moveTo(X + 0.5, Y - L); ctx.lineTo(X + 0.5, Y + L); ctx.stroke()
      }

      // ── 1. 뒤쪽 요소 (지구에 가려짐) ──
      const drawRing = (front: boolean) => {
        const a = front ? 1 : 0.35
        ringWalls.forEach((w) => { ctx.strokeStyle = rgba(C.lav, 0.42 * a); ctx.lineWidth = lw; stroke3D(w, front, true) })
        for (const { p, power } of pellets) {
          if (front !== p[2] >= 0) continue
          const [X, Y, s] = proj(p)
          if (power) {
            const pulse = 0.55 + 0.45 * Math.sin(t * 5)
            ctx.fillStyle = rgba(C.white, (0.55 + 0.45 * pulse) * a)
            square(X, Y, 8 * k * s)
          } else {
            ctx.fillStyle = rgba(C.lav, 0.9 * a)
            square(X, Y, 3.6 * k * s)
          }
        }
      }
      const drawOrbit = (front: boolean) => {
        ctx.save()
        ctx.setLineDash([2 * k, 7 * k])
        ctx.lineDashOffset = -t * 14 * k
        ctx.strokeStyle = rgba(C.white, front ? 0.38 : 0.14)
        ctx.lineWidth = lw
        stroke3D(orbitPath, front, true)
        ctx.restore()
      }
      const drawRocket = (front: boolean) => {
        // 지나온 자리에 남는 도트 꼬리
        for (let i = 1; i <= 7; i++) {
          const p = orbitPt(ru - i * 0.075)
          if (front !== p[2] >= 0) continue
          const [X, Y, s] = proj(p)
          ctx.fillStyle = rgba(C.purple, (1 - i / 8) * (front ? 1 : 0.4))
          square(X, Y, (4.2 - i * 0.4) * k * s)
        }
        if (front !== rocket[2] >= 0) return
        const [X, Y, s] = proj(rocket)
        const [X2, Y2] = proj(orbitPt(ru + 0.02))
        ctx.save()
        ctx.translate(X, Y)
        ctx.rotate(Math.atan2(Y2 - Y, X2 - X))
        const sc = 1.55 * k * s
        ctx.scale(sc, sc)
        ctx.globalAlpha = front ? 1 : 0.45
        ctx.lineWidth = lw / sc * 1.2
        ctx.strokeStyle = '#fff'
        ctx.fillStyle = '#111111'
        ctx.beginPath() // 동체
        ctx.moveTo(12, 0); ctx.quadraticCurveTo(7, -5.5, -6, -5); ctx.lineTo(-6, 5); ctx.quadraticCurveTo(7, 5.5, 12, 0); ctx.closePath()
        ctx.fill(); ctx.stroke()
        ctx.beginPath() // 날개
        ctx.moveTo(-2, -5); ctx.lineTo(-9, -10); ctx.lineTo(-9, -5)
        ctx.moveTo(-2, 5); ctx.lineTo(-9, 10); ctx.lineTo(-9, 5)
        ctx.stroke()
        ctx.beginPath(); ctx.arc(3, 0, 2.2, 0, Math.PI * 2); ctx.stroke() // 창
        // 분사 — 깜빡이는 픽셀 불꽃
        const f = Math.floor(t * 14) % 2
        ctx.fillStyle = rgba(C.purple, 1)
        ctx.fillRect(-11, -2, 3, 4)
        ctx.fillStyle = rgba(C.lav, 0.9)
        ctx.fillRect(-14 - f * 2, -1.5, 2.5, 3)
        ctx.restore()
      }

      drawRing(false)
      drawOrbit(false)
      drawRocket(false)

      // ── 2. 지구 ──
      // 원판 — 뒤 요소를 가리고 은은한 깊이감
      const g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, limb)
      g.addColorStop(0, '#24173d'); g.addColorStop(0.7, '#150f22'); g.addColorStop(1, '#0e0b14')
      ctx.fillStyle = g
      ctx.beginPath(); ctx.arc(cx, cy, limb, 0, Math.PI * 2); ctx.fill()

      // 뒷면 격자 (점선, 흐리게) → 투명한 입체감
      ctx.save()
      ctx.setLineDash([1.5 * k, 5 * k])
      ctx.strokeStyle = rgba(C.lav, 0.16); ctx.lineWidth = lw
      for (let lon = 0; lon < 360; lon += 30) stroke3D(Array.from({ length: 49 }, (_, i) => sphere((-90 + i * 3.75) * DEG, lon * DEG)), false)
      for (const lat of [-60, -30, 0, 30, 60]) stroke3D(circle((u) => sphere(lat * DEG, u), 96), false, true)
      ctx.restore()

      // 앞면 격자
      ctx.strokeStyle = rgba(C.lav, 0.32); ctx.lineWidth = lw
      for (let lon = 0; lon < 360; lon += 30) stroke3D(Array.from({ length: 49 }, (_, i) => sphere((-90 + i * 3.75) * DEG, lon * DEG)), true)
      for (const lat of [-60, -30, 30, 60]) stroke3D(circle((u) => sphere(lat * DEG, u), 96), true, true)
      ctx.strokeStyle = rgba(C.purple, 0.95); ctx.lineWidth = lw * 1.4
      stroke3D(circle((u) => sphere(0, u), 120), true, true) // 적도 강조

      // 도트 대륙 — 빛(좌상단) 받는 쪽이 밝고 가장자리로 갈수록 어두움
      const L: V3 = [-0.55, 0.6, 0.58]
      for (const [lat, lon] of LAND_PTS) {
        const p = sphere(lat, lon)
        if (p[2] < 0.04) continue
        const light = Math.max(0, p[0] * L[0] + p[1] * L[1] + p[2] * L[2])
        const [X, Y, s] = proj(p)
        ctx.fillStyle = rgba(light > 0.55 ? C.white : C.lav, (0.4 + 0.6 * light) * (0.45 + 0.55 * p[2]))
        square(X, Y, 3.3 * k * s * (0.55 + 0.45 * p[2]))
      }

      // 윤곽 + 그림자 쪽 해칭 호 + 하이라이트 (선만으로 입체감)
      ctx.strokeStyle = rgba(C.lav, 0.85); ctx.lineWidth = lw * 1.5
      ctx.beginPath(); ctx.arc(cx, cy, limb, 0, Math.PI * 2); ctx.stroke()
      ctx.save()
      ctx.setLineDash([3 * k, 5 * k])
      ;[0.93, 0.86, 0.79].forEach((f, i) => {
        ctx.strokeStyle = rgba(C.purple, 0.55 - i * 0.15); ctx.lineWidth = lw
        ctx.beginPath(); ctx.arc(cx + R * (1 - f) * 0.55, cy + R * (1 - f) * 0.55, limb * f, -8 * DEG, 98 * DEG); ctx.stroke()
      })
      ctx.restore()
      ctx.strokeStyle = rgba(C.white, 0.75); ctx.lineWidth = lw * 2
      ctx.beginPath(); ctx.arc(cx, cy, limb * 0.86, 198 * DEG, 238 * DEG); ctx.stroke()
      ctx.fillStyle = rgba(C.white, 0.75)
      const hx = cx + Math.cos(250 * DEG) * limb * 0.86, hy = cy + Math.sin(250 * DEG) * limb * 0.86
      square(hx, hy, 3 * k)

      // 대기권 — 천천히 도는 점선 링
      ctx.save()
      ctx.setLineDash([1, 7 * k])
      ctx.lineDashOffset = t * 6 * k
      ctx.strokeStyle = rgba(C.lav, 0.4); ctx.lineWidth = lw * 1.3
      ctx.beginPath(); ctx.arc(cx, cy, limb * 1.08, 0, Math.PI * 2); ctx.stroke()
      ctx.restore()

      // ── 3. 앞쪽 요소 ──
      drawRing(true)
      drawOrbit(true)
      drawRocket(true)
    }

    let raf = 0
    let visible = true
    const start = performance.now()
    const loop = () => {
      draw((performance.now() - start) / 1000 + 18)
      raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduce) raf = requestAnimationFrame(loop)
    })
    if (reduce) draw(18)
    else io.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden />
}
