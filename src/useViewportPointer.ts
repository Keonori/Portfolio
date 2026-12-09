import { useEffect } from 'react'
import { useMotionValue } from 'framer-motion'

export function useViewportPointer() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const directionX = useMotionValue(0)
  const directionY = useMotionValue(0)
  const visible = useMotionValue(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    function reset() {
      visible.set(0)
      directionX.set(0)
      directionY.set(0)
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || reduced.matches) {
        reset()
        return
      }
      x.set(event.clientX)
      y.set(event.clientY)
      directionX.set((2 * event.clientX) / window.innerWidth - 1)
      directionY.set((2 * event.clientY) / window.innerHeight - 1)
      visible.set(1)
    }
    function leave(event: PointerEvent) {
      if (!event.relatedTarget) reset()
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', leave)
    window.addEventListener('blur', reset)
    window.addEventListener('resize', reset)
    reduced.addEventListener('change', reset)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('blur', reset)
      window.removeEventListener('resize', reset)
      reduced.removeEventListener('change', reset)
    }
  }, [x, y, directionX, directionY, visible])

  return { x, y, directionX, directionY, visible }
}

export type ViewportPointer = ReturnType<typeof useViewportPointer>
