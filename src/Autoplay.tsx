import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Pause, Play } from 'lucide-react'

const motionPreference = '(prefers-reduced-motion: reduce)'
export const projectDuration = 10_000
export const attachmentDuration = 5_000

export function useAutoplay() {
  const [playing, setPlaying] = useState(
    () => !window.matchMedia(motionPreference).matches,
  )
  const [visible, setVisible] = useState(() => !document.hidden)

  useEffect(() => {
    const preference = window.matchMedia(motionPreference)
    const updateVisibility = () => setVisible(!document.hidden)
    const updatePreference = () => {
      if (preference.matches) setPlaying(false)
    }

    document.addEventListener('visibilitychange', updateVisibility)
    preference.addEventListener('change', updatePreference)
    return () => {
      document.removeEventListener('visibilitychange', updateVisibility)
      preference.removeEventListener('change', updatePreference)
    }
  }, [])

  return {
    playing,
    active: playing && visible,
    toggle: () => setPlaying((current) => !current),
  }
}

export function AutoplayButton({
  playing,
  onToggle,
}: {
  playing: boolean
  onToggle: () => void
}) {
  const label = playing ? 'Приостановить автолистание' : 'Запустить автолистание'
  const Icon = playing ? Pause : Play
  return (
    <button
      className="glass circle autoplay-toggle"
      type="button"
      aria-label={label}
      title={label}
      onClick={onToggle}
    >
      <Icon size={15} aria-hidden="true" />
    </button>
  )
}

export function CasePlayback({
  target,
  step,
  duration,
  onAdvance,
}: {
  target: HTMLDivElement | null
  step: number
  duration: number
  onAdvance: () => void
}) {
  const { playing, active, toggle } = useAutoplay()
  if (!target) return null

  return createPortal(
    <>
      <div className="case-progress" aria-hidden="true">
        <span
          key={step}
          className="case-progress-fill"
          style={{
            animationDuration: duration + 'ms',
            animationPlayState: active ? 'running' : 'paused',
          }}
          onAnimationEnd={onAdvance}
        />
      </div>
      <AutoplayButton playing={playing} onToggle={toggle} />
    </>,
    target,
  )
}
