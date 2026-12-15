type ClassName = string | false | undefined

export function cn(...classNames: ClassName[]): string {
  return classNames.filter(Boolean).join(' ')
}
