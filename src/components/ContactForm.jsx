import { useState } from 'react'

const initialValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateField(name, value) {
  const trimmedValue = value.trim()

  if (!trimmedValue) {
    return 'This field is required.'
  }

  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
    return 'Enter a valid email address.'
  }

  if (name === 'message' && trimmedValue.length < 15) {
    return 'Message should be at least 15 characters.'
  }

  return ''
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  showFeedback,
  as = 'input',
}) {
  const Component = as
  const inputType = id === 'email' ? 'email' : 'text'

  return (
    <div className="form-field">
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <Component
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className={`form-control${error ? ' is-invalid' : ''}`}
        type={as === 'input' ? inputType : undefined}
        rows={as === 'textarea' ? 5 : undefined}
        required
        aria-invalid={error ? 'true' : 'false'}
      />
      <div className={`validation-message${showFeedback ? ' visible' : ''}`}>
        {error || 'Looks good.'}
      </div>
    </div>
  )
}

function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitState, setSubmitState] = useState('idle')

  function runValidation(nextValues) {
    return Object.fromEntries(
      Object.entries(nextValues).map(([key, value]) => [
        key,
        validateField(key, value),
      ]),
    )
  }

  function handleChange(event) {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    const nextError = validateField(name, value)
    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: nextError,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitted(true)

    const nextErrors = runValidation(values)
    setErrors(nextErrors)

    const hasErrors = Object.values(nextErrors).some(Boolean)

    if (hasErrors) {
      setSubmitState('error')
      return
    }

    setSubmitState('success')
    setValues(initialValues)
    setErrors({})
    setIsSubmitted(false)
  }

  const showFieldError = (fieldName) => isSubmitted || values[fieldName].length > 0

  return (
    <form className="contact-form card" onSubmit={handleSubmit} noValidate>
      <div className="card-body">
        <h3 className="section-card-title">Send a Message</h3>
        <p className="section-card-copy">
          This form demonstrates controlled inputs, instant validation feedback,
          and React form submission handling.
        </p>
        {submitState === 'success' ? (
          <p className="form-status form-status-success">
            Thanks. Your message is ready to send.
          </p>
        ) : null}
        {submitState === 'error' ? (
          <p className="form-status form-status-error">
            Please fix the highlighted fields before submitting.
          </p>
        ) : null}

        <Field
          id="name"
          label="Name"
          value={values.name}
          error={showFieldError('name') ? errors.name : ''}
          showFeedback={showFieldError('name')}
          onChange={handleChange}
        />
        <Field
          id="email"
          label="Email"
          value={values.email}
          error={showFieldError('email') ? errors.email : ''}
          showFeedback={showFieldError('email')}
          onChange={handleChange}
        />
        <Field
          id="subject"
          label="Subject"
          value={values.subject}
          error={showFieldError('subject') ? errors.subject : ''}
          showFeedback={showFieldError('subject')}
          onChange={handleChange}
        />
        <Field
          id="message"
          label="Message"
          value={values.message}
          error={showFieldError('message') ? errors.message : ''}
          showFeedback={showFieldError('message')}
          onChange={handleChange}
          as="textarea"
        />

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Submit form
          </button>
        </div>
      </div>
    </form>
  )
}

export default ContactForm
