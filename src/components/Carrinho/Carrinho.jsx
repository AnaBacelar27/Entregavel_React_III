import Button from '../Button/Button'
import { formatarPreco } from '../../data/produtos'

function Carrinho({ itens, total, onAdicionar, onRemover, onExcluir, onLimpar }) {
  if (itens.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-500">
        Seu carrinho está vazio. Adicione um produto para começar.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <ul className="flex flex-col divide-y divide-slate-100">
        {itens.map((item) => (
          <li key={item.id} className="flex items-center gap-3 py-3">
            <span className="text-2xl" aria-hidden="true">
              {item.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-slate-900">{item.nome}</p>
              <p className="text-sm text-slate-500">
                {formatarPreco(item.preco)} cada
              </p>
            </div>
            <div className="flex items-center gap-1">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onRemover(item.id)}
                aria-label={`Remover uma unidade de ${item.nome}`}
              >
                −
              </Button>
              <span className="w-6 text-center tabular-nums">{item.quantidade}</span>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onAdicionar(item)}
                aria-label={`Adicionar uma unidade de ${item.nome}`}
              >
                +
              </Button>
            </div>
            <p className="w-24 text-right font-semibold tabular-nums">
              {formatarPreco(item.preco * item.quantidade)}
            </p>
            <button
              type="button"
              onClick={() => onExcluir(item.id)}
              aria-label={`Excluir ${item.nome} do carrinho`}
              className="rounded px-1 text-slate-400 hover:text-red-600"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-slate-200 pt-4">
        <Button size="sm" variant="outline" onClick={onLimpar}>
          Esvaziar carrinho
        </Button>
        <p className="text-lg">
          Total: <strong className="tabular-nums">{formatarPreco(total)}</strong>
        </p>
      </div>
    </div>
  )
}

export default Carrinho
