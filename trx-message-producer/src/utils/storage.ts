import type { DataTypePreferences } from '../types/mapping'

const STORAGE_KEY = 'trx-message-producer-data-types'

export function loadDataTypePreferences(): DataTypePreferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)

    if (!raw) {
      return {}
    }

    const parsed: unknown = JSON.parse(raw)

    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {}
    }

    const preferences: DataTypePreferences = {}

    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === 'boolean') {
        preferences[key] = value
      }
    }

    return preferences
  } catch {
    return {}
  }
}

export function saveDataTypePreferences(preferences: DataTypePreferences): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
}

export function rememberDataType(key: string, isArray: boolean): void {
  const preferences = loadDataTypePreferences()
  preferences[key] = isArray
  saveDataTypePreferences(preferences)
}
