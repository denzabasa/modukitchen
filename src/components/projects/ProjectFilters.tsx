
import Link from 'next/link'

import type { Category } from '@/payload-types'

type ProjectFiltersProps = {
  layouts: Category[]
  styles: Category[]
  selectedLayout?: number
  selectedStyle?: number
}

export function ProjectFilters({
  layouts,
  styles,
  selectedLayout,
  selectedStyle,
}: ProjectFiltersProps) {
  return (
    <form
      action="/projects"
      method="GET"
      className="flex flex-wrap items-end gap-4 border-y border-sand py-6"
    >
      <div className="min-w-40 flex-1">
        <label
          htmlFor="layout"
          className="mb-2 block text-sm font-medium"
        >
          Kitchen Layout
        </label>

        <select
          id="layout"
          name="layout"
          defaultValue={selectedLayout ?? ''}
          className="w-full border border-sand bg-white px-4 py-3 text-sm"
        >
          <option value="">All Layouts</option>

          {layouts.map((layout) => (
            <option
              key={layout.id}
              value={layout.id}
            >
              {layout.name}
            </option>
          ))}
        </select>
      </div>

      <div className="min-w-40 flex-1">
        <label
          htmlFor="style"
          className="mb-2 block text-sm font-medium"
        >
          Kitchen Style
        </label>

        <select
          id="style"
          name="style"
          defaultValue={selectedStyle ?? ''}
          className="w-full border border-sand bg-white px-4 py-3 text-sm"
        >
          <option value="">All Styles</option>

          {styles.map((style) => (
            <option
              key={style.id}
              value={style.id}
            >
              {style.name}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-dark"
      >
        Apply Filters
      </button>

      <Link
        href="/projects"
        className="px-4 py-3 text-sm text-muted underline"
      >
        Reset
      </Link>
    </form>
  )
}
