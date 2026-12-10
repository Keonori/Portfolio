import { useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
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

function Publications({ materials }: { materials: Publication[] }) {
  const [index, setIndex] = useState(0)
  const publication = materials[index]
  if (!publication) return null

  function step(direction: number) {
    setIndex((current) => (current + direction + materials.length) % materials.length)
  }

  return (
    <section className="smm-gallery" aria-label="Примеры публикаций">
      {materials.length > 1 && (
        <div className="smm-gallery-controls">
          <button
            className="glass circle"
            type="button"
            aria-label="Предыдущий пример"
            onClick={() => step(-1)}
          >
            <ChevronLeft size={17} aria-hidden="true" />
          </button>
          <output>{index + 1} из {materials.length}</output>
          <button
            className="glass circle"
            type="button"
            aria-label="Следующий пример"
            onClick={() => step(1)}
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

export function Smm({ initialTopic }: { initialTopic?: SmmTopic }) {
  const [topic, setTopic] = useState<SmmTopic>(initialTopic ?? 'atlas')
  const { title, description, materials } = smmProjects[topic]

  return (
    <>
      <CaseTabs label="SMM-проекты" options={smmTabs} active={topic} onChange={setTopic} />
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
        {materials && <Publications key={topic} materials={materials} />}
      </section>
    </>
  )
}
