import { useEffect, useId, useRef, useState } from 'react'
import { cancelFrame, frame, m, useMotionValue, useSpring, useTransform, useVelocity } from 'framer-motion'

const cursorMedia = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const followSpring = { stiffness: 280, damping: 28, mass: 0.75 }
const catOffset = 36
const edgePadding = 20
const pawLimit = 6
const pawInterval = 150
const pawSpacing = 13

type Point = { x: number; y: number }
type Paw = Point & { id: number; angle: number }

function offsetFromPointer(position: number, viewportSize: number) {
  const forward = position + catOffset
  if (forward <= viewportSize - edgePadding) return forward
  return Math.max(edgePadding, position - catOffset)
}

function MouseEffects() {
  const glowX = useMotionValue(0)
  const glowY = useMotionValue(0)
  const visible = useMotionValue(0)
  const catX = useSpring(0, followSpring)
  const catY = useSpring(0, followSpring)
  const velocityX = useVelocity(catX)
  const tilt = useTransform(velocityX, [-700, 700], [-16, 16])
  const catArt = useRef<SVGSVGElement>(null)
  const [paws, setPaws] = useState<Paw[]>([])
  const gradient = useId()

  useEffect(() => {
    let lastPaw: Point | undefined
    let lastPawTime = -Infinity
    let nextPawId = 0
    let hop: Animation | undefined

    function sampleTrail() {
      if (!lastPaw) return
      const now = performance.now()
      if (now - lastPawTime < pawInterval) return

      const x = catX.get()
      const y = catY.get()
      const dx = x - lastPaw.x
      const dy = y - lastPaw.y
      const distance = Math.hypot(dx, dy)
      if (distance < pawSpacing) return

      const id = nextPawId++
      const step = id % 2 ? 3 : -3
      const paw = {
        id,
        x: x - (dy / distance) * step,
        y: y + (dx / distance) * step,
        angle: Math.atan2(dy, dx) * 180 / Math.PI + 90,
      }
      lastPaw = { x, y }
      lastPawTime = now
      setPaws(current => [...current.slice(1 - pawLimit), paw])
    }

    const queueSample = () => frame.postRender(sampleTrail)
    const unsubscribeX = catX.on('change', queueSample)
    const unsubscribeY = catY.on('change', queueSample)

    function hide() {
      visible.set(0)
      lastPaw = undefined
      lastPawTime = -Infinity
      cancelFrame(sampleTrail)
      hop?.cancel()
      setPaws(current => current.length ? [] : current)
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse') {
        if (visible.get()) hide()
        return
      }

      const { clientX, clientY } = event
      const x = offsetFromPointer(clientX, document.documentElement.clientWidth)
      const y = offsetFromPointer(clientY, document.documentElement.clientHeight)
      glowX.set(clientX)
      glowY.set(clientY)

      if (!visible.get()) {
        catX.jump(x)
        catY.jump(y)
        lastPaw = { x, y }
        visible.set(1)
        return
      }

      catX.set(x)
      catY.set(y)
    }

    function leave(event: PointerEvent) {
      if (event.pointerType === 'mouse' && event.relatedTarget === null) hide()
    }

    function press(event: PointerEvent) {
      if (event.pointerType !== 'mouse') {
        if (visible.get()) hide()
        return
      }
      if (event.button !== 0) return
      if (!visible.get()) move(event)

      hop?.cancel()
      hop = catArt.current?.animate([
        { transform: 'translateY(0) scale(1)' },
        { transform: 'translateY(0) scale(1.09, .90)', offset: 0.14, easing: 'ease-out' },
        { transform: 'translateY(-9px) scale(.96, 1.05)', offset: 0.43, easing: 'ease-in-out' },
        { transform: 'translateY(0) scale(1)' },
      ], { duration: 390 })
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', leave)
    window.addEventListener('pointerdown', press, { passive: true })
    window.addEventListener('blur', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('blur', hide)
      unsubscribeX()
      unsubscribeY()
      cancelFrame(sampleTrail)
      hop?.cancel()
    }
  }, [catX, catY, glowX, glowY, visible])

  return <>
    <m.div className="cursor-glow" aria-hidden="true" style={{ x: glowX, y: glowY, opacity: visible }} />
    <m.div className="cursor-companion" aria-hidden="true" style={{ opacity: visible }}>
      {paws.map(paw => (
        <div className="cursor-paw" key={paw.id}
          style={{ left: paw.x, top: paw.y, rotate: `${paw.angle}deg` }}
          onAnimationEnd={() => setPaws(current => current.filter(item => item.id !== paw.id))}>
          <svg width="9" height="9" viewBox="0 0 12 12" fill="currentColor" focusable="false">
            <path d="M6 5.7c1 0 1.6 1.1 2.5 1.8.8.6 1.1 1.6.6 2.3-.6.9-1.6.5-2.4.3a2.3 2.3 0 0 0-1.4 0c-.8.2-1.8.6-2.4-.3-.5-.7-.2-1.7.6-2.3C4.4 6.8 5 5.7 6 5.7Z" />
            <ellipse cx="2.3" cy="4.7" rx="1" ry="1.3" transform="rotate(-27 2.3 4.7)" />
            <ellipse cx="4.7" cy="3.1" rx="1" ry="1.4" transform="rotate(-10 4.7 3.1)" />
            <ellipse cx="7.3" cy="3.1" rx="1" ry="1.4" transform="rotate(10 7.3 3.1)" />
            <ellipse cx="9.7" cy="4.7" rx="1" ry="1.3" transform="rotate(27 9.7 4.7)" />
          </svg>
        </div>
      ))}
      <m.div className="cursor-cat" style={{ x: catX, y: catY, rotate: tilt }}>
        <svg ref={catArt} width="28" height="28" viewBox="0 0 28 28" fill="none" focusable="false">
          <defs>
            <linearGradient id={gradient} x1="7" y1="4" x2="21" y2="25" gradientUnits="userSpaceOnUse">
              <stop stopColor="#e5f7ff" stopOpacity=".72" />
              <stop offset=".48" stopColor="#a5beff" stopOpacity=".40" />
              <stop offset="1" stopColor="#867df6" stopOpacity=".18" />
            </linearGradient>
          </defs>
          <path d="M5.5 11 5.9 4.3c.1-1 1-1.4 1.8-.7l4 4c1.5-.3 3-.3 4.5 0l4-4c.8-.7 1.7-.3 1.8.7l.5 6.7a9 9 0 0 1 1.1 8.3c1.7-.2 2.6-1.1 3-2.5.7 3.3-1.2 5.5-4.1 5.7-1 .1-1.9.4-2.7 1.2-1.2 1.1-2.1 1.1-3.3.2-.9-.7-1.7-.7-2.7.2-1.1 1-2.3 1.1-3.4.1-.7-.6-1.5-.9-2.3-.7-2.6.5-4.7-1.3-4.9-4.5-.2-3.1.5-5.8 2.3-8Z"
            fill={`url(#${gradient})`} stroke="#c6d9ff" strokeOpacity=".82" strokeWidth=".9" strokeLinejoin="round" />
          <path d="m7.4 9.8.1-4 2.6 2.6m8.1.1 2.3-2.6.3 4M5.8 16c.2-2.1 1.3-4 2.8-5.1"
            stroke="#f2faff" strokeOpacity=".49" strokeWidth=".7" strokeLinecap="round" />
          <g className="cursor-cat-eyes" fill="#effcff">
            <ellipse cx="10.4" cy="14.6" rx="1.05" ry="1.65" />
            <ellipse cx="17.7" cy="14.6" rx="1.05" ry="1.65" />
          </g>
          <path d="m13.1 17.4.9.7.9-.7m-6.7.6-1.4-.4m1.3 1.6-1.4.1m13.1-1.3 1.4-.4m-1.3 1.6 1.4.1"
            stroke="#e1eeff" strokeOpacity=".68" strokeWidth=".65" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </m.div>
    </m.div>
  </>
}

export function CursorEffects() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(cursorMedia)
    const update = () => setEnabled(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return enabled ? <MouseEffects /> : null
}
