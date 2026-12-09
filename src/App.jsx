import { useState } from 'react'
import Carrinho from './components/Carrinho/Carrinho'
import Checkout from './components/Checkout/Checkout'
import Contador from './components/Contador/Contador'
import ProdutoCard from './components/ProdutoCard/ProdutoCard'
import { produtos } from './data/produtos'

function Secao({ titulo, descricao, children }) {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">{titulo}</h2>
        {descricao && <p className="text-sm text-slate-500">{descricao}</p>}
      </div>
      {children}
    </section>
  )
}

function App() {
  // Cada item do carrinho: { id, nome, preco, emoji, quantidade }
  const [carrinho, setCarrinho] = useState([])

  // Adicionar: se o produto já está no carrinho, cria uma cópia dele com
  // quantidade + 1; senão, cria um array novo com o item no final.
  function adicionarItem(produto) {
    setCarrinho((atual) => {
      const existe = atual.some((item) => item.id === produto.id)
      if (existe) {
        return atual.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item,
        )
      }
      return [...atual, { ...produto, quantidade: 1 }]
    })
  }

  // Remover uma unidade: diminui a quantidade e tira o item quando chega a zero.
  function removerItem(id) {
    setCarrinho((atual) =>
      atual
        .map((item) =>
          item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item,
        )
        .filter((item) => item.quantidade > 0),
    )
  }

  // Excluir o produto inteiro do carrinho.
  function excluirItem(id) {
    setCarrinho((atual) => atual.filter((item) => item.id !== id))
  }

  function limparCarrinho() {
    setCarrinho([])
  }

  // Valores derivados: calculados a cada renderização a partir do estado.
  const total = carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0,
  )
  const quantidadeTotal = carrinho.reduce((soma, item) => soma + item.quantidade, 0)

  function quantidadeDe(id) {
    return carrinho.find((item) => item.id === id)?.quantidade ?? 0
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 bg-slate-900 text-white shadow">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-bold sm:text-2xl">Papelaria React</h1>
            <p className="text-xs text-slate-400 sm:text-sm">
              Entregável 3 – Estado e interatividade
            </p>
          </div>
          <a
            href="#carrinho"
            className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium hover:bg-white/20"
          >
            🛒 {quantidadeTotal} {quantidadeTotal === 1 ? 'item' : 'itens'}
          </a>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-10">
        <Secao
          titulo="Parte 1 – Contador"
          descricao="Cada clique atualiza o estado e o React renderiza o componente de novo."
        >
          <div className="max-w-xs">
            <Contador />
          </div>
        </Secao>

        <Secao titulo="Parte 2 – Produtos" descricao="Adicione itens ao carrinho.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {produtos.map((produto) => (
              <ProdutoCard
                key={produto.id}
                produto={produto}
                quantidadeNoCarrinho={quantidadeDe(produto.id)}
                onAdicionar={adicionarItem}
              />
            ))}
          </div>
        </Secao>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          <div id="carrinho" className="scroll-mt-24">
            <Secao titulo="Carrinho">
              <Carrinho
                itens={carrinho}
                total={total}
                onAdicionar={adicionarItem}
                onRemover={removerItem}
                onExcluir={excluirItem}
                onLimpar={limparCarrinho}
              />
            </Secao>
          </div>

          <Secao
            titulo="Parte 3 – Checkout"
            descricao="Tente finalizar com o nome vazio para ver a validação."
          >
            <Checkout
              total={total}
              carrinhoVazio={carrinho.length === 0}
              onFinalizar={limparCarrinho}
            />
          </Secao>
        </div>
      </main>

      <footer className="bg-slate-900 py-4 text-center text-sm text-slate-300">
        Desenvolvimento de Interfaces Dinâmicas e Reativas
      </footer>
    </div>
  )
}

export default App
