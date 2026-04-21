import { useState } from 'react'
import './App.css'

function App() {
  const [contador, setContador] = useState(0)

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Minha Primeira Aplicação React</h1>
      <p>Hello World!</p>

      <h2>Contador: {contador}</h2>

      <button onClick={() => setContador(contador + 1)}>
        Aumentar
      </button>

      <button onClick={() => setContador(contador - 1)} style={{ marginLeft: '10px' }}>
        Diminuir
      </button>
      <p>Está tela é minha primeira Aplicação com react!</p>
      <p>
        Como funciona o React?
        O React cria um DOM virtual na memória.

        Em vez de manipular diretamente o DOM do navegador, o React cria um DOM virtual na memória, onde realiza todas as manipulações necessárias antes de efetuar as alterações no DOM do navegador.

        React só altera o que precisa ser alterado!
      </p>

    </div>
  )
}

export default App
