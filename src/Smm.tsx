import { useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { attachmentDuration, CasePlayback, projectDuration } from './Autoplay'
import { CaseTabs } from './CaseTabs'
import type { ProjectImage, SmmTopic } from './content'
import { media } from './motion'

type Publication = ProjectImage & { link?: { href: string; label: string } }
type SmmProject = {
  title: string
  description: string
  materials?: Publication[]
}

const smmTabs = [
  { id: 'atlas', label: 'Атлас' },
  { id: 'fungi', label: 'FUNGI Studio' },
  { id: 'brawlhalla', label: 'Brawlhalla RU' },
  { id: 'skybreakers', label: 'SkyBreakers.io' },
] as const

const smmProjects: Record<SmmTopic, SmmProject> = {
  atlas: {
    title: '«Атлас»',
    description: 'Вёл Instagram и Telegram, составлял контент-планы, готовил визуалы в Figma и снимал короткие видео. Работал над контентом для YouTube и сводил охваты и реакции в отчётах.',
    materials: [
      {
        asset: 'smm-atlas-route',
        width: 528,
        height: 660,
        alt: 'Автобус «Атлас» на фоне иллюстрации Санкт-Петербурга',
        caption: 'Анонс нового маршрута до Санкт-Петербурга',
        link: { href: 'https://www.instagram.com/p/DHLRezytPmQ/', label: 'Открыть пост' },
      },
      {
        asset: 'smm-atlas-story-1',
        width: 338,
        height: 600,
        alt: 'Капибары с чашками обсуждают комфорт поездки на автобусе',
        caption: 'Сторис о поездке, часть 1',
      },
      {
        asset: 'smm-atlas-story-2',
        width: 338,
        height: 600,
        alt: 'Капибара с телефоном и призывом бронировать билеты в «Атласе»',
        caption: 'Сторис о поездке, часть 2',
      },
    ],
  },
  fungi: {
    title: 'FUNGI Studio',
    description: 'Вёл Instagram, Telegram, TikTok и VK школы 2D/3D-графики и геймдева. Писал экспертные посты и анонсы курсов, готовил материалы вместе с преподавателями и художниками.',
    materials: [
      {
        asset: 'smm-fungi-summer',
        width: 600,
        height: 600,
        alt: 'Оранжевая карточка летней акции с иллюстрацией персонажа',
        caption: 'Летняя акция FUNGI Studio',
        link: { href: 'https://www.instagram.com/p/CtBnH7kIGks/', label: 'Открыть пост' },
      },
      {
        asset: 'smm-fungi-sword',
        width: 600,
        height: 600,
        alt: 'Карточка урока по обрисовке 3D-модели с иллюстрацией меча',
        caption: 'Учебный пост «Рисуем меч при помощи 3D-модели»',
        link: {
          href: 'https://www.instagram.com/p/CuZh8H6MVNb/?img_index=1',
          label: 'Открыть пост',
        },
      },
    ],
  },
  brawlhalla: {
    title: 'Brawlhalla RU',
    description: 'Ещё в школе создал русскоязычное сообщество Brawlhalla, объединял игроков в VK и Discord и переводил патчноуты. С этого начался мой путь в SMM.',
    materials: [
      {
        asset: 'smm-brawlhalla-patch',
        width: 720,
        height: 405,
        alt: 'Обложка обновления Brawlhalla с Черепашками-ниндзя',
        caption: 'Перевод патчноута Brawlhalla 5.08',
        link: {
          href: 'https://vk.ru/@-45408804-brawlhalla-patch-508?subtype=primary',
          label: 'Читать перевод в VK',
        },
      },
    ],
  },
  skybreakers: {
    title: 'SkyBreakers.io',
    description: 'В AltWolf вёл русско- и англоязычные сообщества игры в Discord и Telegram. Составлял контент-планы, писал патчноуты и гайды, передавал отзывы разработчикам.',
  },
}

function Publications({
  materials,
  index,
  onStep,
  gallery,
}: {
  materials: Publication[]
  index: number
  onStep: (offset: number) => void
  gallery: RefObject<HTMLElement | null>
}) {
  const publication = materials[index]
  if (!publication) return null

  return (
    <section ref={gallery} className="smm-gallery" aria-label="Примеры публикаций">
      {materials.length > 1 && (
        <div className="smm-gallery-controls">
          <button
            className="glass circle"
            type="button"
            aria-label="Предыдущий пример"
            onClick={() => onStep(-1)}
          >
            <ChevronLeft size={17} aria-hidden="true" />
          </button>
          <output>{index + 1} из {materials.length}</output>
          <button
            className="glass circle"
            type="button"
            aria-label="Следующий пример"
            onClick={() => onStep(1)}
          >
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        </div>
      )}
      <figure className="smm-publication">
        <img
          key={publication.asset}
          src={media(publication.asset)}
          width={publication.width}
          height={publication.height}
          alt={publication.alt}
          decoding="async"
        />
        <figcaption>
          <span>{publication.caption}</span>
          {publication.link && (
            <a href={publication.link.href} target="_blank" rel="noreferrer">
              {publication.link.label} <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </figcaption>
      </figure>
    </section>
  )
}

export function Smm({
  initialTopic,
  playbackTarget,
  scroll,
}: {
  initialTopic?: SmmTopic
  playbackTarget: HTMLDivElement | null
  scroll: RefObject<HTMLDivElement | null>
}) {
  const [slide, setSlide] = useState({
    topic: initialTopic ?? 'atlas',
    index: 0,
    step: 0,
  })
  const { topic, index, step } = slide
  const { title, description, materials } = smmProjects[topic]
  const count = materials?.length ?? 0
  const gallery = useRef<HTMLElement>(null)
  const scrollPosition = useRef<{ top: number; galleryOffset?: number } | null>(null)

  useLayoutEffect(() => {
    const saved = scrollPosition.current
    scrollPosition.current = null
    const scroller = scroll.current
    if (!saved || !scroller) return

    if (saved.galleryOffset !== undefined && gallery.current) {
      const currentOffset =
        gallery.current.getBoundingClientRect().top - scroller.getBoundingClientRect().top
      scroller.scrollTop += currentOffset - saved.galleryOffset
    } else {
      scroller.scrollTop = saved.top
    }
  }, [scroll, slide])

  function showSlide(nextTopic: SmmTopic, nextIndex = 0) {
    const scroller = scroll.current
    if (scroller) {
      const viewport = scroller.getBoundingClientRect()
      const position = gallery.current?.getBoundingClientRect()
      scrollPosition.current = { top: scroller.scrollTop }
      if (position && position.top < viewport.bottom && position.bottom > viewport.top) {
        scrollPosition.current.galleryOffset = position.top - viewport.top
      }
    }
    setSlide((current) => ({ topic: nextTopic, index: nextIndex, step: current.step + 1 }))
  }

  function advance() {
    if (index + 1 < count) {
      showSlide(topic, index + 1)
      return
    }
    const topicIndex = smmTabs.findIndex((tab) => tab.id === topic)
    showSlide(smmTabs[(topicIndex + 1) % smmTabs.length].id)
  }

  return (
    <>
      <CaseTabs caseId="smm" label="SMM-проекты" options={smmTabs} active={topic} onChange={showSlide} />
      <section className="case-panel" aria-labelledby="smm-topic-heading">
        <h3 id="smm-topic-heading">{title}</h3>
        <p>{description}</p>
        {topic === 'brawlhalla' && (
          <>
            <dl className="community-metrics" aria-label="Аудитория сообщества">
              <div>
                <dt>VK</dt>
                <dd><strong>≈7 тыс.</strong> участников</dd>
              </div>
              <div>
                <dt>Discord</dt>
                <dd><strong>≈7 тыс.</strong> участников</dd>
              </div>
            </dl>
            <a className="smm-link" href="https://vk.com/brawlhalla" target="_blank" rel="noreferrer">
              Сообщество VK <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </>
        )}
        {materials && (
          <Publications
            materials={materials}
            index={index}
            onStep={(offset) => showSlide(topic, (index + offset + count) % count)}
            gallery={gallery}
          />
        )}
      </section>
      <CasePlayback
        target={playbackTarget}
        step={step}
        duration={count ? attachmentDuration : projectDuration}
        onAdvance={advance}
      />
    </>
  )
}
