## 📄 Descrição para o Agente de IA (Front-end)

Você irá continuar um projeto já iniciado em **React com Vite**.  
O objetivo é criar um **front-end básico e funcional** para consumir a API “Guilda API”, que gerencia **jogadores, missões e atribuições de missões**.

---

### 🧱 Tecnologias obrigatórias

- React (com Vite já configurado)
- Axios para todas as requisições HTTP
- JavaScript ou TypeScript
- CSS simples (ou CSS Modules)
- Layout minimalista e limpo

---

### 🔗 Configuração da API

Crie uma instância do Axios:

```ts
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000", // ajustar conforme backend
});
```

---

### ✨ Funcionalidades

#### 👤 Jogadores

A tela de jogadores deve conter:

- **Listagem de jogadores:**
  - `GET /players`
- **Formulário para criar jogador:**
  - `POST /players`
- **Botão para editar jogador:**
  - `PUT /players/:id`
- **Botão para deletar jogador:**
  - `DELETE /players/:id`

#### 🎯 Missões do Jogador

Ao clicar em um jogador, a tela de missões deve permitir:

- **Listar missões do jogador:**
  - `GET /players/:playerId/missions`
- **Atribuir missão a um jogador:**
  - `POST /players/:playerId/missions/:missionId/assign`
- **Iniciar missão:**
  - `PATCH /players/:playerId/missions/:missionId/start`
- **Completar missão:**
  - `PATCH /players/:playerId/missions/:missionId/complete`

---

### 📁 Estrutura de Pastas

A estrutura de pastas a ser seguida é:

```
src/
 ├─ api/
 │   └─ api.js
 ├─ pages/
 │   ├─ Players.jsx
 │   └─ PlayerMissions.jsx
 ├─ components/
 │   ├─ PlayerCard.jsx
 │   └─ MissionCard.jsx
 ├─ App.jsx
 └─ main.jsx
```

---

### 🎨 Layout

O layout deve ser:

- Minimalista e com fundo claro.
- Utilizar cards simples para exibir informações.
- Botões com cores suaves.
- Tipografia limpa e com espaçamento bem definido.

**Exemplo visual:**

- Lista de jogadores em cards.
- Ao clicar em um card, o usuário navega para a tela de missões do jogador.
- **Botões:**
  - ➕ Criar
  - ✏️ Editar
  - 🗑️ Deletar
  - ▶️ Iniciar
  - ✅ Concluir

---

### 🧠 Regras Gerais

- Utilizar **Axios** para todas as requisições HTTP.
- Tratar erros com `try/catch`.
- Exibir um indicador de `loading` simples enquanto os dados são carregados.
- **Não** utilizar bibliotecas de UI pesadas (ex: MUI, Ant Design).

## 🔧 Instruções Avançadas para o Agente de IA (Baseadas na Rubrica do Mini Projeto)

Além das instruções já fornecidas para o front da **Guilda API**, siga também estes critérios de qualidade inspirados no documento de rubrica de Frontend To-Do List.

---

### 📐 Arquitetura e Qualidade de Código

O front deve ser construído com foco em:

- Componentes bem organizados
- Funções claras e reutilizáveis
- Separação entre:
  - Camada de API (axios)
  - Camada de UI (componentes React)
  - Camada de estado (useState, useEffect)

---

### 🧱 HTML e Semântica (Mesmo em React)

Mesmo usando React, a estrutura dos componentes deve respeitar semântica:

- Usar:
  - `<header>`
  - `<main>`
  - `<section>`
  - `<article>`
  - `<form>`
  - `<footer>`

Exemplo:

```jsx
<main>
  <section>
    <article className="player-card">...</article>
  </section>
</main>
```

### 🎨 CSS e Layout

Regras obrigatórias:

- Usar Flexbox ou Grid
- Layout responsivo (Mobile-First)
- Nada de UI pesada (sem MUI, AntD etc.)
- Estilo limpo e moderno

Exemplo:

```css
.container {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .container {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### 📱 Responsividade

O layout deve:

- Nascer para mobile
- Expandir para desktop com media queries
- Manter espaçamento, leitura e acessibilidade

### 🔄 Integração com API

O agente deve:

- Usar Axios
- Tratar erros com `try/catch`
- Mostrar mensagens amigáveis:
  - API offline
  - Erro ao carregar dados
  - Erro ao salvar

Exemplo:

```js
try {
  const res = await api.get("/players");
  setPlayers(res.data);
} catch (err) {
  setError("Erro ao carregar jogadores");
}
```

### ⚡ Manipulação de Estado (sem reload)

Após criar, editar ou deletar:
👉 Atualizar a UI sem recarregar a página

### 🧠 Boas práticas extras

O agente deve:

- Criar componentes reutilizáveis:
  - `PlayerCard`
  - `MissionCard`
  - `Button`
- Usar:
  - Loading
  - Empty state
  - Mensagens de erro

### 🧪 Critérios de Qualidade Esperados

O objetivo do agente é atingir nível:

🟢 **Majestoso** em:

- Semântica
- Layout
- Responsividade
- Integração com API
- Organização do JS/React

### 📦 Extras Opcionais

Se possível, incluir:

- Validação de formulário
- Feedback visual (hover, loading, disabled)
- Transições suaves (CSS)
