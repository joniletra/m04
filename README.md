Trabalho realizado por: *João Letra*, número **13151**. Informática, 02/12/2026.

# Módulo 04 - React

Este repositório contém os sete exercícios práticos realizados no âmbito do Módulo 04 da unidade curricular de Programação Web.

Os exercícios têm como objetivo aplicar os conceitos fundamentais de React, como componentes, props, estado, formulários, consumo de APIs e navegação entre páginas.

---

## Exercícios Realizados

- **ex01** — First Component (Nível L1)
- **ex02** — Props (Nível L2)
- **ex03** — Component Tree (Nível L2)
- **ex04** — State (Nível L2)
- **ex05** — React Forms (Nível L3)
- **ex06** — useEffect (Nível L3)
- **ex07** — React Router (Nível L3)

---

## Tomadas de Decisão e Aspetos Técnicos

### ex01 — First Component

- **Componentes:** Criação dos componentes `App`, `Header`, `Navigation`, `Main` e `Footer`.
- **Organização:** Utilização do componente `App` para juntar todos os componentes numa única página.
- **JSX:** Utilização de JSX para escrever a estrutura dos componentes React.

### ex02 — Props

- **Componente Reutilizável:** Criação de um componente `ProductCard` para apresentar produtos de uma loja de futebol.
- **Props:** Passagem das propriedades `name`, `price`, `category` e `image` para cada produto.
- **Reutilização:** Utilização do mesmo componente para apresentar chuteiras Nike, chuteiras Adidas e uma bola de futebol.
- **Imagens:** Utilização de fotografias locais guardadas na pasta `public/imagens`.

### ex03 — Component Tree

- **Estrutura de Componentes:** Organização da aplicação através de `App`, `Header`, `ProductList`, `ProductCard` e `Footer`.
- **Lista de Produtos:** Utilização de um array para armazenar as informações dos produtos.
- **Map:** Utilização de `map()` para criar automaticamente os cartões dos produtos.
- **Props:** Passagem das informações de cada produto para o componente `ProductCard`.

### ex04 — State

- **useState:** Utilização do estado React para guardar e atualizar dados.
- **Contador:** Criação de botões para aumentar e diminuir o valor do contador.
- **Lista Dinâmica:** Possibilidade de adicionar e remover elementos de uma lista.
- **Eventos:** Utilização de `onClick` e `onChange` para interagir com a aplicação.
- **Atualização:** A interface é atualizada automaticamente quando o estado muda.

### ex05 — React Forms

- **Formulário:** Criação de um formulário de registo com nome, email e password.
- **Inputs Controlados:** Utilização de `useState` para guardar os valores introduzidos.
- **Validação:** Verificação dos campos obrigatórios, formato básico do email e tamanho mínimo da password.
- **Mensagens:** Apresentação de mensagens de erro ou sucesso.
- **Submit:** Utilização de `onSubmit` e `preventDefault()` para processar o formulário sem recarregar a página.

### ex06 — useEffect

- **API:** Utilização de `fetch()` para obter dados de uma API pública.
- **useEffect:** Execução do pedido à API quando o componente é carregado.
- **useState:** Armazenamento dos utilizadores e do estado do pedido.
- **Estados:** Implementação dos estados `loading`, `success` e `error`.
- **Apresentação:** Utilização de dados fictícios portugueses para apresentar nomes e emails na página após a consulta à API.

### ex07 — React Router

- **Navegação:** Criação de uma aplicação com várias páginas utilizando React Router.
- **Rotas:** Implementação de `/`, `/products`, `/products/:id`, `/contact` e `/about`.
- **Links:** Utilização de `Link` para navegar entre páginas sem recarregar a aplicação.
- **Parâmetros:** Utilização de `useParams()` para identificar o produto selecionado.
- **Produtos:** Apresentação de produtos de futebol com imagens, nomes e preços.
- **SPA:** Organização da aplicação como Single Page Application.

---

## Tecnologias Utilizadas

- **React** — Criação de componentes e interfaces.
- **JavaScript** — Lógica e funcionalidades.
- **JSX** — Estrutura dos componentes React.
- **HTML5 e CSS3** — Estrutura e estilos.
- **Vite** — Criação e execução dos projetos React.
- **React Router** — Navegação entre páginas.
- **Git e GitHub** — Organização e armazenamento dos exercícios.