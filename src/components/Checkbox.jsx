import { forwardRef, useEffect, useId, useImperativeHandle, useRef } from 'react'
import clsx from '../utils/clsx'
import './checkbox.css'

const Checkbox = forwardRef(
  (
    {
      id,
      label,
      description,
      className,
      disabled = false,
      indeterminate = false,
      ...inputProps
    },
    ref,
  ) => {
    const autoId = useId()
    const inputId = id ?? autoId
    const descriptionId = description ? `${inputId}-description` : undefined
    const internalRef = useRef(null)

    useEffect(() => {
      if (internalRef.current) {
        internalRef.current.indeterminate = indeterminate
      }
    }, [indeterminate])

    useImperativeHandle(ref, () => internalRef.current, [])

    return (
      <label className={clsx('cbx', disabled && 'cbx--disabled', className)} htmlFor={inputId}>
        <input
          {...inputProps}
          id={inputId}
          ref={internalRef}
          type="checkbox"
          className="cbx__input"
          disabled={disabled}
          aria-describedby={descriptionId}
        />
        <span className="cbx__box" aria-hidden="true">
          <span className="cbx__border" />
          <svg className="cbx__icon" viewBox="0 0 14 10" role="presentation" focusable="false">
            <polyline points="1 5 5 9 13 1" />
          </svg>
        </span>
        {(label || description) && (
          <span className="cbx__text">
            {label && (
              <span className="cbx__label" id={`${inputId}-label`}>
                {label}
              </span>
            )}
            {description && (
              <span className="cbx__description" id={descriptionId}>
                {description}
              </span>
            )}
          </span>
        )}
      </label>
    )
  },
)

Checkbox.displayName = 'Checkbox'

export default Checkbox
