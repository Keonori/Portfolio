/// <reference types="vite/client" />
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, MotionConfig, m } from 'framer-motion'
import { ArrowDown, Download, Send } from 'lucide-react'
import { contacts, projects, type ProjectTarget } from './content'
import { captureAnalytics, startAnalytics, type CaseOpenSource } from './analytics'
import { press, spring } from './motion'
import { Contacts, Dock, sections, useContactCopy } from './ContactDock'
import { useViewportPointer, type ViewportPointer } from './useViewportPointer'
import { HeroPortrait } from './HeroPortrait'
import { useScrollReveals } from './useScrollReveals'
import { Projects } from './Projects'
import { Experience, Skills } from './Career'
import './style.css'

const loadMotion = () => import('./features').then((module) => module.default)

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

function Hero({ pointer }: { pointer: ViewportPointer }) {
  return (
    <section id="home" className="hero" aria-labelledby="name">
      <div className="hero-copy">
        <span className="availability">
          <i /> Открыт к предложениям <span>Минск, Беларусь</span>
        </span>
        <h1 id="name">
          Артур
          <br />
          Гутников<span>.</span>
        </h1>
        <p className="profession" data-scroll-reveal="block">
          Копирайтер и <em>AI-маркетолог
            <svg viewBox="0 0 220 16" aria-hidden="true">
              <path d="M3 12 Q96 -1 216 5 Q158 5 88 13" />
            </svg>
          </em>
        </p>
        <p className="intro" data-scroll-reveal="block">
          Пишу и локализую тексты, собираю воронки в Telegram и делаю короткие видео с помощью AI.
        </p>
        <div className="hero-actions">
          <m.a {...press} href="#projects" className="glass action primary">
            Смотреть кейсы <ArrowDown size={16} />
          </m.a>
          <m.a
            {...press}
            href={contacts[0].href}
            onClick={() =>
              captureAnalytics('contact_clicked', { contact: contacts[0].id, source: 'hero' })
            }
            target="_blank"
            rel="noreferrer"
            className="glass action"
          >
            <Send size={15} /> Написать в Telegram
          </m.a>
        </div>
      </div>
      <HeroPortrait pointer={pointer} />
    </section>
  )
}

function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectTarget | null>(null)
  const pointer = useViewportPointer()
  const page = useGlassLighting()
  useScrollReveals(page)
  const feedback = useContactCopy()

  function selectProject(target: ProjectTarget | null, source: CaseOpenSource) {
    setSelectedProject(target)
    if (!target) return
    const project = projects.find((item) => item.id === target.id)
    if (project) {
      captureAnalytics('case_opened', {
        case_id: project.id,
        case_title: project.title,
        topic: 'topic' in target ? target.topic : undefined,
        source,
      })
    }
  }

  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <div ref={page} className="page">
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
            </m.a>
            <nav className="topnav" aria-label="Разделы">
              {sections.slice(1).map((s) => (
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
              onClick={() =>
                captureAnalytics('resume_download_clicked', { file_name: 'artur-gutnikov-cv.pdf' })
              }
              aria-label="Скачать резюме в PDF"
            >
              <Download size={15} /> Резюме
            </m.a>
          </header>
          <main id="main">
            <Hero pointer={pointer} />
            <Projects selected={selectedProject} onSelect={selectProject} />
            <Skills dialogOpen={selectedProject !== null} />
            <Experience onOpenProject={(target) => selectProject(target, 'experience')} />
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

startAnalytics()

createRoot(document.getElementById('root')!).render(
  <LazyMotion features={loadMotion} strict>
    <App />
  </LazyMotion>,
)
