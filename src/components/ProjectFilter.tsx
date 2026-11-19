import { CATEGORIES, projects, type CategoryId } from '../data/projects'

export type Filter = 'all' | CategoryId

/** 카테고리 필터 — 각 카테고리의 실제 프로젝트 수를 함께 표시 */
export default function ProjectFilter({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  const items: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: projects.length },
    ...CATEGORIES.map((c) => ({ id: c.id as Filter, label: c.label, count: projects.filter((p) => p.category === c.id).length })),
  ]
  return (
    <div role="tablist" aria-label="카테고리 필터" className="-mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none]">
      {items.map((it) => {
        const active = it.id === value
        return (
          <button
            key={it.id}
            role="tab"
            aria-selected={active}
            disabled={it.count === 0}
            onClick={() => onChange(it.id)}
            className={`mono flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 text-[15px] transition-colors duration-300 disabled:opacity-30 ${
              active ? 'border-ink bg-ink text-white' : 'border-ink/15 text-ink hover:border-purple hover:text-purple'
            }`}
          >
            {it.label}
            <sup className={`text-[11px] ${active ? 'text-lavender' : 'text-gray'}`}>{it.count}</sup>
          </button>
        )
      })}
    </div>
  )
}
