# 🔐 Sistema de Segurança — Autenticação com Bloqueio em JavaScript
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

Projeto educacional desenvolvido utilizando **HTML, CSS e JavaScript**, com o objetivo de simular um **terminal de alta segurança com controle de acesso por tentativas limitadas**.

O sistema foi inspirado em um cenário real de segurança, onde o usuário precisa inserir corretamente suas credenciais dentro de um número restrito de tentativas.

---

# 🎯 Objetivo do Projeto

Este projeto tem como finalidade:

* Desenvolver um **sistema de login com validação**
* Utilizar o **laço `do...while` na prática**
* Trabalhar com **controle de tentativas**
* Implementar **lógica condicional**
* Simular um **sistema de segurança real**
* Integrar **HTML, CSS e JavaScript**

---

# 🧠 Conceitos de Programação Utilizados

Durante o desenvolvimento foram aplicados diversos conceitos importantes:

## Estruturas utilizadas

* Arrays
* Objetos JavaScript
* Estrutura de repetição `do...while`
* Condicionais (`if/else`)
* Funções
* Controle de fluxo

## Recursos de Interface

* Terminal estilizado (simulação)
* Feedback visual de erro e sucesso
* Mensagens dinâmicas
* Interface centralizada

---

# 🛠️ Tecnologias Utilizadas

O projeto foi desenvolvido com as seguintes tecnologias:

* **HTML5** → Estrutura da interface
* **CSS3** → Estilização do terminal
* **JavaScript (Vanilla JS)** → Lógica de autenticação

---

# 📂 Estrutura do Projeto

```
sistema-seguranca/
│
├── index.html
├── style.css
├── script.js
│
└── README.md
```

## Descrição dos arquivos

| Arquivo    | Função                              |
| ---------- | ----------------------------------- |
| index.html | Estrutura do terminal               |
| style.css  | Estilização visual e layout         |
| script.js  | Lógica de autenticação e controle   |

---

# 🖥️ Funcionamento do Sistema

O sistema funciona como um terminal de segurança:

## Etapas:

1. O usuário insere:
   * login
   * senha

2. O sistema valida os dados com base em um banco interno

3. Caso esteja incorreto:
   * o número de tentativas diminui
   * uma mensagem é exibida

4. Caso esteja correto:
   * acesso é liberado

5. Caso atinja o limite:
   * o sistema é bloqueado

---

# 🔁 Lógica com `do...while`

O sistema utiliza o laço `do...while` para garantir que:

* o usuário tente pelo menos uma vez
* o sistema continue executando enquanto houver tentativas

```javascript
do {
  // tentativa de login
} while (!acessoLiberado && tentativas > 0);
```

---

# 👥 Base de Dados de Usuários

Os usuários são armazenados em um **array de objetos**, funcionando como um banco de dados simples:

```javascript
const usuarios = [
  { login: "Radael", senha: "senha123" },
  { login: "Rafaela", senha: "abc456" },
  { login: "Paolla", senha: "pass789" },
  { login: "Brecci", senha: "senha1011" },
  { login: "Zanetti", senha: "senha1213" },
  { login: "Stefanny", senha: "senha1415" },
  { login: "Felipe", senha: "senha1617" },
  { login: "Isabella", senha: "senha1819" },
  { login: "Lucas", senha: "senha2021" },
  { login: "Marcos", senha: "senha2223" }
];
```

---

# ⚠️ Regras do Sistema

O sistema segue regras específicas de segurança:

* 🔐 Máximo de **3 tentativas**
* ❌ A cada erro → diminui 1 tentativa
* ✅ Se acertar → **"Acesso Liberado"**
* 🚫 Se esgotar → **"SISTEMA BLOQUEADO - Procure o Suporte"**

---

# 🎨 Estilização (CSS)

O design foi inspirado em um **terminal hacker/segurança**.

Principais características:

* fundo escuro
* tipografia estilo terminal
* cores em verde neon
* centralização do conteúdo
* aparência minimalista

Exemplo:

```css
background: #060c18;
color: #00ff88;
font-family: 'Courier New', monospace;
```

---

# 📱 Responsividade

O sistema foi desenvolvido para funcionar em:

* 💻 Desktop
* 📱 Dispositivos móveis

A interface se adapta mantendo a centralização e legibilidade.

---

# 📚 Aprendizados da Atividade

Durante o desenvolvimento foram trabalhados:

* lógica de autenticação
* controle de repetição com `do...while`
* manipulação de dados com arrays
* validação de entrada do usuário
* organização de código
* criação de interfaces simples e funcionais


---


# 👩‍💻 Autora

**Paolla Paula Veronez**

Estudante de Desenvolvimento de Sistemas

Projeto desenvolvido para fins educacionais utilizando **HTML, CSS e JavaScript**.
