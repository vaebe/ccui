export function tokenCount(value?: number) {
  return value != null && Number.isSafeInteger(value) && value >= 0 ? value : undefined
}
