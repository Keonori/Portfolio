import { useRef, type RefObject } from 'react'
import { m, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ProjectStill, type Still } from './ProjectArtwork'
import { useMediaQuery } from './useMediaQuery'

type Frame = {
  id: 'script' | 'scene' | 'final'
  title: string
  description: string
}

const frames: Frame[] = [
  { id: 'script', title: 'Сценарий', description: 'Писал сценарии для коротких роликов.' },
  { id: 'scene', title: 'Сцена', description: 'Готовил визуалы и озвучку. Здесь — деталь опубликованного кадра.' },
  { id: 'final', title: 'Финальный кадр', description: 'Добавлял субтитры и собирал ролики. На постере — опубликованный Short.' },
]

function FrameContent({
  frame,
  poster,
  brief,
  decorative = false,
}: {
  frame: Frame
  poster: Still
  brief: string
  decorative?: boolean
}) {
  if (frame.id === 'script') {
    return (
      <div className="reel-script">
        <span>Задача</span>
        <p>{brief}</p>
        <span className="script-lines" aria-hidden="true" />
      </div>
    )
  }
  const alt = frame.id === 'scene' ? 'Крупный план персонажа из Short' : poster.alt
  return <ProjectStill image={{ ...poster, alt: decorative ? '' : alt }} />
}

function MovingFrame({
  frame,
  index,
  progress,
  poster,
  brief,
}: {
  frame: Frame
  index: number
  progress: MotionValue<number>
  poster: Still
  brief: string
}) {
  const start = index / frames.length
  const end = (index + 1) / frames.length
  const blend = 0.045
  const points = [start - blend, start + blend, end - blend, end + blend]
  const opacity = useTransform(progress, points, [index === 0 ? 1 : 0, 1, 1, index === frames.length - 1 ? 1 : 0])
  const y = useTransform(progress, points, [index === 0 ? 0 : 12, 0, 0, index === frames.length - 1 ? 0 : -12])

  return (
    <m.div className={'reel-frame frame-' + frame.id} style={{ opacity, y }}>
      <FrameContent frame={frame} poster={poster} brief={brief} decorative />
    </m.div>
  )
}

function MovingFrames({
  target,
  poster,
  brief,
}: {
  target: RefObject<HTMLDivElement | null>
  poster: Still
  brief: string
}) {
  const { scrollYProgress } = useScroll({ target, offset: ['start 55%', 'end 55%'] })
  return frames.map((frame, index) => (
    <MovingFrame
      key={frame.id}
      frame={frame}
      index={index}
      poster={poster}
      brief={brief}
      progress={scrollYProgress}
    />
  ))
}

export function ReelSequence({ poster, brief }: { poster: Still; brief: string }) {
  const target = useRef<HTMLDivElement>(null)
  const sticky = useMediaQuery(
    '(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)',
  )
  const near = useInView(target, {
    margin: '180px',
    once: true,
    initial: typeof IntersectionObserver === 'undefined',
  })

  return (
    <section className="reel-process" aria-labelledby="process-heading">
      <h4 id="process-heading">Как собран ролик</h4>
      <div ref={target} className={'reel-sequence' + (sticky ? ' sequence-active' : '')}>
        {sticky && (
          <div className="sequence-sticky" aria-hidden="true">
            <div className="sequence-screen">
              {near && <MovingFrames target={target} poster={poster} brief={brief} />}
            </div>
          </div>
        )}
        <ol className="sequence-steps" role="list">
          {frames.map((frame) => (
            <li className="sequence-step" key={frame.id}>
              <div className="sequence-copy">
                <h5>{frame.title}</h5>
                <p>{frame.description}</p>
                {frame.id === 'script' && <p className="sr-only">{brief}</p>}
              </div>
              {!sticky && (
                <div
                  className={'reel-frame static-frame frame-' + frame.id}
                  aria-hidden={frame.id === 'script' ? true : undefined}
                >
                  <FrameContent frame={frame} poster={poster} brief={brief} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
