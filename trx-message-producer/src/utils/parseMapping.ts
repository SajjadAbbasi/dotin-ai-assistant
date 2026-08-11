import type { MappingEntry } from '../types/mapping'

const MAPPING_FILE = '/mapping-values.txt'

export async function loadMappingEntries(): Promise<MappingEntry[]> {
  const response = await fetch(MAPPING_FILE)

  if (!response.ok) {
    throw new Error(
      `Failed to load mapping-values.txt (${response.status} ${response.statusText})`,
    )
  }

  const text = await response.text()
  return parseMappingText(text)
}

export function parseMappingText(text: string): MappingEntry[] {
  const entries: MappingEntry[] = []
  const seenKeys = new Set<string>()
  const seenCodes = new Set<string>()

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim()

    if (!line || line.startsWith('#')) {
      continue
    }

    const separatorIndex = line.indexOf(':')

    if (separatorIndex <= 0 || separatorIndex === line.length - 1) {
      throw new Error(`Invalid mapping line: "${line}". Expected format code:key`)
    }

    const code = line.slice(0, separatorIndex).trim()
    const key = line.slice(separatorIndex + 1).trim()

    if (!code || !key) {
      throw new Error(`Invalid mapping line: "${line}". Expected format code:key`)
    }

    if (seenCodes.has(code)) {
      throw new Error(`Duplicate code "${code}" in mapping-values.txt`)
    }

    if (seenKeys.has(key)) {
      throw new Error(`Duplicate key "${key}" in mapping-values.txt`)
    }

    seenCodes.add(code)
    seenKeys.add(key)
    entries.push({ code, key })
  }

  if (entries.length === 0) {
    throw new Error('mapping-values.txt contains no valid entries')
  }

  return entries
}
