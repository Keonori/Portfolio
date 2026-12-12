import { useEffect, useRef, useState } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Copy,
  FolderClosed,
  House,
  Layers3,
  Mail,
  Phone,
  Send,
  X,
} from 'lucide-react'
import { contacts } from './content'
import { press } from './motion'
import { captureAnalytics } from './analytics'

export const sections = [
  { id: 'home', title: 'Главная', icon: House },
  { id: 'projects', title: 'Кейсы', icon: FolderClosed },
  { id: 'skills', title: 'Навыки', icon: Layers3 },
  { id: 'experience', title: 'Опыт', icon: BriefcaseBusiness },
  { id: 'contacts', title: 'Контакты', icon: Send },
]

const icons = { telegram: Send, email: Mail, phone: Phone }
type Notice = { message: string; manualText?: string }
type CopyContact = (value: string, message: string) => void

async function writeClipboard(value: string) {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    // Older browsers and HTTP previews can still support copying a selection.
    const input = document.createElement('textarea')
    const previous = document.activeElement
    input.value = value
    input.readOnly = true
    input.style.cssText = 'position:fixed;left:-10000px;top:0;'
    document.body.append(input)
    try {
      input.select()
      return document.execCommand('copy')
    } catch {
      return false
    } finally {
      input.remove()
      if (previous instanceof HTMLElement)
        previous.focus({ preventScroll: true })
    }
  }
}

export function useContactCopy() {
  const [notice, setNotice] = useState<Notice | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const request = useRef(0)
  useEffect(
    () => () => {
      request.current++
      clearTimeout(timer.current)
    },
    [],
  )
  const copy: CopyContact = async (value, message) => {
    const id = ++request.current
    clearTimeout(timer.current)
    const copied = await writeClipboard(value)
    if (id !== request.current) return
    setNotice(
      copied
        ? { message }
        : { message: 'Выдели и скопируй контакт', manualText: value },
    )
    if (copied) timer.current = setTimeout(() => setNotice(null), 3000)
  }
  return { copy, notice, dismiss: () => setNotice(null) }
}

export function Contacts({ copy }: { copy: CopyContact }) {
  return (
    <section
      id="contacts"
      className="block-section contacts glass"
      aria-labelledby="contact-heading"
    >
      <div>
        <span className="availability">
          <i /> Открыт к предложениям
        </span>
        <h2 id="contact-heading" data-scroll-reveal="title">
          <b className="section-title-line">На связи<span>.</span></b>
        </h2>
        <p data-scroll-reveal="block">
          Ищу продуктовую или маркетинговую команду. Рассматриваю полную и
          частичную занятость, открыт к проектам.
        </p>
        <p className="contact-format" data-scroll-reveal="block">Минск · Удалённо, гибрид или офис</p>
      </div>
      <div className="contact-list">
        {contacts.map(({ id, label, value, href }) => {
          const Icon = icons[id]
          return (
            <div className="contact-row" key={id}>
              <m.a
                {...press}
                className={
                  'glass action' + (id === 'telegram' ? ' primary' : '')
                }
                href={href}
                onClick={() => captureAnalytics('contact_clicked', {
                  contact: id,
                  source: 'contacts',
                })}
                target={id === 'telegram' ? '_blank' : undefined}
                rel={id === 'telegram' ? 'noreferrer' : undefined}
              >
                <Icon size={16} />
                <span>{value}</span>
                <ArrowUpRight size={14} />
              </m.a>
              <m.button
                {...press}
                className="glass copy-button"
                title={'Скопировать · ' + label}
                aria-label={'Скопировать · ' + label}
                onClick={() => {
                  captureAnalytics('contact_copy_clicked', { contact: id, source: 'contacts' })
                  copy(value, label + ' — скопировано')
                }}
              >
                <Copy size={16} />
              </m.button>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function Dock({
  copy,
  notice,
  dismiss,
}: ReturnType<typeof useContactCopy>) {
  const [section, setSection] = useState('home')
  useEffect(() => {
    const anchors = sections.map(({ id }) => document.getElementById(id))
    let frame = 0
    const update = () => {
      frame = 0
      const threshold = window.innerHeight * 0.42
      const current = anchors
        .filter((el) => el && el.getBoundingClientRect().top <= threshold)
        .at(-1)
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3
      setSection(atEnd ? 'contacts' : (current?.id ?? 'home'))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="dock-wrap">
      <div role="status" aria-live="polite" aria-atomic="true">
        <AnimatePresence>
          {notice && (
            <m.div
              key="copy-feedback"
              className="toast glass"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
            >
              {notice.manualText ? (
                <div className="manual-copy">
                  <label htmlFor="copy-value">{notice.message}</label>
                  <m.button
                    {...press}
                    aria-label="Закрыть уведомление"
                    onClick={dismiss}
                  >
                    <X size={15} />
                  </m.button>
                  <textarea
                    id="copy-value"
                    readOnly
                    value={notice.manualText}
                    rows={notice.manualText.split('\n').length}
                    onFocus={(e) => e.currentTarget.select()}
                  />
                </div>
              ) : (
                <>
                  <Check size={16} />
                  {notice.message}
                </>
              )}
            </m.div>
          )}
        </AnimatePresence>
      </div>
      <nav className="dock glass" hidden={section === 'home'} aria-label="Быстрая навигация">
        {sections.map(({ id, title, icon: Icon }) => (
          <m.a
            {...press}
            key={id}
            href={'#' + id}
            aria-label={title}
            aria-current={section === id ? 'location' : undefined}
            title={title}
          >
            {section === id && <i />}
            <Icon size={18} />
            {section === id && <span>{title}</span>}
          </m.a>
        ))}
        <b aria-hidden="true" />
        <m.button
          {...press}
          title="Скопировать все контакты"
          aria-label="Скопировать все контакты"
          onClick={() => {
            captureAnalytics('contact_copy_clicked', { contact: 'all', source: 'dock' })
            copy(
              contacts.map((c) => c.label + ' — ' + c.value).join('\n'),
              'Контакты скопированы',
            )
          }}
        >
          <Copy size={17} />
        </m.button>
      </nav>
    </div>
  )
}
