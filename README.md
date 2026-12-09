# Entregável 3 – App Interativa com Estado (Carrinho de Compras)

Disciplina: **Desenvolvimento de Interfaces Dinâmicas e Reativas**

Loja virtual simples feita com React, **Vite** e **Tailwind CSS**. Tem um contador com `useState`, um carrinho de compras com estado gerenciado e um formulário de checkout com validação e feedback visual.

## Como executar

```bash
npm install
npm run dev
```

Depois abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Estrutura do projeto

```
src/
├── components/
│   ├── Contador/Contador.jsx        → Parte 1: contador com useState
│   ├── ProdutoCard/ProdutoCard.jsx  → card do produto com feedback no botão
│   ├── Carrinho/Carrinho.jsx        → lista de itens, quantidades e total
│   ├── Checkout/Checkout.jsx        → Parte 3: formulário com validação
│   ├── Alert/  Badge/  Button/  Input/   → biblioteca UI do Entregável 2
├── data/produtos.js                 → lista de produtos e formatação em R$
├── App.jsx                          → guarda o estado do carrinho e as funções
├── index.css                        → diretivas do Tailwind
└── main.jsx
```

## O que foi feito

### Parte 1 – Contador
- `const [contador, setContador] = useState(0)`: o `useState` devolve o valor atual e a função que o atualiza.
- Botões de aumentar, diminuir e zerar. Eles usam a forma `setContador((valor) => valor + 1)`, que sempre parte do valor mais recente.
- Um `console.log` mostra no console do navegador cada nova renderização. Assim dá para ver que **toda mudança de estado faz o componente ser renderizado de novo**.
  - Obs.: em modo de desenvolvimento o `<StrictMode>` renderiza duas vezes de propósito para ajudar a achar erros. Por isso o log pode aparecer duplicado.

### Parte 2 – Carrinho de compras
O estado do carrinho fica no `App` (`useState([])`) e é passado por props para os outros componentes. Todas as funções criam **um array novo** em vez de alterar o antigo:

| Função | Como atualiza o estado |
| --- | --- |
| `adicionarItem` | Item novo: `[...atual, { ...produto, quantidade: 1 }]`. Item que já existe: `map` + `{ ...item, quantidade: item.quantidade + 1 }` |
| `removerItem` | `map` diminuindo a quantidade + `filter` para tirar o item quando chega a zero |
| `excluirItem` | `filter` tirando o produto |
| `limparCarrinho` | `setCarrinho([])` |

- **Valor total:** calculado com `reduce` a partir do estado, sem precisar de outro `useState`.
- **Feedback visual:** ao clicar em "Adicionar ao carrinho", o botão fica verde com "✓ Adicionado!" por 1,5 segundo. Um `useEffect` com `setTimeout` (e limpeza com `clearTimeout`) faz o botão voltar ao normal. O card também mostra um badge com a quantidade no carrinho, e o cabeçalho mostra o total de itens.

### Parte 3 – Checkout com validação
- Os campos usam um único estado em objeto, atualizado com spread: `setDados((atual) => ({ ...atual, [name]: value }))`.
- Ao enviar com o **nome vazio**, o campo ganha **borda vermelha** (`border-red-500`) e a mensagem "O nome é obrigatório." em vermelho (`text-red-600`). O e-mail é opcional, mas, se for preenchido, precisa ser válido.
- O erro some quando a pessoa volta a digitar no campo.
- Com tudo certo, aparece um `Alert` verde de confirmação e o carrinho é esvaziado. Se o carrinho estiver vazio, aparece um aviso amarelo e o botão fica desabilitado.

## Parte 4 – Reflexão

**Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?**

O React decide se precisa renderizar o componente de novo **comparando a referência** do estado antigo com a do novo (com `Object.is`). Ele não olha item por item dentro do array, porque isso seria lento.

Quando fazemos `carrinho.push(item)`, o array muda por dentro, mas **continua sendo o mesmo objeto na memória**. Isso causa vários problemas:

1. **A tela não atualiza.** Se chamarmos `setCarrinho(carrinho)` depois do `push`, o React compara a referência antiga com a nova, vê que são iguais e entende que nada mudou. O item está no array, mas não aparece na tela.
2. **Comportamento imprevisível.** Se outra coisa provocar uma renderização depois, o item "aparece do nada". Fica difícil entender o que está acontecendo.
3. **Perde-se o histórico.** O valor anterior foi alterado e não existe mais. Recursos como desfazer, comparar o antes e o depois ou a otimização com `React.memo` dependem de o valor antigo continuar intacto.
4. **Valores antigos guardados em funções mudam sem aviso.** Uma função criada numa renderização anterior enxergaria o array alterado, o que gera bugs difíceis de achar.

O **spread operator** resolve isso criando uma **cópia nova**:

```js
// Errado: altera o array existente, a referência continua a mesma
carrinho.push(item)
setCarrinho(carrinho)

// Certo: cria um array novo com os itens antigos + o novo
setCarrinho([...carrinho, item])

// Para objetos dentro do array, a mesma ideia:
{ ...item, quantidade: item.quantidade + 1 }
```

Como `[...carrinho, item]` é um array novo, a referência muda, o React percebe a diferença e renderiza de novo. O array antigo continua do jeito que estava. Junto com `map` e `filter`, que também devolvem arrays novos, o spread permite tratar o estado como **imutável**: em vez de modificar o estado, sempre criamos uma nova versão dele e entregamos ao React pela função atualizadora (`setCarrinho`). Isso deixa o fluxo de dados previsível: **estado novo → nova renderização → tela atualizada**.
