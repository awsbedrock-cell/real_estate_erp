export function Tabs<K extends string>({ tabs, value, onChange }: { tabs: { key: K; label: string }[]; value: K; onChange: (k: K) => void }) {
  return (
    <div className="mb-3 flex min-w-0 max-w-full gap-0.5 overflow-x-auto border-b border-line">
      {tabs.map(t => (
        <button key={t.key} type="button" onClick={() => onChange(t.key)}
          className={`-mb-px whitespace-nowrap border-b-2 px-3 py-2 ${value === t.key ? 'border-primary font-semibold text-primary' : 'border-transparent text-subtle'}`}>{t.label}</button>
      ))}
    </div>
  )
}
