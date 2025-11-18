import type {
  ForwardRefExoticComponent,
  InputHTMLAttributes,
  RefAttributes,
} from 'react'
import CheckboxComponent from './Checkbox.jsx'

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label?: string
  description?: string
  className?: string
  indeterminate?: boolean
}

const Checkbox = CheckboxComponent as ForwardRefExoticComponent<
  CheckboxProps & RefAttributes<HTMLInputElement>
>

export default Checkbox
