import React, { InputHTMLAttributes, RefAttributes } from 'react'

type CheckboxBaseProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

export type CheckboxProps = CheckboxBaseProps & {
  label?: string
  description?: string
  className?: string
  indeterminate?: boolean
}

declare const Checkbox: React.ForwardRefExoticComponent<CheckboxProps & RefAttributes<HTMLInputElement>>

export default Checkbox
