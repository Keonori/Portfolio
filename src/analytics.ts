import type { ProjectId } from './content'

export type CaseOpenSource = 'projects' | 'experience' | 'case_navigation'

type AnalyticsEvents = {
  case_opened: { case_id: ProjectId; case_title: string; topic?: string; source: CaseOpenSource }
  case_tab_changed: { case_id: ProjectId; tab: string; tab_title: string }
  project_filter_changed: { filter: string }
  skills_tab_changed: { tab: string }
  contact_clicked: { contact: string; source: 'hero' | 'contacts' }
  contact_copy_clicked: { contact: string; source: 'contacts' | 'dock' }
  resume_download_clicked: { file_name: string }
}

const defaultProjectKey = 'phc_uFCtE52yeQmH4KfNzWFK5uuNYakpsVXmLR9qAZWimXmR'
const hostname = window.location.hostname.replace(/\.$/, '')
const isLoopback =
  hostname === 'localhost' ||
  hostname.endsWith('.localhost') ||
  hostname.startsWith('127.') ||
  hostname === '[::1]'
const projectKey: string | undefined = isLoopback
  ? undefined
  : import.meta.env.VITE_POSTHOG_PROJECT_KEY?.trim() || defaultProjectKey

let client: Promise<typeof import('posthog-js').default | undefined> | undefined

function loadAnalytics() {
  if (!projectKey) return
  client ??= import('posthog-js')
    .then(({ default: posthog }) => {
      posthog.init(projectKey, {
        api_host: 'https://eu.i.posthog.com',
        ui_host: 'https://eu.posthog.com',
        autocapture: true,
        capture_pageview: true,
        enable_heatmaps: true,
        disable_session_recording: false,
        person_profiles: 'never',
        session_recording: { maskAllInputs: true },
      })
      return posthog
    })
    .catch(() => undefined)
  return client
}

export function startAnalytics() {
  if (!projectKey) return
  if (document.readyState === 'complete') {
    void loadAnalytics()
  } else {
    window.addEventListener('load', loadAnalytics, { once: true })
  }
}

export function captureAnalytics<Event extends keyof AnalyticsEvents>(
  event: Event,
  properties: AnalyticsEvents[Event],
) {
  void loadAnalytics()
    ?.then((posthog) => {
      const leavesPage = event === 'contact_clicked' || event === 'resume_download_clicked'
      posthog?.capture(
        event,
        properties,
        leavesPage ? { transport: 'sendBeacon', send_instantly: true } : undefined,
      )
    })
    .catch(() => undefined)
}
