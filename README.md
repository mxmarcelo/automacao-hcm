# Automação HCM com Cypress

## Sobre o projeto

Este projeto foi desenvolvido como estudo de automação de testes utilizando Cypress.

O objetivo é automatizar um fluxo básico do sistema HCM aplicando boas práticas de organização, reutilização de código e o padrão Page Object Model (POM).

## Fluxo automatizado

- Login no sistema
- Seleção da base
- Acesso ao Dashboard
- Validação do carregamento da tela
- Tratamento do banner de cookies

## Tecnologias

- JavaScript
- Cypress
- Node.js

## Estrutura

```
cypress
│
├── e2e
│   ├── login.cy.js
│   ├── bases.cy.js
│   └── dashboard.cy.js
│
├── pages
│   ├── LoginPage.js
│   ├── BasesPage.js
│   ├── DashboardPage.js
│   └── CookieBannerPage.js
│
├── fixtures
│
└── support
```

## Padrões utilizados

- Page Object Model (POM)
- Custom Commands
- Fixtures
- Separação de responsabilidades

## Como executar

Instalar as dependências

```bash
npm install
```

Executar o Cypress

```bash
npx cypress open
```

ou

```bash
npx cypress run
```

## Autor

Max Marcelo Ferreira Junior