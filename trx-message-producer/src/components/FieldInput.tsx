import { useId } from 'react'
import type { FieldState } from '../types/mapping'

interface FieldInputProps {
  fieldKey: string
  code: string
  state: FieldState
  onChange: (next: FieldState) => void
}

export function FieldInput({ fieldKey, code, state, onChange }: FieldInputProps) {
  const checkboxId = useId()

  const handleArrayToggle = (isArray: boolean) => {
    onChange({
      isArray,
      value: isArray ? [''] : '',
    })
  }

  const handleStringChange = (value: string) => {
    onChange({ ...state, value })
  }

  const handleArrayItemChange = (index: number, value: string) => {
    const current = state.value as string[]
    const next = [...current]
    next[index] = value
    onChange({ ...state, value: next })
  }

  const addArrayItem = () => {
    const current = state.value as string[]
    onChange({ ...state, value: [...current, ''] })
  }

  const removeArrayItem = (index: number) => {
    const current = state.value as string[]
    const next = current.filter((_, itemIndex) => itemIndex !== index)
    onChange({ ...state, value: next.length > 0 ? next : [''] })
  }

  return (
    <section className="field-card">
      <div className="field-header">
        <div>
          <h2 className="field-title">{fieldKey}</h2>
          <p className="field-meta">Code: {code}</p>
        </div>

        <label className="array-toggle" htmlFor={checkboxId}>
          <input
            id={checkboxId}
            type="checkbox"
            checked={state.isArray}
            onChange={(event) => handleArrayToggle(event.target.checked)}
          />
          <span>Array of strings</span>
        </label>
      </div>

      {state.isArray ? (
        <div className="array-inputs">
          {(state.value as string[]).map((item, index) => (
            <div className="array-row" key={`${fieldKey}-${index}`}>
              <input
                type="text"
                className="text-input"
                value={item}
                placeholder={`${fieldKey} value ${index + 1}`}
                onChange={(event) => handleArrayItemChange(index, event.target.value)}
              />
              <button
                type="button"
                className="icon-button"
                onClick={() => removeArrayItem(index)}
                aria-label={`Remove value ${index + 1} for ${fieldKey}`}
                disabled={(state.value as string[]).length === 1}
              >
                −
              </button>
            </div>
          ))}
          <button type="button" className="secondary-button" onClick={addArrayItem}>
            Add value
          </button>
        </div>
      ) : (
        <input
          type="text"
          className="text-input"
          value={state.value as string}
          placeholder={`Enter ${fieldKey}`}
          onChange={(event) => handleStringChange(event.target.value)}
        />
      )}
    </section>
  )
}
