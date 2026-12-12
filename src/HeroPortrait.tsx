import { m, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { ViewportPointer } from './useViewportPointer'
import { media } from './motion'

const tiltSpring = { stiffness: 110, damping: 20 }

export function HeroPortrait({ pointer }: { pointer: ViewportPointer }) {
  const reduced = useReducedMotion()
  const x = useSpring(pointer.directionX, tiltSpring)
  const y = useSpring(pointer.directionY, tiltSpring)
  const photoX = useTransform(x, [-1, 1], [-10, 10])
  const photoY = useTransform(y, [-1, 1], [-6, 6])
  const rotate = useTransform(x, [-1, 1], [6, -6])

  return (
    <div className="portrait-stage">
      <div className="sun" />
      <m.svg className="portrait" viewBox="0 0 500 500" role="img"
        aria-label="Портрет Артура Гутникова"
        style={reduced ? undefined : { x: photoX, y: photoY }}>
        <defs>
          <clipPath id="silhouette">
            <path d="M12 482 Q23 407 106 370 L165 340 Q151 335 146 323 L155 326 Q140 312 143 287 Q84 249 101 164 L94 172 Q100 93 141 75 L123 79 Q148 49 201 46 L191 38 232 40 216 28 Q265 3 322 39 L314 29 Q374 59 387 105 L403 111 392 116 Q429 162 421 213 L433 204 Q445 263 411 299 L421 296 Q396 321 412 345 L402 337 Q414 375 461 392 L500 411 500 452 475 453 452 450 438 455 421 453 393 460 365 458 346 465 318 462 304 467 279 466 255 471 238 469 205 476 174 473 161 478 134 475 115 481 83 478 59 485 37 482Z" />
          </clipPath>
        </defs>
        <image href={media('artur')} width="500" height="500" clipPath="url(#silhouette)" />
      </m.svg>
      <m.svg className="scribble" viewBox="0 0 560 500" fill="none" strokeLinecap="round"
        strokeLinejoin="round" aria-hidden="true" style={reduced ? undefined : { rotate }}>
        <path stroke="currentColor" strokeWidth="3" d="M487 65 C522 129 449 108 475 91 C505 72 513 145 459 151 L470 136 M459 151 L478 156" />
        <path stroke="var(--accent)" strokeWidth="5" d="M68 324 C-96 490 513 407 535 260 C542 234 499 229 482 233" />
        <path stroke="var(--accent)" strokeWidth="2" d="M36 363 C-10 469 476 391 521 286" />
      </m.svg>
      <span className="note">это я!</span>
      <svg className="spark" viewBox="0 0 100 100" aria-hidden="true">
        <path fill="currentColor" d="M50 0 Q54 45 100 50 Q55 54 50 100 Q46 55 0 50 Q45 46 50 0" />
      </svg>
    </div>
  )
}
