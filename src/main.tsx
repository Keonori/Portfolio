/// <reference types="vite/client" />
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, domAnimation, m, AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, AudioLines, BriefcaseBusiness, Check, ChevronDown, Copy, Crosshair, FolderClosed, House, Layers3, Mail, MapPin, Phone, Send, Sparkles, X, Globe2, Eye, Zap } from 'lucide-react'
import { telegram, projects, history, skills } from './content'
import { CursorEffects } from './CursorEffects'
import './style.css'

const spring = { type: 'spring' as const, stiffness: 380, damping: 30 }
const press = { whileHover: { y: -2 }, whileTap: { scale: 0.96 } }
const media = (name: string) => import.meta.env.BASE_URL + 'media/' + name + '.webp'
const sections = [
  { id: 'home', title: 'Главная', icon: House },
  { id: 'projects', title: 'Проекты', icon: FolderClosed },
  { id: 'skills', title: 'Навыки', icon: Layers3 },
  { id: 'experience', title: 'Опыт', icon: BriefcaseBusiness },
  { id: 'contacts', title: 'Контакты', icon: Send },
]

function highlight(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return
  const el = (e.target as HTMLElement).closest<HTMLElement>('.glass')
  if (!el) return
  const box = el.getBoundingClientRect()
  el.style.setProperty('--x', e.clientX - box.left + 'px')
  el.style.setProperty('--y', e.clientY - box.top + 'px')
}

function ProjectArt({ index }: { index: number }) {
  return <div className={'art art-' + index} aria-hidden="true">
    <i className="art-grid" /><i className="art-ring" /><i className="art-ring second" />
    <img src={media('case-' + index)} loading="lazy" decoding="async" width="660" height="480" alt="" />
  </div>
}

function Details({ index, close }: { index: number, close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const project = projects[index]
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { dialog.close(); document.body.style.overflow = previous }
  }, [])
  return <dialog ref={ref} className="glass detail" onCancel={close} onClick={e => { if (e.target === e.currentTarget && !(e.target as Element).matches(':hover')) close() }} aria-labelledby="modal-title">
    <m.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="modal-art"><ProjectArt index={index} /></div>
      <m.button {...press} className="glass circle close" aria-label="Закрыть" onClick={close}><X size={20}/></m.button>
      <div className="detail-text"><span className="micro">{project.brand}</span><h2 id="modal-title">{project.title}</h2><p className="role">{project.role} · {project.date}</p>
        {project.details.map(p => <p key={p}>{p}</p>)}<div className="tags">{project.tags.map(t => <span key={t}>{t}</span>)}</div>
        {project.url && <m.a {...press} className="glass action" href={project.url} target="_blank" rel="noreferrer">Сайт компании <ArrowUpRight size={16}/></m.a>}
      </div>
    </m.article>
  </dialog>
}

