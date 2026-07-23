import type { ComponentProps } from 'react'

type FormFieldProps = ComponentProps<'input'> & { error?: string, hint?: string, label: string}

export function FormField({ error, hint, id, label, ...inputProps}: FormFieldProps) {
  const descriptionId = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input {...inputProps} id={id} aria-describedby={descriptionId} aria-invalid={Boolean(error)} />
      {error && (
        <span id={descriptionId} className="field-error">
          {error}
        </span>
      )}
      {!error && hint && (
        <span id={descriptionId} className="field-hint">
          {hint}
        </span>
      )}
    </div>
  )
}
