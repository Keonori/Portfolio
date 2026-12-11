import { useRef } from 'react'
import { m, useScroll, useSpring, useTransform } from 'framer-motion'
import { Crosshair, MapPin } from 'lucide-react'
import type { ViewportPointer } from './useViewportPointer'
import { media } from './motion'

const tiltSpring = { stiffness: 190, damping: 22 }

export function HeroPortrait({ pointer }: { pointer: ViewportPointer }) {
  const stage = useRef<HTMLDivElement>(null)
  const globalX = useSpring(pointer.directionX, tiltSpring)
  const globalY = useSpring(pointer.directionY, tiltSpring)
  const frameX = useTransform(globalX, [-1, 1], [-12, 12])
  const rotateY = useTransform(globalX, [-1, 1], [-15, 15])
  const rotateX = useTransform(globalY, [-1, 1], [13, -13])
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ['start end', 'end start'],
  })
  const frameY = useTransform(scrollYProgress, [0, 1], [-22, 22])
  const photoScrollY = useTransform(scrollYProgress, [0, 1], [10, -10])
  const photoPointerY = useTransform(globalY, [-1, 1], [6, -6])
  const photoY = useTransform(() => photoScrollY.get() + photoPointerY.get())
  const photoX = useTransform(globalX, [-1, 1], [8, -8])

  return (
    <div className="portrait-stage" ref={stage}>
      <div className="orbit o1" aria-hidden="true" />
      <div className="orbit o2" aria-hidden="true" />
      <div className="orbit o3" aria-hidden="true" />
      <b className="star star-one" aria-hidden="true">
        ✦
      </b>
      <b className="star star-two" aria-hidden="true">
        ✦
      </b>
      <div className="portrait-interaction">
        <m.div
          className="portrait-frame glass"
          style={{ rotate: 5, x: frameX, y: frameY, rotateX, rotateY }}
        >
          <div className="portrait-window">
            <m.img
              className="portrait"
              src={media('artur')}
              alt="Портрет Артура Гутникова"
              width="500"
              height="500"
              fetchPriority="high"
              draggable={false}
              style={{ x: photoX, y: photoY }}
            />
          </div>
          <Crosshair className="sight" size={17} aria-hidden="true" />
        </m.div>
      </div>
      <div className="location glass">
        <MapPin size={15} /> Минск, Беларусь
      </div>
    </div>
  )
}
