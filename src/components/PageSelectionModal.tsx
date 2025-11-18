import { useEffect, useRef } from 'react'

export type PageOption = {
  id: string
  label: string
}

type PageSelectionModalProps = {
  pages: PageOption[]
  selectedPages: ReadonlySet<string>
  selectedCount: number
  onToggleAll: () => void
  onTogglePage: (id: string) => void
  onConfirm: () => void
}

const PageSelectionModal = ({
  pages,
  selectedPages,
  selectedCount,
  onToggleAll,
  onTogglePage,
  onConfirm,
}: PageSelectionModalProps) => {
  const allCheckboxRef = useRef<HTMLInputElement>(null)
  const isAllSelected = selectedCount === pages.length && pages.length > 0
  const isIndeterminate = selectedCount > 0 && selectedCount < pages.length
  const allCheckboxAriaChecked: boolean | 'mixed' = isIndeterminate ? 'mixed' : isAllSelected

  useEffect(() => {
    if (allCheckboxRef.current) {
      allCheckboxRef.current.indeterminate = isIndeterminate
    }
  }, [isIndeterminate])

  return (
    <section className="page-modal" aria-label="Page distribution settings">
      <div className="page-modal__panel" role="group" aria-label="Select the pages to apply">
        <label className="selection-row selection-row--all">
          <span className="selection-row__label">All pages</span>
          <span className="checkbox-wrapper">
            <input
              ref={allCheckboxRef}
              type="checkbox"
              className="checkbox-input"
              checked={isAllSelected}
              aria-checked={allCheckboxAriaChecked}
              onChange={onToggleAll}
            />
            <span className="checkbox-visual" aria-hidden="true" />
          </span>
        </label>

        <span className="page-modal__divider" aria-hidden="true" />

        {pages.map(({ id, label }) => {
          const isChecked = selectedPages.has(id)

          return (
            <label key={id} className="selection-row">
              <span className="selection-row__label">{label}</span>
              <span className="checkbox-wrapper">
                <input
                  type="checkbox"
                  className="checkbox-input"
                  checked={isChecked}
                  onChange={() => onTogglePage(id)}
                />
                <span className="checkbox-visual" aria-hidden="true" />
              </span>
            </label>
          )
        })}
      </div>

      <button type="button" className="primary-btn" onClick={onConfirm}>
        Done
      </button>
    </section>
  )
}

export default PageSelectionModal
