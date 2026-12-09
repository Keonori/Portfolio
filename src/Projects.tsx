import { useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { projects, type ProjectCategory } from './content'
import { media, press } from './motion'

const categories: ('Все' | ProjectCategory)[] = [
  'Все',
  'Контент',
  'AI',
  'Influence',
]

function ProjectArt({ index }: { index: number }) {
  return (
    <div className={'art art-' + index} aria-hidden="true">
      <i className="art-grid" />
      <i className="art-ring" />
      <i className="art-ring second" />
      <img
        src={media('case-' + index)}
        loading="lazy"
        decoding="async"
        width="660"
        height="480"
        alt=""
      />
    </div>
  )
}

function Details({ index, close }: { index: number; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const project = projects[index]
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
      <m.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="modal-art">
          <ProjectArt index={index} />
        </div>
        <m.button
          {...press}
          className="glass circle close"
          aria-label="Закрыть кейс"
          onClick={() => ref.current?.close()}
        >
          <X size={20} />
        </m.button>
        <div className="detail-text">
          <span className="micro">{project.brand}</span>
          <h2 id="modal-title">{project.title}</h2>
          <p className="role">
            {project.role} · {project.date}
          </p>
          {project.details.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="tags">
            {project.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {project.url && (
            <m.a
              {...press}
              className="glass action"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              Сайт компании <ArrowUpRight size={16} />
            </m.a>
          )}
        </div>
      </m.article>
    </dialog>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('Все')
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <section
      id="projects"
      className="block-section"
      aria-labelledby="projects-heading"
    >
      <div className="section-head">
        <h2 id="projects-heading">
          Избранные проекты<span>.</span>
        </h2>
        <div className="switch glass" role="group" aria-label="Фильтр проектов">
          {categories.map((f) => (
            <m.button
              {...press}
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {filter === f && <m.i layoutId="filter" />}
              <span>{f}</span>
            </m.button>
          ))}
        </div>
      </div>
      <div className="project-grid">
        {projects.map(
          (p, i) =>
            (filter === 'Все' || filter === p.category) && (
              <m.article
                key={p.title}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                className={'project glass card-' + i}
              >
                <ProjectArt index={i} />
                <div className="project-top">
                  <span className="category">{p.label}</span>
                  <span className="corner">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <div className="project-copy">
                  <span className="micro">{p.brand}</span>
                  <h3>
                    <button
                      className="project-open"
                      onClick={() => setSelected(i)}
                      aria-haspopup="dialog"
                    >
                      {p.title}
                    </button>
                  </h3>
                  <p>{p.summary}</p>
                  <small>{p.metric}</small>
                </div>
              </m.article>
            ),
        )}
      </div>
      {selected !== null && (
        <Details index={selected} close={() => setSelected(null)} />
      )}
    </section>
  )
}
