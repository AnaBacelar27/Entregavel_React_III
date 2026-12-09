export const produtos = [
  { id: 1, nome: 'Caderno universitário', preco: 24.9, emoji: '📓' },
  { id: 2, nome: 'Caneta gel (kit com 3)', preco: 12.5, emoji: '🖊️' },
  { id: 3, nome: 'Mochila', preco: 149.9, emoji: '🎒' },
  { id: 4, nome: 'Garrafa térmica', preco: 59.0, emoji: '🧴' },
  { id: 5, nome: 'Fone de ouvido', preco: 89.9, emoji: '🎧' },
  { id: 6, nome: 'Marca-texto (kit com 4)', preco: 18.0, emoji: '🖍️' },
]

const formatador = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatarPreco(valor) {
  return formatador.format(valor)
}
