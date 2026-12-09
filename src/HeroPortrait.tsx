import { useRef, type PointerEvent } from 'react'
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Crosshair, MapPin } from 'lucide-react'
import type { ViewportPointer } from './useViewportPointer'
import { media, spring } from './motion'

const tiltSpring = { stiffness: 190, damping: 22 }
const normalized = (fraction: number) =>
  Math.max(-1, Math.min(1, fraction * 2 - 1))

export function HeroPortrait({ pointer }: { pointer: ViewportPointer }) {
  const stage = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, tiltSpring)
  const smoothY = useSpring(pointerY, tiltSpring)
  const globalX = useSpring(pointer.directionX, tiltSpring)
  const globalY = useSpring(pointer.directionY, tiltSpring)
  const frameX = useTransform(globalX, [-1, 1], [-6, 6])
  const rotateY = useTransform(globalX, [-1, 1], [-10, 10])
  const rotateX = useTransform(globalY, [-1, 1], [8, -8])
  const glareX = useTransform(smoothX, [-1, 1], ['-48%', '48%'])
  const glareY = useTransform(smoothY, [-1, 1], ['-48%', '48%'])
  const glareOpacity = useSpring(0, tiltSpring)
  const scale = useSpring(1, spring)
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ['start end', 'end start'],
  })
  const frameY = useTransform(scrollYProgress, [0, 1], [-15, 15])
  const photoScrollY = useTransform(scrollYProgress, [0, 1], [7, -7])
  const photoY = useTransform(() => photoScrollY.get() - globalY.get() * 2)
  const photoX = useTransform(globalX, [-1, 1], [4, -4])

  function track(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== 'mouse') return
    // Measure the stable hit area so tilting the glass cannot move its own target.
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    pointerX.set(normalized((event.clientX - rect.left) / rect.width))
    pointerY.set(normalized((event.clientY - rect.top) / rect.height))
  }

  function reset() {
    pointerX.set(0)
    pointerY.set(0)
    glareOpacity.set(0)
    scale.set(1)
  }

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
      <div
        className="portrait-interaction"
        onPointerMove={track}
        onPointerEnter={(event) => {
          if (reduced || event.pointerType !== 'mouse') return
          track(event)
          glareOpacity.set(0.85)
          scale.set(1.025)
        }}
        onPointerDown={(event) => {
          if (reduced || !event.isPrimary || event.button !== 0) return
          glareOpacity.set(1)
          scale.set(0.97)
        }}
        onPointerUp={(event) => {
          if (event.pointerType !== 'mouse') return reset()
          glareOpacity.set(0.85)
          scale.set(1.025)
        }}
        onPointerCancel={reset}
        onPointerLeave={reset}
      >
        <m.div
          className="portrait-frame glass"
          style={{
            rotate: 5,
            x: reduced ? 0 : frameX,
            rotateX: reduced ? 0 : rotateX,
            rotateY: reduced ? 0 : rotateY,
            scale: reduced ? 1 : scale,
            y: reduced ? 0 : frameY,
          }}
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
              style={{ x: reduced ? 0 : photoX, y: reduced ? 0 : photoY }}
            />
          </div>
          <div className="portrait-surface" aria-hidden="true">
            <m.div
              className="portrait-glare"
              style={{
                opacity: reduced ? 0 : glareOpacity,
                x: glareX,
                y: glareY,
              }}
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
