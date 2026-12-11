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
import { m } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { projects, type Project, type ProjectCategory, type ProjectTarget } from './content'
import { media, press } from './motion'
import { captureAnalytics, type CaseOpenSource } from './analytics'

const ProjectDetails = lazy(() => import('./ProjectDetails'))

type ProjectFilter = 'Все' | ProjectCategory
const categories: ProjectFilter[] = [
  'Все',
  ...new Set(projects.map((project) => project.category)),
]

function ProjectArt({ index, eager = false }: { index: number; eager?: boolean }) {
  const art = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(
    eager || typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    if (visible || !art.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { rootMargin: '64px' },
    )
    observer.observe(art.current)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div ref={art} className={'art art-' + index} aria-hidden="true">
      <i className="art-grid" />
      <i className="art-ring" />
      <i className="art-ring second" />
      {visible && (
        <img
          src={media('case-' + index)}
          decoding="async"
          width="660"
          height="480"
          alt=""
        />
      )}
    </div>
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
          <div className="modal-art">
            <ProjectArt index={project.art} eager />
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
  const [filter, setFilter] = useState<ProjectFilter>('Все')
  const grid = useRef<HTMLDivElement>(null)
  const seen = useRef(new Set<string>())
  const selectedIndex = projects.findIndex((project) => project.id === selected?.id)
  const selectedProject = projects[selectedIndex]

  useLayoutEffect(() => {
    if (!grid.current || typeof IntersectionObserver === 'undefined') return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement) || !target.dataset.projectId) continue
        seen.current.add(target.dataset.projectId)
        observer.unobserve(target)
        if (!preference.matches) target.setAttribute('data-entering', '')
      }
    })

    for (const card of grid.current.querySelectorAll<HTMLElement>('[data-project-id]')) {
      const id = card.dataset.projectId
      if (!id || seen.current.has(id)) continue
      const { top } = card.getBoundingClientRect()
      if (top < document.documentElement.clientHeight) {
        seen.current.add(id)
      } else {
        observer.observe(card)
      }
    }
    return () => observer.disconnect()
  }, [filter])

  return (
    <section
      id="projects"
      className="block-section"
      aria-labelledby="projects-heading"
    >
      <div className="section-head">
        <h2 id="projects-heading">
          Избранные кейсы<span>.</span>
        </h2>
        <div className="switch glass" role="group" aria-label="Фильтр кейсов">
          {categories.map((f) => (
            <m.button
              {...press}
              key={f}
              onClick={() => {
                if (f === filter) return
                setFilter(f)
                captureAnalytics('project_filter_changed', { filter: f })
              }}
              aria-pressed={filter === f}
            >
              {filter === f && <i />}
              <span>{f}</span>
            </m.button>
          ))}
        </div>
      </div>
      <div ref={grid} className="project-grid">
        {projects.map(
          (p) =>
            (filter === 'Все' || filter === p.category) && (
              <m.article
                key={p.id}
                data-project-id={p.id}
                onAnimationEnd={(event) => {
                  if (event.animationName === 'project-enter' && event.target === event.currentTarget) {
                    event.currentTarget.removeAttribute('data-entering')
                  }
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                className={'project glass card-' + p.art}
              >
                <ProjectArt index={p.art} />
                <div className="project-top">
                  <span className="category">{p.category}</span>
                  <span className="corner" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <div className="project-copy">
                  <h3>
                    <button
                      className="project-open"
                      onClick={() => onSelect({ id: p.id }, 'projects')}
                      aria-haspopup="dialog"
                    >
                      {p.title}
                    </button>
                  </h3>
                  <p>{p.summary}</p>
                  <small>{p.evidence}</small>
                </div>
              </m.article>
            ),
        )}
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
