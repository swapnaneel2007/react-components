import { useEffect, useState } from 'react';
import Button from './Button';
import './Form.css';

function buildInitialState(fields, initialValues) {
  const state = {};
  for (const field of fields) {
    if (initialValues && initialValues[field.name] !== undefined) {
      state[field.name] = initialValues[field.name];
    } else if (field.type === 'checkbox') {
      state[field.name] = false;
    } else if (field.defaultValue !== undefined) {
      state[field.name] = field.defaultValue;
    } else {
      state[field.name] = '';
    }
  }
  return state;
}

/**
 * Reusable schema-driven Form component with controlled inputs, validation, and dynamic fields.
 */
export default function Form({
  title,
  description,
  fields = [],
  initialValues = null,
  submitLabel = 'Submit',
  resetLabel = 'Reset',
  cancelLabel = 'Cancel',
  onSubmit,
  onCancel,
  isSubmitting = false,
  resetOnSubmit = true,
  className = '',
}) {
  const [values, setValues] = useState(() => buildInitialState(fields, initialValues));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    setValues(buildInitialState(fields, initialValues));
    setErrors({});
    setTouched({});
  }, [initialValues, fields]);

  function validateField(field, value) {
    if (field.required) {
      if (field.type === 'checkbox' && !value) {
        return `${field.label} is required.`;
      }
      if (typeof value === 'string' && !value.trim()) {
        return `${field.label} is required.`;
      }
      if (value === '' || value === null || value === undefined) {
        return `${field.label} is required.`;
      }
    }

    if (field.type === 'email' && typeof value === 'string' && value.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value.trim())) {
        return 'Enter a valid email address.';
      }
    }

    if (field.minLength && typeof value === 'string' && value.trim().length > 0 && value.trim().length < field.minLength) {
      return `${field.label} must be at least ${field.minLength} characters.`;
    }

    if (field.validate) {
      return field.validate(value, values) || '';
    }

    return '';
  }

  function validateAll(currentValues) {
    const nextErrors = {};
    for (const field of fields) {
      const error = validateField(field, currentValues[field.name]);
      if (error) {
        nextErrors[field.name] = error;
      }
    }
    return nextErrors;
  }

  function handleChange(field, event) {
    const nextValue = field.type === 'checkbox' ? event.target.checked : event.target.value;
    setValues((prev) => ({ ...prev, [field.name]: nextValue }));

    if (touched[field.name]) {
      const fieldError = validateField(field, nextValue);
      setErrors((prevErrors) => {
        const copy = { ...prevErrors };
        if (fieldError) {
          copy[field.name] = fieldError;
        } else {
          delete copy[field.name];
        }
        return copy;
      });
    }
  }

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field.name]: true }));
    const fieldError = validateField(field, values[field.name]);
    setErrors((prev) => {
      const copy = { ...prev };
      if (fieldError) {
        copy[field.name] = fieldError;
      } else {
        delete copy[field.name];
      }
      return copy;
    });
  }

  function handleReset() {
    setValues(buildInitialState(fields, initialValues));
    setErrors({});
    setTouched({});
  }

  function handleSubmit(event) {
    event.preventDefault();
    const allTouched = {};
    for (const field of fields) {
      allTouched[field.name] = true;
    }
    setTouched(allTouched);

    const validationErrors = validateAll(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmit?.(values);

    if (resetOnSubmit) {
      setValues(buildInitialState(fields, null));
      setErrors({});
      setTouched({});
    }
  }

  return (
    <form className={`reusable-form ${className}`.trim()} onSubmit={handleSubmit} noValidate>
      {(title || description) && (
        <div className="reusable-form__header">
          {title && <h3 className="reusable-form__title">{title}</h3>}
          {description && <p className="reusable-form__desc">{description}</p>}
        </div>
      )}

      <div className="reusable-form__grid">
        {fields.map((field) => {
          const error = errors[field.name];
          const fieldId = `field-${field.name}`;
          const sharedProps = {
            id: fieldId,
            name: field.name,
            disabled: isSubmitting || field.disabled,
            onChange: (e) => handleChange(field, e),
            onBlur: () => handleBlur(field),
            'aria-invalid': Boolean(error) || undefined,
            'aria-describedby': error ? `${fieldId}-error` : field.helpText ? `${fieldId}-help` : undefined,
          };

          if (field.type === 'checkbox') {
            return (
              <div
                key={field.name}
                className={`form-field form-field--checkbox ${field.fullWidth !== false ? 'form-field--full' : ''}`}
              >
                <label className="checkbox-label" htmlFor={fieldId}>
                  <input
                    {...sharedProps}
                    type="checkbox"
                    checked={Boolean(values[field.name])}
                  />
                  <span>
                    {field.label}
                    {field.required && <span className="form-field__required">*</span>}
                  </span>
                </label>
                {field.helpText && !error && (
                  <p id={`${fieldId}-help`} className="form-field__help">
                    {field.helpText}
                  </p>
                )}
                {error && (
                  <p id={`${fieldId}-error`} className="form-field__error" role="alert">
                    {error}
                  </p>
                )}
              </div>
            );
          }

          return (
            <div
              key={field.name}
              className={`form-field ${field.fullWidth ? 'form-field--full' : ''}`}
            >
              <label className="form-field__label" htmlFor={fieldId}>
                {field.label}
                {field.required && <span className="form-field__required">*</span>}
              </label>

              {field.type === 'textarea' ? (
                <textarea
                  {...sharedProps}
                  className={`form-field__control ${error ? 'form-field__control--error' : ''}`}
                  rows={field.rows || 3}
                  placeholder={field.placeholder || ''}
                  value={values[field.name]}
                />
              ) : field.type === 'select' ? (
                <select
                  {...sharedProps}
                  className={`form-field__control ${error ? 'form-field__control--error' : ''}`}
                  value={values[field.name]}
                >
                  <option value="">{field.placeholder || 'Select an option'}</option>
                  {(field.options || []).map((opt) => {
                    const optionValue = typeof opt === 'object' ? opt.value : opt;
                    const optionLabel = typeof opt === 'object' ? opt.label : opt;
                    return (
                      <option key={optionValue} value={optionValue}>
                        {optionLabel}
                      </option>
                    );
                  })}
                </select>
              ) : (
                <input
                  {...sharedProps}
                  type={field.type || 'text'}
                  className={`form-field__control ${error ? 'form-field__control--error' : ''}`}
                  placeholder={field.placeholder || ''}
                  value={values[field.name]}
                />
              )}

              {field.helpText && !error && (
                <p id={`${fieldId}-help`} className="form-field__help">
                  {field.helpText}
                </p>
              )}
              {error && (
                <p id={`${fieldId}-error`} className="form-field__error" role="alert">
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="reusable-form__actions">
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={handleReset} disabled={isSubmitting}>
          {resetLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel} disabled={isSubmitting}>
            {cancelLabel}
          </Button>
        )}
      </div>
    </form>
  );
}
