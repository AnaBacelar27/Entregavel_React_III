import clsx from 'clsx'

// Classes completas escritas por extenso para o Tailwind encontrá-las no código.
// Montar nomes como `bg-${cor}-500` não funciona: o Tailwind não gera essas classes.
const variantes = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500',
  secondary:
    'bg-slate-200 text-slate-800 hover:bg-slate-300 focus-visible:ring-slate-400',
  success:
    'bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:ring-emerald-500',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500',
  outline:
    'border border-blue-600 text-blue-600 hover:bg-blue-50 focus-visible:ring-blue-500',
}

const tamanhos = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variantes[variant],
        tamanhos[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
