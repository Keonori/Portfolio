import {
  m,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import type { ViewportPointer } from './useViewportPointer'

const layers = [
  { color: 'blue', travel: -94 },
  { color: 'violet', travel: 134 },
  { color: 'cyan', travel: -168 },
  { color: 'indigo', travel: 68 },
]

function MeshLayer({
  color,
  travel,
  progress,
}: {
  color: string
  travel: number
  progress: MotionValue<number>
}) {
  const y = useTransform(progress, [0, 1], [0, travel])
  return (
    <m.div className={'mesh-layer mesh-' + color} style={{ y }}>
      <div className="mesh-blob" />
    </m.div>
  )
}

export function AmbientBackground({ pointer }: { pointer: ViewportPointer }) {
  const { scrollYProgress } = useScroll()
  const follow = { stiffness: 105, damping: 22 }
  const x = useSpring(pointer.x, follow)
  const y = useSpring(pointer.y, follow)
  const visibility = useSpring(pointer.visible, { stiffness: 80, damping: 24 })
  const opacity = useTransform(visibility, [0, 1], [0, 0.6])

  return (
    <div className="ambient" aria-hidden="true">
      {layers.map((layer) => (
        <MeshLayer key={layer.color} {...layer} progress={scrollYProgress} />
      ))}
      <m.div className="ambient-light" style={{ x, y, opacity }} />
    </div>
  )
}
