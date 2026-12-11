/// <reference types="vite/client" />
import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, MotionConfig, m, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Send } from 'lucide-react'
import { contacts, projects, shortViews, type ProjectTarget } from './content'
import { captureAnalytics, startAnalytics, type CaseOpenSource } from './analytics'
import { press, spring } from './motion'
import { Contacts, Dock, sections, useContactCopy } from './ContactDock'
import { useMediaQuery } from './useMediaQuery'
import { HeroPortrait } from './HeroPortrait'
import { Projects } from './Projects'
import { Experience, Skills } from './Career'
import './style.css'

const loadMotion = () => import('./features').then((module) => module.default)

function scrollToAnchor(event: MouseEvent<HTMLDivElement>) {
  if (
    event.defaultPrevented || event.button !== 0 ||
    event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
  ) return
  if (!(event.target instanceof Element)) return

  const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]:not(.skip)')
  if (!link?.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const target = document.getElementById(link.hash.slice(1))
  if (!target) return

  event.preventDefault()
  if (location.hash !== link.hash) history.pushState(null, '', link.hash)
  target.focus({ preventScroll: true })
  target.scrollIntoView({ behavior: 'smooth' })
}

function Hero() {
  const stage = useRef<HTMLElement>(null)
  const depth = useMediaQuery('(min-width: 760px) and (prefers-reduced-motion: no-preference)')
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end start'] })
  const lightY = useTransform(scrollYProgress, [0, 1], [0, 18])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -58])

  return (
    <section ref={stage} className="hero" aria-labelledby="name">
      <m.div
        className="hero-light"
        style={depth ? { y: lightY } : undefined}
        aria-hidden="true"
      />
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <span className="availability">
            <i aria-hidden="true" /> Открыт к предложениям
          </span>
          <h1 id="name">
            Артур
            <br />
            Гутников<span>.</span>
          </h1>
          <p className="profession">
            Копирайтер и AI-маркетолог
          </p>
          <p className="intro">
            Пишу и локализую контент. Работаю с Telegram-воронками,
            автоматизирую рутину и делаю короткие видео.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="action primary">
              Смотреть кейсы <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href={contacts[0].href}
              onClick={() =>
                captureAnalytics('contact_clicked', { contact: contacts[0].id, source: 'hero' })
              }
              target="_blank"
              rel="noreferrer"
              className="action"
            >
              <Send size={15} aria-hidden="true" /> Написать в Telegram
            </a>
          </div>
          <p className="metric">
            <strong>{shortViews}</strong>{' '}
            <span>просмотров у одного YouTube Short</span>
          </p>
        </div>
        <HeroPortrait travel={depth ? portraitY : undefined} />
      </div>
    </section>
  )
}

function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectTarget | null>(null)
  const feedback = useContactCopy()

  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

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
      <div className="page" onClick={scrollToAnchor}>
        <a className="skip" href="#main">
          К содержанию
        </a>
        <header id="home" className="site-header wrap" tabIndex={-1}>
          <a href="#home" className="brand">
            <strong>Гутников</strong>
            <span>Портфолио</span>
          </a>
          <nav className="topnav" aria-label="Разделы">
            {sections.slice(1).map((section) => (
              <a key={section.id} href={'#' + section.id}>
                {section.title}
              </a>
            ))}
          </nav>
          <a
            className="header-link"
            href={import.meta.env.BASE_URL + 'artur-gutnikov-cv.pdf'}
            download="Артур_Гутников_CV.pdf"
            onClick={() =>
              captureAnalytics('resume_download_clicked', { file_name: 'artur-gutnikov-cv.pdf' })
            }
            aria-label="Скачать резюме в PDF"
          >
            <Download size={15} aria-hidden="true" /> Резюме PDF
          </a>
        </header>
        <main id="main" tabIndex={-1}>
          <Hero />
          <Projects selected={selectedProject} onSelect={selectProject} />
          <div className="wrap career">
            <Skills dialogOpen={selectedProject !== null} />
            <Experience onOpenProject={(target) => selectProject(target, 'experience')} />
            <Contacts copy={feedback.copy} />
          </div>
        </main>
        <footer className="wrap">
          <span>Артур Гутников</span>
          <m.a {...press} href="#home">
            Наверх <ArrowUpRight size={14} aria-hidden="true" />
          </m.a>
        </footer>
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
