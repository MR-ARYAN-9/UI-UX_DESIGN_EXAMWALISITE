export function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function classNames(...classes: (string | undefined | false)[]): string {
  return cn(...classes)
}
