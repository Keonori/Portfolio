export function CaseTabs<Id extends string>({
  label,
  options,
  active,
  onChange,
}: {
  label: string
  options: readonly { id: Id; label: string }[]
  active: Id
  onChange: (id: Id) => void
}) {
  return (
    <div className="switch case-switch glass" role="group" aria-label={label}>
      {options.map(({ id, label: title }) => (
        <button key={id} type="button" aria-pressed={active === id} onClick={() => onChange(id)}>
          {active === id && <i />}
          <span>{title}</span>
        </button>
      ))}
    </div>
  )
}
