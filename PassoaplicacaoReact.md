# Utilizando-React

# Minha Primeira Aplicação React

Este projeto é uma aplicação simples desenvolvida com **React**, com o objetivo de demonstrar conceitos básicos como componentes, estado (`useState`) e interação com o usuário.

---

## Funcionalidades

* Exibição de mensagem **Hello World**
* Contador interativo
* Botão para **aumentar** o valor
* Botão para **diminuir** o valor
* Layout centralizado com cor de fundo personalizada

---

## Tecnologias utilizadas

* React
* JavaScript (ES6+)
* CSS

---

## Como executar o projeto

Siga os passos abaixo:

```bash
# Criar o projeto com Vite
npm create vite@latest meu-app
cd meu-app

# Instalar dependências
npm install

# Rodar o projeto
npm run dev
```

Depois, acesse no navegador:

```
http://localhost:5173
```

---

## Estrutura do projeto

```
src/
 ├── App.jsx
 ├── App.css
 └── main.jsx
```

---

## Código principal

### App.jsx

```jsx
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
```

---

### App.css

```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #1e3c72;
  color: white;
}

.container {
  text-align: center;
  margin-top: 50px;
}
```

---

## Resultado esperado

A aplicação exibirá:

* Título da aplicação
* Mensagem "Hello World"
* Valor do contador
* Botões para interação

---

## Objetivo do projeto

Este projeto tem como finalidade:

* Praticar conceitos básicos do React
* Entender o uso de estado com `useState`
* Criar uma interface simples e funcional
* Servir como base para projetos mais avançados

---

## Autor
Aluno: Clauciano Dias dos Santos Weber
Projeto desenvolvido para fins acadêmicos.

---
