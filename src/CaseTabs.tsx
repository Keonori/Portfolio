import { captureAnalytics } from './analytics'
import type { ProjectId } from './content'

export function CaseTabs<Id extends string>({
  caseId,
  label,
  options,
  active,
  onChange,
}: {
  caseId: ProjectId
  label: string
  options: readonly { id: Id; label: string }[]
  active: Id
  onChange: (id: Id) => void
}) {
  return (
    <div className="switch case-switch glass" role="group" aria-label={label}>
      {options.map(({ id, label: title }) => (
        <button
          key={id}
          type="button"
          aria-pressed={active === id}
          onClick={() => {
            onChange(id)
            if (active !== id) {
              captureAnalytics('case_tab_changed', { case_id: caseId, tab: id, tab_title: title })
            }
          }}
        >
          {active === id && <i />}
          <span>{title}</span>
        </button>
      ))}
    </div>
  )
}
