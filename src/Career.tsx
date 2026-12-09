import { useState } from 'react'
import { m } from 'framer-motion'
import { ChevronDown, GraduationCap, Languages } from 'lucide-react'
import { history, skills } from './content'
import { press } from './motion'

type SkillGroup = keyof typeof skills
const groups = Object.keys(skills) as SkillGroup[]

export function Skills() {
  const [group, setGroup] = useState<SkillGroup>(groups[0])
  return (
    <section
      id="skills"
      className="block-section"
      aria-labelledby="skills-heading"
    >
      <div className="section-head">
        <h2 id="skills-heading">
          Стек и навыки<span>.</span>
        </h2>
      </div>
      <div className="skill-box glass">
        <div className="skill-tabs" role="group" aria-label="Группы навыков">
          {groups.map((key) => (
            <m.button
              {...press}
              className="glass"
              aria-pressed={group === key}
              key={key}
              onClick={() => setGroup(key)}
            >
              {group === key && <m.i layoutId="skill-tab" />}
              <span>{key}</span>
            </m.button>
          ))}
        </div>
        <m.ul
          key={group}
          aria-label={group}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="chips"
        >
          {skills[group].map((skill) => (
            <li className="glass" key={skill}>
              {skill}
            </li>
          ))}
        </m.ul>
      </div>
    </section>
  )
}

export function Experience() {
  const [expanded, setExpanded] = useState<number | null>(0)
  return (
    <section
      id="experience"
      className="block-section"
      aria-labelledby="experience-heading"
    >
      <div className="section-head">
        <h2 id="experience-heading">
          Опыт<span>.</span>
        </h2>
      </div>
      <div className="work-list glass">
        {history.map(({ period, company, role, description }, i) => (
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
            <div id={'work-' + i} hidden={expanded !== i}>
              <p>{description}</p>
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
            <p>РЭУ им. Г. В. Плеханова, Минский филиал · 2024</p>
          </div>
        </article>
        <article className="glass qualification">
          <Languages size={24} />
          <div>
            <h3>Языки</h3>
            <strong>Английский · C1</strong>
            <p>Русский — родной</p>
          </div>
        </article>
      </div>
    </section>
  )
}