function App() {
  const [section, setSection] = useState('home')
  const [filter, setFilter] = useState('Все')
  const [group, setGroup] = useState<keyof typeof skills>('AI и продакшн')
  const [selected, setSelected] = useState<number | null>(null)
  const [notice, setNotice] = useState('')
  const [expanded, setExpanded] = useState<number | null>(0)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const minimal = useReducedMotion()
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const current = sections.filter(s => document.getElementById(s.id)!.getBoundingClientRect().top <= window.innerHeight * .42).at(-1)
      setSection(window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3 ? 'contacts' : current?.id ?? 'home')
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); if (timer.current) clearTimeout(timer.current) }
  }, [])
  async function copyContact() {
    try {
      await navigator.clipboard.writeText('@artur_smminsk')
      setNotice('Telegram скопирован')
    } catch { setNotice('Скопируйте контакт: @artur_smminsk') }
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setNotice(''), 3500)
  }
  return <MotionConfig reducedMotion="user" transition={spring}><div onPointerMove={highlight} className="page">
    <div className="ambient" aria-hidden="true"/><CursorEffects/><a className="skip" href="#projects">К проектам</a>
    <div className="wrap">
      <header className="flex items-center justify-between">
        <a href="#home" className="brand"><img src={import.meta.env.BASE_URL + 'mark.svg'} alt="" width="34" height="34"/><strong>Гутников</strong><i/>Портфолио</a>
        <nav className="topnav" aria-label="Разделы">{sections.slice(1,4).map(s => <m.a {...press} key={s.id} href={'#'+s.id}>{s.title}</m.a>)}</nav>
        <m.a {...press} className="glass header-link" href={telegram} target="_blank" rel="noreferrer"><Send size={14}/> Telegram <ArrowUpRight size={13}/></m.a>
      </header>
      <main>
        <section id="home" className="hero">
          <div className="hero-copy"><span className="availability"><i/> Открыт к предложениям</span>
            <h1>Артур<br/>Гутников<span>.</span></h1>
            <p className="profession">Content Lead <em>&</em> AI-маркетолог</p>
            <p className="intro">Развиваю iGaming-продукты на 12 рынках ЕС. Собираю AI-продакшн и превращаю идеи в контент, который смотрят.</p>
            <div className="hero-actions"><m.a {...press} href="#projects" className="glass action primary">Мои проекты <ArrowDown size={16}/></m.a><m.a {...press} href={telegram} target="_blank" rel="noreferrer" className="glass action"><Send size={15}/> Написать мне</m.a></div>
          </div>
          <div className="portrait-stage"><div className="orbit o1"/><div className="orbit o2"/><div className="orbit o3"/><b className="star star-one">✦</b><b className="star star-two">✦</b>
            <div className="portrait-frame glass"><img className="portrait" src={media('artur')} alt="Портрет Артура Гутникова" width="500" height="500" fetchPriority="high"/><Crosshair className="sight" size={17}/><div className="photo-caption"><span className="photo-line"/><span>АРТУР ГУТНИКОВ</span></div></div>
            <div className="location glass"><MapPin size={15}/> Минск, Беларусь</div>
          </div>
        </section>
        <div className="metrics glass">{[
          {icon:Globe2, value:'12', label:'рынков ЕС'}, {icon:Eye, value:'50К+', label:'органических просмотров'}, {icon:Zap,value:'×3',label:'быстрее выпуск визуалов'}
        ].map(({icon:Icon,value,label})=><div className="metric" key={label}><span className="metric-icon"><Icon size={20}/></span><div><strong>{value}</strong><small>{label}</small></div></div>)}</div>
        <section id="projects" className="block-section">
          <div className="section-head"><h2>Избранные проекты<span>.</span></h2>
            <div className="switch glass" aria-label="Фильтр проектов">{['Все','Контент','AI','Influence'].map(f=><m.button {...press} key={f} onClick={()=>setFilter(f)} aria-pressed={filter===f}>{filter===f && <m.i layoutId="filter" />}<span>{f}</span></m.button>)}</div>
          </div>
          <div className="project-grid">{projects.map((p,i)=>(filter==='Все'||filter===p.category) && <m.button {...press} whileHover={{y:-4}} key={p.title} initial={{opacity:0}} animate={{opacity:1}} className={'project glass card-'+i} onClick={()=>setSelected(i)}>
            <ProjectArt index={i}/><div className="project-top"><span className="category">{p.label}</span><span className="corner"><ArrowUpRight size={17}/></span></div><div className="project-copy"><span className="micro">{p.brand}</span><h3>{p.title}</h3><p>{p.summary}</p><small>{p.metric}</small></div>
          </m.button>)}</div>
        </section>
        <section id="skills" className="block-section"><div className="section-head"><h2>Стек и навыки<span>.</span></h2></div>
          <div className="skill-box glass"><div className="skill-tabs">{(Object.keys(skills) as (keyof typeof skills)[]).map(k=><m.button {...press} className="glass" aria-pressed={group===k} key={k} onClick={()=>setGroup(k)}>{group===k && <m.i layoutId="skill-tab"/>}<span>{k}</span></m.button>)}</div>
            <m.ul key={group} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}} className="chips">{skills[group].map((s,i)=><m.li whileHover={{y:-3,scale:1.04}} className="glass" key={s}>{i%3===0?<Sparkles size={14}/>:i%3===1?<Layers3 size={14}/>:<AudioLines size={14}/>} {s}</m.li>)}</m.ul></div>
        </section>
        <section id="experience" className="block-section"><h2>Опыт<span>.</span></h2><div className="work-list glass">{history.map(([year,company,role,desc],i)=><div className="work" key={company}><m.button {...press} aria-expanded={expanded===i} aria-controls={'work-'+i} onClick={()=>setExpanded(expanded===i?null:i)}><small>{year}</small><div><strong>{company}</strong><span>{role}</span></div><ChevronDown size={18} className={expanded===i?'rotated':''}/></m.button><div id={'work-'+i} hidden={expanded!==i}><p>{desc}</p></div></div>)}</div>
          <div className="education"><strong>Бизнес-информатика</strong><span>РЭУ им. Г. В. Плеханова, Минский филиал · 2024</span><span>Русский — родной · Английский — C1</span></div>
        </section>
        <section id="contacts" className="block-section contacts glass"><div><span className="availability"><i/> Открыт к предложениям</span><h2>На связи<span>.</span></h2><p>Рассматриваю штатные позиции и проекты.</p></div><div className="contact-list"><m.a {...press} className="glass action primary" href={telegram} target="_blank" rel="noreferrer"><Send size={16}/> @artur_smminsk <ArrowUpRight size={16}/></m.a><a href="mailto:ortur28@gmail.com"><Mail size={15}/> ortur28@gmail.com</a><a href="tel:+375256838782"><Phone size={15}/> +375 (25) 683-87-82</a></div></section>
      </main>
      <footer><span>Артур Гутников</span><a href="#home">Наверх ↑</a></footer>
    </div>
    <div className="dock-wrap"><div aria-live="polite" role="status"><AnimatePresence>{notice && <m.div className="toast glass" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:6}}><Check size={16}/>{notice}</m.div>}</AnimatePresence></div>
      <nav className="dock glass" aria-label="Быстрая навигация">{sections.map(({id,title,icon:Icon})=><m.a {...press} key={id} href={'#'+id} aria-label={title} aria-current={section===id?'location':undefined} title={title}>{section===id && <m.i layoutId={minimal?undefined:'dock-active'}/>}<Icon size={18}/>{section===id&&<span>{title}</span>}</m.a>)}<b/><m.button {...press} title="Скопировать Telegram" aria-label="Скопировать Telegram" onClick={copyContact}><Copy size={17}/></m.button></nav></div>
    {selected!==null && <Details index={selected} close={()=>setSelected(null)}/>}
  </div></MotionConfig>
}
createRoot(document.getElementById('root')!).render(<LazyMotion features={domAnimation} strict><App/></LazyMotion>)
