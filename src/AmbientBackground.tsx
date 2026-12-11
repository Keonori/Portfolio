import {
  m,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import type { RefObject } from 'react'
import type { ViewportPointer } from './useViewportPointer'

const layers = ['blue', 'violet', 'cyan', 'indigo']

export function AmbientBackground({
  pointer,
  hero,
}: {
  pointer: ViewportPointer
  hero: RefObject<HTMLElement | null>
}) {
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], [0, -24])
  const follow = { stiffness: 105, damping: 22 }
  const x = useSpring(pointer.x, follow)
  const y = useSpring(pointer.y, follow)
  const visibility = useSpring(pointer.visible, { stiffness: 80, damping: 24 })
  const opacity = useTransform(visibility, [0, 1], [0, 0.6])

  return (
    <div className="ambient" aria-hidden="true">
      {layers.map((color) => (
        <m.div key={color} className={'mesh-layer mesh-' + color} style={{ y: drift }}>
          <div className="mesh-blob" />
        </m.div>
      ))}
      <m.div className="ambient-light" style={{ x, y, opacity }} />
    </div>
  )
}
