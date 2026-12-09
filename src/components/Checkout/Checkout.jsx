import { useState } from 'react'
import Alert from '../Alert/Alert'
import Button from '../Button/Button'
import Input from '../Input/Input'
import { formatarPreco } from '../../data/produtos'

const dadosIniciais = { nome: '', email: '' }

function validar(dados) {
  const erros = {}
  if (dados.nome.trim() === '') {
    erros.nome = 'O nome é obrigatório.'
  }
  if (dados.email.trim() !== '' && !/^\S+@\S+\.\S+$/.test(dados.email)) {
    erros.email = 'Digite um e-mail válido, como nome@exemplo.com.'
  }
  return erros
}

function Checkout({ total, carrinhoVazio, onFinalizar }) {
  const [dados, setDados] = useState(dadosIniciais)
  const [erros, setErros] = useState({})
  const [pedido, setPedido] = useState(null)

  function handleChange(evento) {
    const { name, value } = evento.target
    // Spread: copia os dados atuais e troca só o campo alterado.
    setDados((atual) => ({ ...atual, [name]: value }))
    // Apaga o erro do campo assim que a pessoa volta a digitar.
    if (erros[name]) {
      setErros((atual) => ({ ...atual, [name]: undefined }))
    }
  }

  function handleSubmit(evento) {
    evento.preventDefault()
    const novosErros = validar(dados)
    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) return

    setPedido({ nome: dados.nome.trim(), total })
    setDados(dadosIniciais)
    onFinalizar()
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      {pedido && (
        <Alert variant="success" title="Pedido confirmado!" onClose={() => setPedido(null)}>
          Tudo certo, {pedido.nome}! Seu pedido de {formatarPreco(pedido.total)} foi
          recebido.
        </Alert>
      )}

      <Input
        label="Nome completo *"
        name="nome"
        value={dados.nome}
        onChange={handleChange}
        error={erros.nome}
        placeholder="Como está no documento"
        autoComplete="name"
      />
      <Input
        label="E-mail (opcional)"
        name="email"
        type="email"
        value={dados.email}
        onChange={handleChange}
        error={erros.email}
        placeholder="nome@exemplo.com"
        autoComplete="email"
      />

      {carrinhoVazio && !pedido && (
        <Alert variant="warning" title="Carrinho vazio">
          Adicione pelo menos um produto para finalizar a compra.
        </Alert>
      )}

      <Button type="submit" variant="success" size="lg" disabled={carrinhoVazio}>
        Finalizar compra · {formatarPreco(total)}
      </Button>
    </form>
  )
}

export default Checkout
