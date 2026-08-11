import { useCallback, useEffect, useMemo, useState } from 'react'
import { sendTransactionMessage } from '../api/sendMessage'
import type { FieldState, FormState, MappingEntry } from '../types/mapping'
import { buildApiPayload, validateFormState } from '../utils/buildPayload'
import { loadMappingEntries } from '../utils/parseMapping'
import { loadDataTypePreferences, rememberDataType } from '../utils/storage'
import { FieldInput } from './FieldInput'

function createInitialFormState(
  entries: MappingEntry[],
  preferences: Record<string, boolean>,
): FormState {
  const state: FormState = {}

  for (const { key } of entries) {
    const isArray = preferences[key] ?? false
    state[key] = {
      isArray,
      value: isArray ? [''] : '',
    }
  }

  return state
}

export function MappingForm() {
  const [entries, setEntries] = useState<MappingEntry[]>([])
  const [formState, setFormState] = useState<FormState>({})
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function loadConfig() {
      setLoading(true)
      setLoadError(null)

      try {
        const mappingEntries = await loadMappingEntries()

        if (cancelled) {
          return
        }

        const preferences = loadDataTypePreferences()
        setEntries(mappingEntries)
        setFormState(createInitialFormState(mappingEntries, preferences))
      } catch (error) {
        if (!cancelled) {
          setLoadError(error instanceof Error ? error.message : 'Failed to load mapping file')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadConfig()

    return () => {
      cancelled = true
    }
  }, [])

  const previewPayload = useMemo(
    () => buildApiPayload(entries, formState),
    [entries, formState],
  )

  const updateField = useCallback((key: string, next: FieldState) => {
    rememberDataType(key, next.isArray)
    setFormState((current) => ({ ...current, [key]: next }))
    setSubmitError(null)
    setSubmitSuccess(null)
  }, [])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitError(null)
    setSubmitSuccess(null)

    const validationError = validateFormState(entries, formState)

    if (validationError) {
      setSubmitError(validationError)
      return
    }

    const payload = buildApiPayload(entries, formState)

    setIsSubmitting(true)

    try {
      const response = await sendTransactionMessage(payload)

      if (!response.ok) {
        const responseText = await response.text()
        throw new Error(
          responseText || `Request failed with status ${response.status}`,
        )
      }

      setSubmitSuccess('Transaction message sent successfully.')
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Failed to send transaction message',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return <p className="status-message">Loading mapping-values.txt…</p>
  }

  if (loadError) {
    return (
      <div className="status-panel error">
        <h2>Configuration error</h2>
        <p>{loadError}</p>
        <p className="hint">
          Place <code>mapping-values.txt</code> in the app working directory (public folder for
          development).
        </p>
      </div>
    )
  }

  return (
    <form className="mapping-form" onSubmit={handleSubmit}>
      <div className="fields-grid">
        {entries.map(({ code, key }) => (
          <FieldInput
            key={key}
            fieldKey={key}
            code={code}
            state={formState[key]}
            onChange={(next) => updateField(key, next)}
          />
        ))}
      </div>

      <section className="preview-panel">
        <h2>Request preview</h2>
        <pre>{JSON.stringify(previewPayload, null, 2)}</pre>
      </section>

      {submitError && (
        <div className="status-panel error" role="alert">
          {submitError}
        </div>
      )}

      {submitSuccess && (
        <div className="status-panel success" role="status">
          {submitSuccess}
        </div>
      )}

      <button type="submit" className="primary-button" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Send'}
      </button>
    </form>
  )
}
