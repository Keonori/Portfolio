/// <reference types="vite/client" />
import { useCallback, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, MotionConfig, m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Download, Send, MapPin, Pause, Play, ChevronDown } from 'lucide-react'
import { contacts, projects, type ProjectTarget } from './content'
import { captureAnalytics, startAnalytics, type CaseOpenSource } from './analytics'
import { press, spring } from './motion'
import { Contacts, Dock, sections, useContactCopy } from './ContactDock'
import { CursorEffects } from './CursorEffects'
import { Crystal } from './Crystal'
import { Projects } from './Projects'
import { Experience, Skills } from './Career'
import './style.css'

const loadMotion = () => import('./features').then((module) => module.default)

function Hero() {
  const reduced = useReducedMotion()
  const touch = matchMedia('(pointer: coarse)').matches
  const [paused, setPaused] = useState(false)
  const [available, setAvailable] = useState(true)
  const unavailable = useCallback(() => setAvailable(false), [])
  const hero = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0,.8], [1,.62])
  const opacity = useTransform(scrollYProgress, [0,.55], [1,0])
  const y = useTransform(scrollYProgress, [0,1], ['0%', '55%'])
  return (
    <section id="home" ref={hero} className="hero" aria-labelledby="name">
      <m.div className="sky" style={reduced || paused || !available || touch ? undefined : {y}}>
        {available && <Crystal touch={touch} paused={paused || !!reduced} unavailable={unavailable} />}
      </m.div>
      <m.div className="hero-copy" style={reduced || touch ? undefined : {scale,opacity}}>
        <div className="portrait glass">
          <img src={import.meta.env.BASE_URL+'media/artur.webp'} alt="Артур Гутников" />
          <i />
        </div>
        <h1 id="name">Артур Гутников</h1>
        <p>Копирайтер и AI-маркетолог</p>
        <div className="hero-actions">
          <m.a {...press} href="#projects" className="action primary">
            Смотреть кейсы <ArrowDown size={17} />
          </m.a>
          <m.a {...press} href={contacts[0].href} target="_blank" rel="noreferrer"
            onClick={() => captureAnalytics('contact_clicked', {contact: contacts[0].id, source: 'hero'})}
            className="action glass">
            <Send size={17} /> Telegram
          </m.a>
        </div>
      </m.div>
      <div className="hero-base">
        <span><MapPin size={15}/> Минск, Беларусь</span>
        <a href="#projects" aria-label="Перейти к кейсам"><ChevronDown /></a>
        {available && !reduced && <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14}/> : <Pause size={14}/>}
          {paused ? 'Включить 3D' : 'Выключить 3D'}
        </button>}
      </div>
    </section>
  )
}

function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectTarget | null>(null)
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
      <div className="page">
        <a className="skip" href="#main">
          К содержанию
        </a>
        <div className="wrap">
          <header className="flex items-center justify-between">
            <m.a {...press} href="#home" aria-label="На главную" className="brand">
              <img
                src={import.meta.env.BASE_URL + 'mark.svg'}
                alt=""
                width="44"
                height="34"
              />
              <span className="status"><i />Открыт к предложениям</span>
            </m.a>
            <nav className="topnav glass" aria-label="Разделы">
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
            <Hero />
            <Projects selected={selectedProject} onSelect={selectProject} />
            <div className="profile">
              <Skills dialogOpen={selectedProject !== null} />
              <Experience onOpenProject={(target) => selectProject(target, 'experience')} />
            </div>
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
        <CursorEffects />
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
