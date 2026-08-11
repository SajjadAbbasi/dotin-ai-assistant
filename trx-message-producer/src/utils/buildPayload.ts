import type { ApiPayload, FieldState, MappingEntry } from '../types/mapping'

export function buildApiPayload(
  entries: MappingEntry[],
  formState: Record<string, FieldState>,
): ApiPayload {
  const payload: ApiPayload = {}

  for (const { code, key } of entries) {
    const field = formState[key]

    if (!field) {
      continue
    }

    if (field.isArray) {
      payload[code] = field.value as string[]
    } else {
      payload[code] = field.value as string
    }
  }

  return payload
}

export function validateFormState(
  entries: MappingEntry[],
  formState: Record<string, FieldState>,
): string | null {
  for (const { key } of entries) {
    const field = formState[key]

    if (!field) {
      return `Missing value for "${key}"`
    }

    if (field.isArray) {
      const values = field.value as string[]

      if (values.length === 0) {
        return `Enter at least one value for "${key}"`
      }

      if (values.some((item) => item.trim() === '')) {
        return `Remove empty values for "${key}"`
      }
    } else if ((field.value as string).trim() === '') {
      return `Enter a value for "${key}"`
    }
  }

  return null
}
