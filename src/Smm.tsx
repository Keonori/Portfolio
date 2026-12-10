import { m } from 'framer-motion'
import {
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesCombined,
  Clapperboard,
  Send,
  UsersRound,
} from 'lucide-react'
import { press } from './motion'

const atlasWork = [
  {
    icon: CalendarDays,
    title: 'Контент-план',
    text: 'Новые маршруты, сезонные поездки и советы путешественникам.',
  },
  {
    icon: Clapperboard,
    title: 'Съёмка и монтаж',
    text: 'Reels, выпуски «Путевых заметок» и travel-видео.',
  },
  {
    icon: Send,
    title: 'Публикации',
    text: 'Готовил визуалы в Figma и адаптировал посты для Instagram и Telegram.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Отчёты',
    text: 'Сводил охваты и реакции, намечал темы для следующего месяца.',
  },
]

export function Smm() {
  return (
    <section id="smm" className="block-section" aria-labelledby="smm-heading">
      <div className="section-head">
        <h2 id="smm-heading">
          SMM и сообщества<span>.</span>
        </h2>
      </div>
      <div className="smm-grid">
        <article className="smm-card glass">
          <h3>«Атлас»</h3>
          <p>Вёл Instagram и Telegram, работал над контентом для YouTube.</p>
          <ul
            className="smm-work"
            role="list"
            aria-label="Работа над SMM «Атласа»"
          >
            {atlasWork.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={16} aria-hidden="true" />
                <strong>{title}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </article>
        <article className="smm-card smm-community glass">
          <div className="community-heading">
            <UsersRound size={22} aria-hidden="true" />
            <h3>Brawlhalla RU</h3>
          </div>
          <p>
            Ещё в школе создал русскоязычное сообщество Brawlhalla и объединял
            игроков в VK и Discord. С этого начался мой путь в SMM.
          </p>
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
          <m.a
            {...press}
            className="glass action community-link"
            href="https://vk.com/brawlhalla"
            target="_blank"
            rel="noreferrer"
          >
            Сообщество VK <ArrowUpRight size={16} aria-hidden="true" />
          </m.a>
        </article>
      </div>
    </section>
  )
}
