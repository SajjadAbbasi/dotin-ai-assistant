export interface MappingEntry {
  code: string
  key: string
}

export type FieldValue = string | string[]

export interface FieldState {
  isArray: boolean
  value: FieldValue
}

export type FormState = Record<string, FieldState>

export type DataTypePreferences = Record<string, boolean>

export type ApiPayload = Record<string, string | string[]>
