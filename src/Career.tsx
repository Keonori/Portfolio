import { useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { ChevronDown, GraduationCap, Languages } from 'lucide-react'
import { AutoplayButton, useAutoplay } from './Autoplay'
import { history, projects, skills, type ProjectTarget } from './content'
import { press } from './motion'
import { captureAnalytics } from './analytics'

type SkillGroup = keyof typeof skills
const groups = Object.keys(skills) as SkillGroup[]
const skillDuration = 5_000

export function Skills({ dialogOpen }: { dialogOpen: boolean }) {
  const [group, setGroup] = useState<SkillGroup>(groups[0])
  const box = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(typeof IntersectionObserver === 'undefined')
  const { playing, active, toggle } = useAutoplay()

  useEffect(() => {
    if (!box.current || typeof IntersectionObserver === 'undefined') return
    const threshold = 0.4
    const observer = new IntersectionObserver(
      ([entry]) => setVisible((entry?.intersectionRatio ?? 0) >= threshold),
      { threshold },
    )
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!active || !visible || dialogOpen) return
    const timer = window.setTimeout(() => {
      setGroup(groups[(groups.indexOf(group) + 1) % groups.length])
    }, skillDuration)
    return () => window.clearTimeout(timer)
  }, [active, dialogOpen, group, visible])

  return (
    <section
      id="skills"
      className="block-section"
      aria-labelledby="skills-heading"
    >
      <div className="section-head">
        <h2 id="skills-heading" data-scroll-reveal="title">
          Обо мне
        </h2>
        <p>С 2022 года продвигаю IT-продукты, бренды и игровые сообщества. Сейчас отвечаю за контент на нескольких рынках — от стратегии и работы с блогерами до запуска локальных каналов.</p>
        <p>Люблю идеи, которые начинаются с «а что, если…». Могу сам написать сценарий, собрать визуал и смонтировать ролик. С AI — быстрее. Без него — тоже умею.</p>
      </div>
      <div className="skill-box glass" ref={box}>
        <h3>Стек и навыки</h3>
        <div className="skill-heading">
          <div className="skill-tabs" role="group" aria-label="Группы навыков">
            {groups.map((key) => (
              <m.button
                {...press}
                type="button"
                className="glass"
                aria-pressed={group === key}
                key={key}
                onClick={() => {
                  if (key === group) return
                  setGroup(key)
                  captureAnalytics('skills_tab_changed', { tab: key })
                }}
              >
                {group === key && <i />}
                <span>{key}</span>
              </m.button>
            ))}
          </div>
          <AutoplayButton playing={playing} onToggle={toggle} />
        </div>
        <div className="skill-groups">
          {groups.map((key) => (
            <ul key={key} aria-label={key} aria-hidden={group !== key} className="chips">
              {skills[key].map((skill) => <li className="glass" key={skill}>{skill}</li>)}
            </ul>
          ))}
        </div>
        <aside className="personal-note">
          <strong>На себе тоже тестирую.</strong> В личных блогах пробую новые форматы и слежу за ростом аудитории. В TikTok — 5 000 подписчиков, в Telegram — 400. На YouTube на пике было около 7 000.
        </aside>
      </div>
    </section>
  )
}

export function Experience({
  onOpenProject,
}: {
  onOpenProject: (selection: ProjectTarget) => void
}) {
  const [expanded, setExpanded] = useState<number | null>(0)
  return (
    <section
      id="experience"
      className="block-section"
      aria-labelledby="experience-heading"
    >
      <div className="section-head">
        <h2 id="experience-heading" data-scroll-reveal="title">
          Опыт работы
        </h2>
      </div>
      <div className="work-list glass">
        {history.map(({ period, company, role, tasks, projects: caseTargets }, i) => (
          <div className="work" key={company}>
            <h3>
              <m.button
                {...press}
                aria-expanded={expanded === i}
                aria-controls={'work-' + i}
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                <small>{period}</small>
                <span className="work-role">
                  <strong>{company}</strong>
                  <span>{role}</span>
                </span>
                <m.span
                  className="work-arrow"
                  animate={{ rotate: expanded === i ? 180 : 0 }}
                >
                  <ChevronDown size={18} />
                </m.span>
              </m.button>
            </h3>
            <div
              id={'work-' + i}
              className="work-details"
              hidden={expanded !== i}
            >
              <ul className="work-tasks">
                {tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
              {caseTargets && (
                <ul
                  className="work-projects"
                  aria-label="Связанные кейсы"
                  role="list"
                >
                  {caseTargets.map((target) => {
                    const project = projects.find(({ id }) => id === target.id)
                    if (!project) return null
                    return (
                      <li key={project.id}>
                        <m.button
                          {...press}
                          type="button"
                          aria-haspopup="dialog"
                          onClick={() => onOpenProject(target)}
                        >
                          {project.title}
                        </m.button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="education">
        <article className="glass qualification">
          <GraduationCap size={24} />
          <div>
            <h3>Образование</h3>
            <strong>Бизнес-информатика</strong>
            <p>Неоконченное высшее</p>
            <p>РЭУ им. Г. В. Плеханова, Минский филиал</p>
          </div>
        </article>
        <article className="glass qualification">
          <Languages size={24} />
          <div>
            <h3>Языки</h3>
            <strong>Русский — родной</strong>
            <p>Английский</p>
          </div>
        </article>
      </div>
    </section>
  )
}
