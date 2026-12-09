import { useId } from 'react'
import clsx from 'clsx'

function Input({ label, error, helper, className, id, ...props }) {
  const idGerado = useId()
  const inputId = id ?? idGerado
  const mensagemId = `${inputId}-mensagem`
  const mensagem = error || helper

  return (
    <div className={clsx('flex flex-col gap-1', className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={mensagem ? mensagemId : undefined}
        className={clsx(
          'w-full rounded-lg border px-3 py-2 text-slate-900 placeholder:text-slate-400',
          'focus:outline-none focus:ring-2',
          error
            ? 'border-red-500 focus:ring-red-200'
            : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200',
        )}
        {...props}
      />
      {mensagem && (
        <p
          id={mensagemId}
          className={clsx('text-sm', error ? 'text-red-600' : 'text-slate-500')}
        >
          {mensagem}
        </p>
      )}
    </div>
  )
}

export default Input
