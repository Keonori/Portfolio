import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Send, UserPlus, Bot, Target, ArrowRight, Eye } from 'lucide-react'
import { projects, shortViews, type Project, type ProjectTarget } from './content'
import { media, press } from './motion'
import { captureAnalytics, type CaseOpenSource } from './analytics'

const ProjectDetails = lazy(() => import('./ProjectDetails'))

function Preview({ project }: { project: Project }) {
  if (project.funnel) {
    const icons = [Send, UserPlus, Bot, Target]
    return (
      <div className="steps" aria-hidden="true">
        {project.funnel.map((step, i) => {
          const Icon = icons[i] ?? Target
          return <div key={step}><span className="glass"><Icon /></span>{step}</div>
        })}
      </div>
    )
  }
  if (project.id === 'influence') return (
    <div className="influence" aria-hidden="true">
      <img src={media('atlas-reel-cover')} loading="lazy" alt="" />
      <div className="glass">Атлас</div><div className="glass">Zorka.Agency</div><div className="glass">Advy AI</div>
    </div>
  )
  if (project.demo) return <img className="stream" src={media(project.demo.asset)} loading="lazy" alt="" />
  const covers = project.videos?.map(video => video.poster) ??
    ['smm-atlas-story-1','smm-fungi-summer','smm-fungi-sword']
  return <div className="covers" aria-hidden="true">
    {covers.map(asset => <img src={media(asset)} key={asset} loading="lazy" alt="" />)}
  </div>
}

function Showcase({ project, index, open }: { project: Project; index: number; open: () => void }) {
  const marker = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({target: marker, offset: ['start end','start start']})
  const rotate = useTransform(scrollYProgress, [0,.83], [7,0])
  const scale = useTransform(scrollYProgress, [0,.83], [.84,1])
  const lift = useTransform(scrollYProgress, [0,.85], ['16%','0%'])
  return (
    <>
      <div className="marker" id={project.id} ref={marker} />
      <m.article className="showcase" data-case={project.id} style={reduced ? undefined : {rotate,scale}}>
        <div className="scene">
          <m.div className="preview" style={reduced ? undefined : {y:lift}}>
            <Preview project={project} />
          </m.div>
        </div>
        <div className="caption">
          <span>0{index+1} &nbsp; / &nbsp; {project.category}</span>
          {project.id === 'ai-video' && <span className="views"><Eye size={16}/> {shortViews} на одном Short</span>}
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <button type="button" className="project-open" onClick={open} aria-haspopup="dialog"
            onFocus={event => {
              if (event.currentTarget.matches(':focus-visible') && (marker.current?.getBoundingClientRect().top ?? 0) < 0)
                marker.current?.scrollIntoView({behavior: 'instant'})
            }}
            aria-label={'Открыть кейс «'+project.title+'»'}>
            Открыть кейс <ArrowUpRight size={18} />
          </button>
        </div>
      </m.article>
    </>
  )
}

class DetailsBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? (
      <p className="case-loading" role="alert">Кейс не загрузился. Обнови страницу.</p>
    ) : this.props.children
  }
}

