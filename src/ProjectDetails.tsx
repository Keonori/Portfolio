import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { ArrowRight, ArrowUpRight, FileText, Play, Table2 } from 'lucide-react'
import type {
  InfluenceTopic,
  Project,
  ProjectFact,
  ProjectImage,
  ProjectTarget,
  ProjectVideo,
} from './content'
import { CasePlayback, projectDuration } from './Autoplay'
import { CaseTabs } from './CaseTabs'
import { atlasReelPoster } from './content'
import { media } from './motion'
import { Smm } from './Smm'

const influenceTabs = [
  { id: 'atlas', label: 'Атлас' },
  { id: 'zorka', label: 'Zorka.Agency' },
  { id: 'advy', label: 'Advy AI' },
] as const

const influenceCases: Record<InfluenceTopic, { title: string; details: ProjectFact[] }> = {
  atlas: {
    title: 'Атлас × ludasmokot',
    details: [{ title: 'Мой вклад', text: 'Курировал интеграцию «Атласа» с ludasmokot в Instagram.' }],
  },
  zorka: {
    title: 'Игровые кампании Zorka.Agency',
    details: [
      {
        title: 'Медиапланы',
        text: 'На позиции trainee собирал медиапланы для MONOPOLY GO! и PUBG Mobile. Сравнивал площадки, форматы и аудиторию авторов.',
      },
      {
        title: 'Подбор авторов',
        text: 'Искал блогеров для коллаборации Mobile Legends: Bang Bang × «Магическая битва». В работе с авторами согласовывал условия и проверял выполнение ТЗ.',
      },
      {
        title: 'Локализация брифов',
        text: 'Адаптировал брифы для русскоязычных авторов, в том числе презентацию Dragonheir: Silent Gods для интеграции на YouTube.',
      },
    ],
  },
  advy: {
    title: 'Advy AI',
    details: [
      {
        title: 'Подбор и медиапланы',
        text: 'Подбирал блогеров для проектов в медицине, FMCG и напитках в России, Беларуси, Казахстане и Узбекистане.',
      },
      {
        title: 'Сопровождение интеграций',
        text: 'Вёл переговоры с авторами, согласовывал условия, готовил ТЗ и контролировал креативы и сроки публикаций.',
      },
    ],
  },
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
        loading="lazy"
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
  const playerFrame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    playerFrame.current?.focus({ preventScroll: true })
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
              <div
                className="case-video-frame"
                ref={activeVideo === youtubeId ? playerFrame : undefined}
                tabIndex={activeVideo === youtubeId ? -1 : undefined}
                role={activeVideo === youtubeId ? 'group' : undefined}
                aria-label={activeVideo === youtubeId ? 'Плеер YouTube' : undefined}
              >
                {activeVideo === youtubeId ? (
                  <iframe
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

function CaseFacts({ items }: { items: ProjectFact[] }) {
  return (
    <dl className="case-details">
      {items.map(({ title, text }) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  )
}

function Influence({
  initialTopic,
  playbackTarget,
}: {
  initialTopic?: InfluenceTopic
  playbackTarget: HTMLDivElement | null
}) {
  const [{ topic, step }, setSlide] = useState({
    topic: initialTopic ?? 'atlas',
    step: 0,
  })
  const { title, details } = influenceCases[topic]

  function showTopic(next: InfluenceTopic) {
    setSlide((current) => ({ topic: next, step: current.step + 1 }))
  }

  function advance() {
    const index = influenceTabs.findIndex((tab) => tab.id === topic)
    showTopic(influenceTabs[(index + 1) % influenceTabs.length].id)
  }

  return (
    <>
      <CaseTabs caseId="influence" label="Инфлюенсер-кейсы" options={influenceTabs} active={topic} onChange={showTopic} />
      <section className="case-panel" aria-labelledby="influence-topic-heading">
        <h3 id="influence-topic-heading">{title}</h3>
        <CaseFacts items={details} />
        {topic === 'zorka' && <ZorkaSamples />}
        {topic === 'atlas' && (
          <div className="case-reel case-video-frame">
            <a
              className="case-video-play"
              href="https://www.instagram.com/reel/DI0of5SIzoZ/"
              target="_blank"
              rel="noreferrer"
            >
              <VideoPoster asset={atlasReelPoster.asset}>
                Смотреть Reel <ArrowUpRight size={16} aria-hidden="true" />
              </VideoPoster>
            </a>
          </div>
        )}
      </section>
      <CasePlayback
        target={playbackTarget}
        step={step}
        duration={projectDuration}
        onAdvance={advance}
      />
    </>
  )
}

export default function ProjectDetails({
  project,
  selection,
  playbackTarget,
  scroll,
}: {
  project: Project
  selection: ProjectTarget
  playbackTarget: HTMLDivElement | null
  scroll: RefObject<HTMLDivElement | null>
}) {
  if (selection.id === 'influence') {
    return (
      <Influence
        initialTopic={'topic' in selection ? selection.topic : undefined}
        playbackTarget={playbackTarget}
      />
    )
  }
  if (selection.id === 'smm') {
    return (
      <Smm
        initialTopic={'topic' in selection ? selection.topic : undefined}
        playbackTarget={playbackTarget}
        scroll={scroll}
      />
    )
  }

  return (
    <>
      {project.details && <CaseFacts items={project.details} />}
      {project.funnel && (
        <ol className="funnel-flow" aria-label="Схема Telegram-воронки" role="list">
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
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      )}
      {project.videos && <CaseVideos videos={project.videos} />}
    </>
  )
}

