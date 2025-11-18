type ClassValue = string | undefined | null | false

const clsx = (...values: ClassValue[]) => values.filter(Boolean).join(' ')

export default clsx
