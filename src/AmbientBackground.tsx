import {
  m,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useLayoutEffect } from 'react'
import type { ViewportPointer } from './useViewportPointer'

const layers = ['blue', 'violet', 'cyan', 'indigo']

function useGlowPhase() {
  const { scrollY } = useScroll()
  const points = useMotionValue<[number, number, number, number]>([0, 1, 2, 3])
  useLayoutEffect(() => {
    const cases = document.getElementById('projects')
    const skills = document.getElementById('skills')
    const experience = document.getElementById('experience')
    if (!cases || !skills || !experience) return

    const measure = () => {
      const height = document.documentElement.clientHeight
      const top = (section: HTMLElement) => section.getBoundingClientRect().top + window.scrollY
      const caseStart = Math.max(height * 0.12, top(cases) - height * 0.8)
      const caseEnd = Math.max(caseStart + 1, top(cases) - height * 0.22)
      const finalStart = Math.max(caseEnd + 1, top(skills) - height * 0.54)
      const finalEnd = Math.max(finalStart + 1, top(experience) + height * 0.12)
      points.set([caseStart, caseEnd, finalStart, finalEnd])
    }

    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(document.body)
    window.addEventListener('resize', measure, { passive: true })
    return () => {
      resize.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [points])

  return useTransform(() => {
    const [caseStart, caseEnd, finalStart, finalEnd] = points.get()
    const y = scrollY.get()
    if (y < caseEnd) return Math.max(0, (y - caseStart) / (caseEnd - caseStart))
    return 1 + Math.max(0, Math.min(1, (y - finalStart) / (finalEnd - finalStart)))
  })
}

export function AmbientBackground({ pointer }: { pointer: ViewportPointer }) {
  const phase = useGlowPhase()
  const indigo = useTransform(phase, [0, 1], [1, 0])
  const cyan = useTransform(phase, [0, 1, 2], [0, 1, 0])
  const graphite = useTransform(phase, [1, 2], [0, 1])
  const indigoY = useTransform(phase, [0, 1], [0, -32])
  const cyanX = useTransform(phase, [0, 1, 2], [52, 0, -54])
  const cyanY = useTransform(phase, [0, 1, 2], [-34, 0, 34])
  const graphiteY = useTransform(phase, [1, 2], [32, 0])
  const follow = { stiffness: 105, damping: 22 }
  const x = useSpring(pointer.x, follow)
  const y = useSpring(pointer.y, follow)
  const visibility = useSpring(pointer.visible, { stiffness: 80, damping: 24 })
  const opacity = useTransform(visibility, [0, 1], [0, 0.6])

  return (
    <div className="ambient" aria-hidden="true">
      <m.div className="ambient-palette ambient-indigo" style={{ opacity: indigo, y: indigoY }}>
        {layers.map((color) => (
          <div key={color} className={'mesh-layer mesh-' + color}>
            <div className="mesh-blob" />
          </div>
        ))}
      </m.div>
      <m.div className="ambient-palette ambient-cases" style={{ opacity: cyan, x: cyanX, y: cyanY }} />
      <m.div className="ambient-palette ambient-graphite" style={{ opacity: graphite, y: graphiteY }} />
      <m.div className="ambient-light" style={{ x, y, opacity }} />
    </div>
  )
}
