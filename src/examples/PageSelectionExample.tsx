import { useState } from 'react'
import type { ChangeEvent } from 'react'
import Checkbox from '../components/Checkbox'

type PageOption = {
  id: string
  label: string
}

const PAGE_OPTIONS: PageOption[] = [
  { id: 'page-1', label: 'Page 1' },
  { id: 'page-2', label: 'Page 2' },
  { id: 'page-3', label: 'Page 3' },
  { id: 'page-4', label: 'Page 4' },
]

const PageSelectionExample = () => {
  const [selected, setSelected] = useState<Set<string>>(new Set(['page-2', 'page-3', 'page-4']))

  const allSelected = selected.size === PAGE_OPTIONS.length
  const allIndeterminate = selected.size > 0 && !allSelected

  const pageLabelId = (id: string) => `${id}-label`

  const handleAllChange = (checked: boolean) => {
    if (checked) {
      setSelected(new Set(PAGE_OPTIONS.map((page) => page.id)))
    } else {
      setSelected(new Set())
    }
  }

  const togglePage = (pageId: string, checked: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (checked) {
        next.add(pageId)
      } else {
        next.delete(pageId)
      }
      return next
    })
  }

  return (
    <div className="page-modal">
      <div className="page-modal__panel" role="group" aria-label="Select pages">
        <div className="selection-row selection-row--all">
          <span id="all-pages-label" className="selection-row__label">
            All pages
          </span>
          <Checkbox
            aria-labelledby="all-pages-label"
            checked={allSelected}
            indeterminate={allIndeterminate}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              handleAllChange(event.currentTarget.checked)
            }
          />
        </div>

        <span className="page-modal__divider" aria-hidden="true" />

        {PAGE_OPTIONS.map(({ id, label }) => {
          const isChecked = selected.has(id)
          return (
            <div key={id} className="selection-row">
              <span id={pageLabelId(id)} className="selection-row__label">
                {label}
              </span>
              <Checkbox
                aria-labelledby={pageLabelId(id)}
                checked={isChecked}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  togglePage(id, event.currentTarget.checked)
                }
              />
            </div>
          )
        })}
      </div>

      <button type="button" className="primary-btn">
        Done
      </button>
    </div>
  )
}

export default PageSelectionExample
