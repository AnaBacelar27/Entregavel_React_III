import { useEffect, useState } from 'react'
import Button from '../Button/Button'
import Badge from '../Badge/Badge'
import { formatarPreco } from '../../data/produtos'

function ProdutoCard({ produto, quantidadeNoCarrinho, onAdicionar }) {
  const [adicionado, setAdicionado] = useState(false)

  // Feedback visual: depois de 1,5 s o botão volta ao normal.
  useEffect(() => {
    if (!adicionado) return
    const timer = setTimeout(() => setAdicionado(false), 1500)
    return () => clearTimeout(timer)
  }, [adicionado])

  function handleClick() {
    onAdicionar(produto)
    setAdicionado(true)
  }

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <span className="text-4xl" aria-hidden="true">
          {produto.emoji}
        </span>
        {quantidadeNoCarrinho > 0 && (
          <Badge color="blue">{quantidadeNoCarrinho} no carrinho</Badge>
        )}
      </div>
      <h3 className="mt-3 font-semibold text-slate-900">{produto.nome}</h3>
      <p className="mt-1 text-lg font-bold text-slate-700">
        {formatarPreco(produto.preco)}
      </p>
      <Button
        onClick={handleClick}
        variant={adicionado ? 'success' : 'primary'}
        className="mt-4 w-full"
      >
        {adicionado ? '✓ Adicionado!' : 'Adicionar ao carrinho'}
      </Button>
    </article>
  )
}

export default ProdutoCard
