import { useState } from 'react'
import Button from '../Button/Button'

// Parte 1: contador simples para observar o ciclo de re-renderização.
// Cada chamada de setContador agenda uma nova renderização com o valor novo.
function Contador() {
  const [contador, setContador] = useState(0)

  // Esta linha roda a cada renderização (veja no console do navegador).
  console.log('Contador renderizou com valor:', contador)

  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm text-slate-500">Valor atual</p>
      <p
        className="text-5xl font-bold tabular-nums text-slate-900"
        aria-live="polite"
      >
        {contador}
      </p>
      <div className="flex gap-2">
        <Button
          variant="secondary"
          onClick={() => setContador((valor) => valor - 1)}
          aria-label="Diminuir"
        >
          −
        </Button>
        <Button variant="outline" onClick={() => setContador(0)}>
          Zerar
        </Button>
        <Button
          onClick={() => setContador((valor) => valor + 1)}
          aria-label="Aumentar"
        >
          +
        </Button>
      </div>
    </div>
  )
}

export default Contador
