import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { m } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { projects, type Project, type ProjectCategory, type ProjectTarget } from './content'
import { media, press } from './motion'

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
  close,
}: {
  project: Project
  selection: ProjectTarget
  close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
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
      className="glass detail"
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
          <DetailsBoundary>
            <Suspense
              fallback={<p className="case-loading" role="status">Загружаю кейс…</p>}
            >
              <ProjectDetails project={project} selection={selection} />
            </Suspense>
          </DetailsBoundary>
        </div>
      </m.article>
    </dialog>
  )
}

export function Projects({
  selected,
  onSelect,
}: {
  selected: ProjectTarget | null
  onSelect: (selection: ProjectTarget | null) => void
}) {
  const [filter, setFilter] = useState<ProjectFilter>('Все')
  const selectedProject = projects.find((project) => project.id === selected?.id)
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
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {filter === f && <i />}
              <span>{f}</span>
            </m.button>
          ))}
        </div>
      </div>
      <div className="project-grid">
        {projects.map(
          (p) =>
            (filter === 'Все' || filter === p.category) && (
              <m.article
                key={p.id}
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
                      onClick={() => onSelect({ id: p.id })}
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
          key={selectedProject.id}
          project={selectedProject}
          selection={selected}
          close={() => onSelect(null)}
        />
      )}
    </section>
  )
}
