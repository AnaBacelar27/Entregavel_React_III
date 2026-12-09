import clsx from 'clsx'

const cores = {
  blue: 'bg-blue-100 text-blue-800',
  green: 'bg-emerald-100 text-emerald-800',
  red: 'bg-red-100 text-red-800',
  yellow: 'bg-amber-100 text-amber-800',
  gray: 'bg-slate-100 text-slate-700',
}

function Badge({ color = 'gray', className, children }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        cores[color],
        className,
      )}
    >
      {children}
    </span>
  )
}

export default Badge
