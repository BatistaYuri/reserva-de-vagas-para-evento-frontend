type FormErrorProps = {
  message: string | null
}

export function FormError({ message }: FormErrorProps) {
  if (!message) {
    return null
  }

  return (
    <p className="form-message form-message--error" role="alert">
      {message}
    </p>
  )
}
