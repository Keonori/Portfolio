import { m, type MotionValue } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { media } from './motion'

export function HeroPortrait({ travel }: { travel?: MotionValue<number> }) {
  return (
    <figure className="portrait-stage">
      <m.div className="portrait-frame" style={travel ? { y: travel } : undefined}>
        <div className="portrait-window">
          <img
            src={media('artur')}
            alt="Портрет Артура Гутникова"
            width={500}
            height={500}
            fetchPriority="high"
            draggable={false}
          />
        </div>
      </m.div>
      <figcaption className="location">
        <MapPin size={14} aria-hidden="true" /> Минск, Беларусь
      </figcaption>
    </figure>
  )
}
