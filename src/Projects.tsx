import {
  Component,
  lazy,
  Suspense,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { m } from 'framer-motion'
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import {
  projects,
  shortViews,
  type Project,
  type ProjectCategory,
  type ProjectTarget,
  type ProjectVideo,
} from './content'
import { press } from './motion'
import { captureAnalytics, type CaseOpenSource } from './analytics'
import { ProjectArtwork, ProjectStill, shortPoster } from './ProjectArtwork'
import { ReelSequence } from './ReelSequence'

const ProjectDetails = lazy(() => import('./ProjectDetails'))

type ProjectFilter = 'Все' | ProjectCategory
const categories: ProjectFilter[] = [
  'Все',
  ...new Set(projects.map((project) => project.category)),
]

type OpenCase = (project: Project) => void

function CaseLink({ project, onOpen }: { project: Project; onOpen: OpenCase }) {
  return (
    <button
      type="button"
      className="case-link"
      aria-label={`Открыть кейс «${project.title}»`}
      aria-haspopup="dialog"
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true })
        onOpen(project)
      }}
    >
      Открыть кейс <ArrowUpRight size={16} aria-hidden="true" />
    </button>
  )
}

function ProjectLead({ project }: { project: Project }) {
  return (
    <div className="project-copy">
      <span className="category">{project.category}</span>
      <h3 id={`case-${project.id}`}>{project.title}</h3>
      <p>{project.summary}</p>
    </div>
  )
}

function FeaturedReel({
  project,
  video,
  onOpen,
}: {
  project: Project
  video: ProjectVideo
  onOpen: OpenCase
}) {
  const poster = shortPoster(video.poster)
  return (
    <article className="featured-reel" aria-labelledby={`case-${project.id}`}>
      <div className="wrap">
        <div className="reel-intro">
          <ProjectLead project={project} />
          <figure className="reel-cover">
            <div className="reel-cover-window">
              <ProjectStill image={poster} />
            </div>
            <figcaption>Постер YouTube Short</figcaption>
          </figure>
          <div className="reel-result">
            <p className="reel-views">
              <strong>{shortViews}</strong>{' '}
              <span>просмотров у одного YouTube Short</span>
            </p>
            <a
              className="action primary"
              href={`https://www.youtube.com/shorts/${video.youtubeId}`}
              target="_blank"
              rel="noreferrer"
            >
              <Play size={16} aria-hidden="true" /> Смотреть Short
            </a>
            <CaseLink project={project} onOpen={onOpen} />
          </div>
        </div>
        <ReelSequence poster={poster} brief={project.details?.[0]?.text ?? project.summary} />
      </div>
    </article>
  )
}

function FunnelProject({
  project,
  steps,
  onOpen,
}: {
  project: Project
  steps: string[]
  onOpen: OpenCase
}) {
  return (
    <article className="funnel-project" aria-labelledby={`case-${project.id}`}>
      <div className="wrap funnel-layout">
        <div className="project-description">
          <ProjectLead project={project} />
          <p className="project-evidence">{project.evidence}</p>
          <CaseLink project={project} onOpen={onOpen} />
        </div>
        <figure className="funnel-preview">
          <figcaption>Схема Telegram-воронки</figcaption>
          <ol role="list">
            {steps.map((step, index) => (
              <li key={step}>
                {index > 0 && <ArrowDown size={16} aria-hidden="true" />}
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </article>
  )
}

function GalleryProject({ project, onOpen }: { project: Project; onOpen: OpenCase }) {
  return (
    <article
      className={`gallery-project project-${project.id}`}
      aria-labelledby={`case-${project.id}`}
    >
      <div className="gallery-art">
        <ProjectArtwork project={project} />
      </div>
      <div className="project-description">
        <ProjectLead project={project} />
        <p className="project-evidence">{project.evidence}</p>
        <CaseLink project={project} onOpen={onOpen} />
      </div>
    </article>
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
  const closeButton = useRef<HTMLButtonElement>(null)
  const [playbackTarget, setPlaybackTarget] = useState<HTMLDivElement | null>(null)
  const rotating = project.id === 'influence' || project.id === 'smm'
  const hasArtwork = !project.funnel?.length

  useLayoutEffect(() => {
    if (scroll.current) scroll.current.scrollTop = 0
  }, [project.id])

  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const opener = document.activeElement
    dialog.showModal()
    closeButton.current?.focus({ preventScroll: true })
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true })
      }
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={'glass detail' + (rotating ? ' detail-rotating' : '')}
      aria-labelledby="modal-title"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return
        const rect = e.currentTarget.getBoundingClientRect()
        if (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        )
          close()
      }}
    >
      <div className="detail-scroll" ref={scroll}>
        <div className="detail-controls">
          <m.button
            {...press}
            ref={closeButton}
            type="button"
            className="glass circle close"
            aria-label="Закрыть кейс"
            onClick={close}
          >
            <X size={20} />
          </m.button>
        </div>
        <m.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          {hasArtwork && (
            <div className={`modal-art project-${project.id}`}>
              <ProjectArtwork project={project} />
            </div>
          )}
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
  const [filter, setFilter] = useState<ProjectFilter>('Все')
  const selectedIndex = projects.findIndex((project) => project.id === selected?.id)
  const selectedProject = projects[selectedIndex]
  const visible = projects.filter((project) => filter === 'Все' || filter === project.category)
  const featured = visible.find((project) => project.id === 'ai-video')
  const video = featured?.videos?.[0]
  const funnel = visible.find((project) => project.id === 'telegram-funnels')
  const gallery = visible.filter((project) =>
    (!video || project !== featured) && (!funnel?.funnel?.length || project !== funnel),
  )
  const openProject: OpenCase = (project) => onSelect({ id: project.id }, 'projects')

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="projects"
      data-filter={filter}
      aria-labelledby="projects-heading"
    >
      <div className="projects-header">
        <div className="wrap section-head">
          <h2 id="projects-heading">
            Избранные кейсы<span>.</span>
          </h2>
          <div className="switch" role="group" aria-label="Фильтр кейсов">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => {
                  if (category === filter) return
                  setFilter(category)
                  captureAnalytics('project_filter_changed', { filter: category })
                }}
                aria-pressed={filter === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
      {featured && video && <FeaturedReel project={featured} video={video} onOpen={openProject} />}
      {funnel?.funnel?.length ? (
        <FunnelProject project={funnel} steps={funnel.funnel} onOpen={openProject} />
      ) : null}
      {gallery.length > 0 && (
        <div className="wrap project-gallery">
          {gallery.map((project) => <GalleryProject key={project.id} project={project} onOpen={openProject} />)}
        </div>
      )}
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
