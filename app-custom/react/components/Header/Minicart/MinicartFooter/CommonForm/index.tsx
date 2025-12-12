import React from 'react'
import { TailSpin } from 'react-loader-spinner'
import { useCssHandles } from 'vtex.css-handles'

interface CommonFormProps {
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  closeErrorMessage?: React.MouseEventHandler<HTMLButtonElement>
  value: string
  label: string
  id: string
  placeholder: string
  error?: boolean
  errorMessage?: string
  isLoading: boolean
}

const HANDLES_FORM = [
  'CommonForm',
  'CommonForm_label',
  'CommonForm_input',
  'CommonForm_inputContainer',
  'CommonForm_button',
  'CommonForm_errorMessage',
  'CommonForm_errorButton',
] as const

export const CommonForm = ({
  onSubmit,
  onChange,
  closeErrorMessage,
  value,
  label,
  id,
  placeholder,
  error,
  errorMessage,
  isLoading,
}: CommonFormProps) => {
  const { handles } = useCssHandles(HANDLES_FORM)
  const settings = {
    height: '20',
    width: '20',
    color: '#fafafa',
    ariaLabel: 'tail-spin-loading',
    radius: '1',
    visible: true,
  }
  return (
    <form className={handles.CommonForm} onSubmit={onSubmit}>
      <label className={handles.CommonForm_label} htmlFor={id}>
        {label}
      </label>
      <div className={handles.CommonForm_inputContainer}>
        <input
          className={handles.CommonForm_input}
          type="text"
          id={id}
          placeholder={placeholder}
          onChange={onChange}
          value={value}
        />
        <button className={handles.CommonForm_button} type="submit">
          {isLoading ? <TailSpin {...settings} /> : 'ok'}
        </button>

        {error && (
          <span className={handles.CommonForm_errorMessage}>
            {errorMessage}{' '}
            <button
              className={handles.CommonForm_errorButton}
              onClick={closeErrorMessage}
            >
              X
            </button>
          </span>
        )}
      </div>
    </form>
  )
}
