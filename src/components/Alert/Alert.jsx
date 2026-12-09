import clsx from 'clsx'

// Cada variante define cor de fundo, borda, texto e ícone.
const variantes = {
  success: {
    estilo: 'bg-emerald-50 border-emerald-500 text-emerald-800',
    icone: '✓',
    tituloPadrao: 'Sucesso',
  },
  error: {
    estilo: 'bg-red-50 border-red-500 text-red-800',
    icone: '✕',
    tituloPadrao: 'Erro',
  },
  warning: {
    estilo: 'bg-amber-50 border-amber-500 text-amber-800',
    icone: '!',
    tituloPadrao: 'Atenção',
  },
}

function Alert({ variant = 'success', title, onClose, children }) {
  const { estilo, icone, tituloPadrao } = variantes[variant]

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={clsx('flex items-start gap-3 rounded-lg border-l-4 p-4', estilo)}
    >
      <span aria-hidden="true" className="text-lg font-bold leading-6">
        {icone}
      </span>
      <div className="flex-1">
        <p className="font-semibold">{title ?? tituloPadrao}</p>
        {children && <p className="mt-1 text-sm">{children}</p>}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar alerta"
          className="rounded px-1 text-lg leading-6 opacity-70 hover:opacity-100"
        >
          ×
        </button>
      )}
    </div>
  )
}

export default Alert