function Details({
  project,
  selection,
  previous,
  next,
  navigate,
  close,
}: {
  project: Project
  selection: ProjectTarget
  previous: Project
  next: Project
  navigate: (selection: ProjectTarget) => void
  close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const [playbackTarget, setPlaybackTarget] = useState<HTMLDivElement | null>(null)
  const rotating = project.id === 'influence' || project.id === 'smm'

  useLayoutEffect(() => {
    if (scroll.current) scroll.current.scrollTop = 0
  }, [project.id])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previous
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={'glass detail' + (rotating ? ' detail-rotating' : '')}
      aria-labelledby="modal-title"
      onClose={close}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return
        const rect = e.currentTarget.getBoundingClientRect()
        if (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        )
          e.currentTarget.close()
      }}
    >
      <div className="detail-scroll" ref={scroll}>
        <div className="detail-controls">
          <m.button
            {...press}
            className="glass circle close"
            aria-label="Закрыть кейс"
            onClick={() => ref.current?.close()}
          >
            <X size={20} />
          </m.button>
        </div>
        <m.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="modal-art" data-case={project.id}>
            <div className="preview"><Preview project={project} /></div>
          </div>
          <div className="detail-text">
            <h2 id="modal-title">{project.title}</h2>
            <DetailsBoundary key={project.id}>
              <Suspense
                fallback={<p className="case-loading" role="status">Загружаю кейс…</p>}
              >
                <ProjectDetails
                  project={project}
                  selection={selection}
                  playbackTarget={playbackTarget}
                  scroll={scroll}
                />
              </Suspense>
            </DetailsBoundary>
          </div>
        </m.article>
      </div>
      <nav className="detail-navigation" aria-label="Переключение кейсов">
        <m.button
          {...press}
          type="button"
          className="glass circle"
          aria-label="Предыдущий кейс"
          title={previous.title}
          onClick={() => navigate({ id: previous.id })}
        >
          <ChevronLeft size={19} aria-hidden="true" />
        </m.button>
        <div className="detail-playback" ref={setPlaybackTarget} />
        <m.button
          {...press}
          type="button"
          className="glass circle"
          aria-label="Следующий кейс"
          title={next.title}
          onClick={() => navigate({ id: next.id })}
        >
          <ChevronRight size={19} aria-hidden="true" />
        </m.button>
      </nav>
    </dialog>
  )
}

export function Projects({
  selected,
  onSelect,
}: {
  selected: ProjectTarget | null
  onSelect: (selection: ProjectTarget | null, source: CaseOpenSource) => void
}) {
  const [current, setCurrent] = useState(0)
  const gallery = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const markers = gallery.current?.querySelectorAll('.marker')
    if (!markers) return
    const cards = gallery.current?.querySelectorAll<HTMLElement>('.showcase')
    const update = () => {
      const tops = Array.from(markers, marker => marker.getBoundingClientRect().top / innerHeight)
      let active = 0
      tops.forEach((top, index) => {
        if (top <= .5) active = index
        if (!index) return
        const covered = Math.min(1, Math.max(0, (.78 - top) / .64))
        cards?.[index-1].style.setProperty('--covered', String(covered))
      })
      setCurrent(active)
    }
    update()
    window.addEventListener('scroll', update, {passive: true})
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  const selectedIndex = projects.findIndex((project) => project.id === selected?.id)
  const selectedProject = projects[selectedIndex]
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="directory" data-case={projects[current]?.id}>
        <h2 id="projects-heading">Избранные <br />кейсы<sup>0{projects.length}</sup></h2>
        <select className="case-picker glass" aria-label="Перейти к кейсу" value=""
          onChange={event => document.getElementById(event.target.value)?.scrollIntoView()}>
          <option value="" disabled>Выбрать кейс</option>
          {projects.map(project => <option key={project.id} value={project.id}>{project.title}</option>)}
        </select>
        <nav aria-label="Список кейсов">
          {projects.map((project,index) => (
            <a key={project.id} href={'#'+project.id} aria-current={index===current ? 'step' : undefined}>
              <small>0{index+1}</small>{project.title}<ArrowRight size={17} />
            </a>
          ))}
        </nav>
      </div>
      <div className="reel" ref={gallery}>
        {projects.map((project,index) => (
          <Showcase project={project} key={project.id} index={index}
            open={() => onSelect({id:project.id}, 'projects')} />
        ))}
      </div>
      {selected && selectedProject && (
        <Details
          project={selectedProject}
          selection={selected}
          previous={projects[(selectedIndex - 1 + projects.length) % projects.length]}
          next={projects[(selectedIndex + 1) % projects.length]}
          navigate={(target) => onSelect(target, 'case_navigation')}
          close={() => onSelect(null, 'case_navigation')}
        />
      )}
    </section>
  )
}
