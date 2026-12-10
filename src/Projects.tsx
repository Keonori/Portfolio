import { useEffect, useRef, useState, type ReactNode } from 'react'
import { m } from 'framer-motion'
import { ArrowRight, ArrowUpRight, FileText, Play, Table2, X } from 'lucide-react'
import {
  projects,
  type Project,
  type ProjectCategory,
  type ProjectId,
  type ProjectImage,
  type ProjectVideo,
} from './content'
import { media, press } from './motion'

type ProjectFilter = 'Все' | ProjectCategory
const categories: ProjectFilter[] = [
  'Все',
  ...new Set(projects.map((project) => project.category)),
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

function CaseImage({
  image,
  className,
}: {
  image: ProjectImage
  className: string
}) {
  const { asset, width, height, alt, caption } = image
  return (
    <figure className={'case-image ' + className}>
      <img
        src={media(asset)}
        width={width}
        height={height}
        alt={alt}
        decoding="async"
      />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function VideoPoster({ asset, children }: { asset: string; children: ReactNode }) {
  return (
    <>
      <img
        className="case-video-poster"
        src={media(asset)}
        width="360"
        height="640"
        loading="lazy"
        decoding="async"
        alt=""
      />
      <span className="case-video-action glass">{children}</span>
    </>
  )
}

function CaseVideos({ videos }: { videos: ProjectVideo[] }) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null)
  const player = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    player.current?.focus({ preventScroll: true })
  }, [activeVideo])

  return (
    <section className="case-videos" aria-labelledby="case-videos-heading">
      <h3 id="case-videos-heading">Примеры видео</h3>
      <div className="case-video-grid">
        {videos.map(({ youtubeId, title, poster, proof }) => (
          <div
            className={'case-video-slot' + (proof ? ' case-video-featured' : '')}
            key={youtubeId}
          >
            <figure className="case-video">
              <figcaption>{title}</figcaption>
              <div className="case-video-frame">
                {activeVideo === youtubeId ? (
                  <iframe
                    ref={player}
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&playsinline=1`}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <button
                    type="button"
                    className="case-video-play"
                    aria-label={`Смотреть «${title}»`}
                    onClick={() => setActiveVideo(youtubeId)}
                  >
                    <VideoPoster asset={poster}>
                      <Play size={16} aria-hidden="true" /> Смотреть
                    </VideoPoster>
                  </button>
                )}
              </div>
              <a
                href={`https://www.youtube.com/shorts/${youtubeId}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`Открыть «${title}» на YouTube`}
              >
                Открыть на YouTube <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </figure>
            {proof && <CaseImage image={proof} className="case-video-proof" />}
          </div>
        ))}
      </div>
    </section>
  )
}

function ZorkaSamples() {
  return (
    <section className="case-samples" aria-labelledby="zorka-samples-heading">
      <h3 id="zorka-samples-heading">Примеры материалов</h3>
      <figure className="case-sample glass">
        <figcaption className="sample-heading">
          <Table2 size={21} aria-hidden="true" />
          <div>
            <span>Структура медиаплана</span>
            <strong>MONOPOLY GO!</strong>
          </div>
        </figcaption>
        <table className="sample-table" aria-label="Площадки и форматы для MONOPOLY GO!">
          <thead>
            <tr>
              <th scope="col">Площадка</th>
              <th scope="col">Формат</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">YouTube</th>
              <td>Интеграция в видео</td>
            </tr>
            <tr>
              <th scope="row">Instagram</th>
              <td>Сторис</td>
            </tr>
            <tr>
              <th scope="row">Twitch</th>
              <td>Стрим с чат-ботом и баннером</td>
            </tr>
          </tbody>
        </table>
        <p>Сравнивал географию и состав аудитории, вовлечённость, прогноз просмотров и CPM.</p>
      </figure>
      <figure className="case-sample glass">
        <figcaption className="sample-heading">
          <FileText size={21} aria-hidden="true" />
          <div>
            <span>Структура брифа на русском</span>
            <strong>Dragonheir: Silent Gods</strong>
          </div>
        </figcaption>
        <dl className="sample-brief">
          <div>
            <dt>Формат</dt>
            <dd>Как встроить интеграцию в ролик и показать геймплей.</dd>
          </div>
          <div>
            <dt>Тезисы</dt>
            <dd>Особенности игры и призыв к действию в стиле автора.</dd>
          </div>
          <div>
            <dt>Согласование</dt>
            <dd>Черновик интеграции на проверку до публикации.</dd>
          </div>
        </dl>
      </figure>
    </section>
  )
}

function Details({ project, close }: { project: Project; close: () => void }) {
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
          <ProjectArt index={project.art} />
        </div>
        <div className="detail-text">
          <h2 id="modal-title">{project.title}</h2>
          <dl className="case-details">
            {project.details.map(({ title, text }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          {project.id === 'zorka-campaigns' && <ZorkaSamples />}
          {project.funnel && (
            <ol
              className="funnel-flow"
              aria-label="Схема Telegram-воронки"
              role="list"
            >
              {project.funnel.map((step, index) => (
                <li key={step}>
                  {index > 0 && <ArrowRight size={14} aria-hidden="true" />}
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          )}
          {project.demo && <CaseImage image={project.demo} className="case-demo" />}
          {project.tags && (
            <div className="tags">
              {project.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          )}
          {project.videos && <CaseVideos videos={project.videos} />}
          {project.link && (
            <div className="case-reel case-video-frame">
              <a
                className="case-video-play"
                href={project.link.href}
                target="_blank"
                rel="noreferrer"
              >
                <VideoPoster asset={project.link.poster}>
                  {project.link.label} <ArrowUpRight size={16} aria-hidden="true" />
                </VideoPoster>
              </a>
            </div>
          )}
        </div>
      </m.article>
    </dialog>
  )
}

export function Projects({
  selected,
  onSelect,
}: {
  selected: ProjectId | null
  onSelect: (id: ProjectId | null) => void
}) {
  const [filter, setFilter] = useState<ProjectFilter>('Все')
  const selectedProject = projects.find((project) => project.id === selected)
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
              {filter === f && <m.i layoutId="filter" />}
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
                      onClick={() => onSelect(p.id)}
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
      {selectedProject && (
        <Details
          key={selectedProject.id}
          project={selectedProject}
          close={() => onSelect(null)}
        />
      )}
    </section>
  )
}
