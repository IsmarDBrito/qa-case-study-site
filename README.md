# Testes dos Campos Nome e Email – Site APPRBS

Testes de regras de negócio dos campos **Nome** e **Email** na página do site, usando **Playwright**.

**URL alvo:** https://qualidade.apprbs.com.br/site

## Campos testados

| Campo | Obrigatório | Regras |
|-------|-------------|--------|
| Nome | Sim | Vazio, só espaços → botão desabilitado |
| Email | Sim | Vazio, formato inválido → botão desabilitado |

## Como rodar

```bash
cd c:\Projetos\site-form-tests
npm install
npx playwright install   # só na primeira vez
npm test
```

## Estrutura

```
site-form-tests/
├── tests/
│   ├── config.js
│   └── form-nome-email.spec.js
├── package.json
├── playwright.config.js
└── README.md
```

## Comandos

- `npm test` — roda os testes
- `npm run test:ui` — abre a UI do Playwright
- `npm run test:headed` — roda com browser visível
