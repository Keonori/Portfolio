/// <reference types="vite/client" />
import { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, MotionConfig, m } from 'framer-motion'
import {
  ArrowDown,
  Crosshair,
  Download,
  Eye,
  Globe2,
  MapPin,
  Send,
  Zap,
} from 'lucide-react'
import { contacts } from './content'
import { media, press, spring } from './motion'
import { Contacts, Dock, sections, useContactCopy } from './ContactDock'
import { Projects } from './Projects'
import { Experience, Skills } from './Career'
import './style.css'

const loadMotion = () => import('./features').then((module) => module.default)
const metrics = [
  { icon: Globe2, value: '12', label: 'рынков ЕС' },
  { icon: Eye, value: '50К+', label: 'органических просмотров' },
  { icon: Zap, value: '×3', label: 'быстрее выпуск визуалов' },
]

function useGlassLighting() {
  const page = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = page.current
    if (!root || !matchMedia('(any-hover: hover)').matches) return
    let previous: HTMLElement | null = null
    let frame = 0
    const reset = () => {
      cancelAnimationFrame(frame)
      previous?.removeAttribute('data-lit')
      previous = null
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const { clientX, clientY, target } = event
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const glass =
          target instanceof Element
            ? target.closest<HTMLElement>('.glass')
            : null
        if (previous !== glass) previous?.removeAttribute('data-lit')
        previous = glass
        if (!glass) return
        const rect = glass.getBoundingClientRect()
        glass.style.setProperty('--x', clientX - rect.left + 'px')
        glass.style.setProperty('--y', clientY - rect.top + 'px')
        glass.setAttribute('data-lit', '')
      })
    }
    root.addEventListener('pointermove', move, { passive: true })
    root.addEventListener('pointerleave', reset)
    return () => {
      reset()
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', reset)
    }
  }, [])
  return page
}

function Hero() {
  return (
    <>
      <section id="home" className="hero" aria-labelledby="name">
        <div className="hero-copy">
          <span className="availability">
            <i /> Открыт к предложениям
          </span>
          <h1 id="name">
            Артур
            <br />
            Гутников<span>.</span>
          </h1>
          <p className="profession">
            Content Lead <em>&</em> AI-маркетолог
          </p>
          <p className="intro">
            Веду контент iGaming-продукта на 12 рынках ЕС. Автоматизирую
            видеопродакшн и развиваю сообщества в соцсетях.
          </p>
          <div className="hero-actions">
            <m.a {...press} href="#projects" className="glass action primary">
              Мои проекты <ArrowDown size={16} />
            </m.a>
            <m.a
              {...press}
              href={contacts[0].href}
              target="_blank"
              rel="noreferrer"
              className="glass action"
            >
              <Send size={15} /> Написать мне
            </m.a>
          </div>
        </div>
        <div className="portrait-stage">
          <div className="orbit o1" aria-hidden="true" />
          <div className="orbit o2" aria-hidden="true" />
          <div className="orbit o3" aria-hidden="true" />
          <b className="star star-one" aria-hidden="true">
            ✦
          </b>
          <b className="star star-two" aria-hidden="true">
            ✦
          </b>
          <div className="portrait-frame glass">
            <img
              className="portrait"
              src={media('artur')}
              alt="Портрет Артура Гутникова"
              width="500"
              height="500"
              fetchPriority="high"
            />
            <Crosshair className="sight" size={17} aria-hidden="true" />
          </div>
          <div className="location glass">
            <MapPin size={15} /> Минск, Беларусь
          </div>
        </div>
      </section>
      <dl className="metrics glass">
        {metrics.map(({ icon: Icon, value, label }) => (
          <div className="metric" key={label}>
            <dt>{label}</dt>
            <dd>
              <span className="metric-icon">
                <Icon size={20} />
              </span>
              <strong>{value}</strong>
            </dd>
          </div>
        ))}
      </dl>
    </>
  )
}

function App() {
  const page = useGlassLighting()
  const feedback = useContactCopy()
  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <div ref={page} className="page">
        <div className="ambient" aria-hidden="true" />
        <a className="skip" href="#main">
          К содержанию
        </a>
        <div className="wrap">
          <header className="flex items-center justify-between">
            <m.a {...press} href="#home" className="brand">
              <img
                src={import.meta.env.BASE_URL + 'mark.svg'}
                alt=""
                width="34"
                height="34"
              />
              <strong>Гутников</strong>
              <i />
              Портфолио
            </m.a>
            <nav className="topnav glass" aria-label="Разделы">
              {sections.slice(1, 4).map((s) => (
                <m.a {...press} key={s.id} href={'#' + s.id}>
                  {s.title}
                </m.a>
              ))}
            </nav>
            <m.a
              {...press}
              className="glass header-link"
              href={import.meta.env.BASE_URL + 'artur-gutnikov-cv.pdf'}
              download="Артур_Гутников_CV.pdf"
              aria-label="Скачать резюме в PDF"
            >
              <Download size={15} /> Резюме PDF
            </m.a>
          </header>
          <main id="main">
            <Hero />
            <Projects />
            <Skills />
            <Experience />
            <Contacts copy={feedback.copy} />
          </main>
          <footer>
            <span>Артур Гутников</span>
            <m.a {...press} href="#home">
              Наверх ↑
            </m.a>
          </footer>
        </div>
        <Dock {...feedback} />
      </div>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')!).render(
  <LazyMotion features={loadMotion} strict>
    <App />
  </LazyMotion>,
)
