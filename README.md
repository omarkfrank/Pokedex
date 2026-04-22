<p align="center">
  <img 
    src="./assets/images/PokédexMark.jpeg" 
    width="100%" 
    alt="Banner da seção"
    style="border-radius: 14px;"
  />
</p>

---

# 📘 Pokédex do Mark

Uma aplicação web moderna desenvolvida em **JavaScript**, **HTML5** e **CSS3**, consumindo a [PokéAPI](https://pokeapi.co/) para exibir uma Pokédex totalmente estilizada, interativa e com foco em desempenho e experiência do usuário.

O projeto utiliza arquitetura modular, animações otimizadas, componentes reutilizáveis e uma camada de serviços para isolamento da lógica de comunicação com APIs externas.

---

## 🚀 Demonstração

<p align="center">
<p align="center">
  <img src="./assets/images/PokedexdoMark.gif" width="100%" />
</p>

---

## 📂 Estrutura do Projeto

```
pokedex/
│
├── src/
│ ├── api/
│ │   └── pokemonService.js
│ ├── components/
│ │ │  ├── Card/
│ │ │  ├── card.js
│ │ │  └── card.css
│ │ ├── Error/
│ │ │   ├── error.js
│ │ │   └── error.css
│ │ ├── Skeleton/
│ │ │   ├── skeleton.js
│ │ │   └── skeleton.css
│ ├── styles/
│ │   ├── globals.css
│ │   ├── layout.css
│ │   └── variables.css
│ └── main.js
│
├── assets
│   └──image
├── index.html
└── README.md

```

---

## 🧠 Arquitetura & Decisões Técnicas

Este projeto segue princípios modernos de desenvolvimento front-end:

### **✔ Arquitetura modular**

Cada função pertence ao seu próprio módulo:

- `pokemonService.js` → responsável por obter dados externos
- Componentes isolados → Card, Skeleton, Error
- CSS dividido por responsabilidade

### **✔ Padrão de Componentização**

Cada elemento visual possui:

- um arquivo `.js` (lógica),
- um arquivo `.css` (estilo).

### **✔ Separação de responsabilidades (SoC)**

UI, lógica e estilos são independentes — facilitando manutenção e escalabilidade.

### **✔ Animações leves e otimizadas**

Uso de:

- `transform` (melhor performance)
- `opacity`
- `box-shadow`
- `filter` animado

Todas GPU-friendly.

### **✔ Busca em tempo real**

Busca incremental com filtragem direta no DOM utilizando eventos e manipulação otimizada.

### **✔ UX focada em fluidez**

- Feedback visual (skeleton loading)
- Gradientes suaves e harmonizados
- Brilhos por tipo de Pokémon
- Card responsivo com motion

---

## 🛠 Tecnologias Utilizadas

| Tecnologia                  | Finalidade                        |
| --------------------------- | --------------------------------- |
| **HTML5**                   | Estrutura do app                  |
| **CSS3**                    | Layout, animações, responsividade |
| **JavaScript (ES Modules)** | Lógica da aplicação               |
| **Fetch API**               | Consumo da PokéAPI                |
| **PokéAPI**                 | Fonte de dados dos Pokémons       |

---

## ⚙️ Instalação e Uso

### **1. Clonar o repositório**

```bash
git clone https://github.com/omarkfrank/pokedex
cd pokedex
```

### **2. Abrir o projeto**

Basta abrir o arquivo `index.html` em um navegador — não é necessário servidor.

### **3. Para desenvolvimento com Live Server**

```bash
npx live-server
```

---

## 🔍 Funcionalidades

✔ Listagem paginada de Pokémons;  
✔ Busca animada com filtro em tempo real;  
✔ Cartões com brilho por tipo (Fire, Water, Dragon etc.);  
✔ Skeleton loading;  
✔ Tratamento de erros (API Offline, falhas de rede);  
✔ Design moderno e responsivo;  
✔ Componentização completa;

---

## 🧩 Como Funciona a Lógica de Paginação

✔ A PokéAPI é consultada via offset e limit;  
✔ A cada página, são retornados;  
 🔹pokemons  
 🔹total de registros  
 🔹pageSize  
✔ O layout recria os botões dinamicamente;  
✔ O fade-out é aplicado para suavizar a troca de página;

---

## 🔧 Melhorias Futuras

- Tema Dark/Light;
- Autocomplete com sugestões;
- Favoritar Pokémons (LocalStorage);
- Filtrar por tipos;
- Ordenação (ID, Nome, Peso, Altura);
- Pokedex completa com descrição detalhada;

---

## 📚 Referências e Materiais adicionais

Todas as fontes oficiais usadas no desenvolvimento deste projeto.

🔹*Clean Code* – **Robert C. Martin** - (Organização e modularização do código);  
🔹*You Don’t Know JS* – **Kyle Simpson** - (Especificações avançadas de JS);  
🔗[PokéAPI – RESTful Pokémon API](https://pokeapi.co/);  
🔗[MDN Web Docs – JavaScript](https://developer.mozilla.org/docs/Web/JavaScript);  
🔗[MDN Web Docs – Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API);  
🔗[MDN Web Docs – CSS Animations & Transforms](https://developer.mozilla.org/docs/Web/CSS/CSS_Animations);  
🔗[W3C HTML Living Standard](https://html.spec.whatwg.org/);  
🔗[ECMAScript Language Specification (ES2023)](https://tc39.es/ecma262/);  
🔗[Design Guidelines – Material Design Motion](https://m3.material.io/);  
 🔗[CSS Tricks – Gradients & Effects](https://css-tricks.com/);

---

## 🤝 Contribuindo

Sinta-se livre para contribuir!

### 1. Faça um fork

### 2. Crie uma branch

```Bash
git checkout -b feature/nova-funcionalidade
```

### 3. Commit

```Bash

git commit -m "feat: adicionado XYZ"

```

### 4. Push

```Bash
git push origin feature/nova-funcionalidade

```

### 5. Abra um Pull Request

---

## 👨🏻‍💻 Autor

Mark Frank
Desenvolvedor Full Stack JavaScript  
GitHub: https://github.com/omarkfrank  
LinkedIn: https://www.linkedin.com/in/omarkfrank

---

## ⭐ Gostou do projeto?

Deixe uma estrela no repositório — isso ajuda MUITO na visibilidade!

---
