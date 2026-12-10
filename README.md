# Playwright Project — Testing 101

Projeto de automação de testes end-to-end (E2E) com Playwright para o site de treinamento [Testing 101](https://www.testing101.net).

## Contexto do curso

Este projeto faz parte do curso **Explore Generative AI (ChatGPT, Cursor AI) and more Software Testing tools for QA Engineer**, na **Seção 8 — JavaScript/Playwright with help of Cursor AI**. Embora a seção do curso use Cursor AI, o desenvolvimento deste projeto foi feito com apoio do **GitHub Copilot**.

O repositório contém testes automatizados para login, ordenação de produtos e fluxo de compra. Ele testa o site externo; não contém a aplicação Testing 101.

## Tecnologias

- JavaScript e alguns testes em TypeScript
- Node.js 22 (versão usada no CI)
- Playwright Test
- Chromium
- GitHub Actions

## Organização do projeto

| Pasta/arquivo | Conteúdo |
|---|---|
| `tests/` | Especificações Playwright para login, ordenação e compra. |
| `PageObjects/` | Page Objects: locators, ações e verificações de páginas como catálogo, checkout e confirmação. |
| `Elements/` | Componentes reutilizáveis da interface, como diálogos e carrinho lateral. |
| `Common/` | URLs e dados compartilhados pelos testes. Credenciais de login são lidas do ambiente. |
| `test-plans/` | Planos de teste para as funcionalidades do catálogo. |
| `Documentation/` | Relatórios de análise e casos manuais exportados para TestRail. |
| `scripts/` | Scripts auxiliares para validar relatórios e arquivos CSV. |
| `.cursor/rules/` | Regras de organização, nomenclatura, locators e uso de Playwright. |
| `.cursor/skills/` | Skills de apoio para planejamento, geração e manutenção de testes. |
| `.github/chatmodes/` | Chat modes de planejamento, geração e correção de testes. |
| `.github/workflows/` | Workflow do GitHub Actions para executar a suíte. |
| `playwright.config.js` | Configuração do Playwright, Chromium, janela local e workers. |
| `package.json` | Dependências e comandos npm. |

Arquivos locais como `.env`, `.playwright-mcp/`, relatórios e resultados de execução são ignorados pelo Git.

## Skills disponíveis

As skills estão em `.cursor/skills/`. São instruções de apoio para agentes de IA; não são dependências necessárias para executar os testes.

- **`manual-test-case-generator`** — converte requisitos Markdown em casos manuais compatíveis com TestRail e CSV.
- **`playwright-generator`** — orienta a criação de testes Playwright a partir de planos.
- **`playwright-healer`** — auxilia a investigar e corrigir testes Playwright com falha.
- **`playwright-planner`** — ajuda a explorar uma aplicação e produzir planos de teste.
- **`requirements-review`** — revisa requisitos e histórias, procurando ambiguidades, lacunas e critérios não testáveis.

O projeto também contém regras e chat modes voltados a esses fluxos. O curso demonstra Cursor AI; neste projeto, o assistente utilizado foi o GitHub Copilot.

## Testes automatizados

### Login

- Login com credenciais válidas, em uma versão direta e outra usando Page Objects.
- Validação de formulário vazio, e-mail vazio, senha vazia e formato de e-mail inválido.
- Rejeição de senha incorreta e de e-mail inexistente.

Os testes que precisam de uma conta válida usam `LOGIN_EMAIL` e `LOGIN_PASSWORD`. Sem essas variáveis, os cenários dependentes delas são marcados como ignorados (*skipped*), em vez de falharem.

### Catálogo e ordenação

- Ordenação por preço crescente e decrescente.
- Ordenação por nome A-Z e Z-A.
- Ordenação por produtos mais recentes e retorno à ordenação recomendada.
- Persistência da ordenação por preço após recarregar a URL.

Os testes conferem rótulos, parâmetros da URL, ordem e preços dos produtos e, quando aplicável, a contagem exibida.

### Compra E2E

`5EndToEndPurchase.spec.js`, `6EndToEndRefactoringPOM.spec.js` e `seed.spec.ts` percorrem o catálogo, adicionam um produto ao carrinho, conferem os valores, preenchem o checkout, enviam o pedido e verificam a confirmação.

**Atenção:** esses três cenários submetem pedidos ao site de treinamento. Execute-os apenas no ambiente autorizado para testes.

`3LoginOptimizationXpath.spec.js` e `example.spec.js` são exemplos comentados e não fazem parte da execução ativa da suíte.

## Como instalar e executar

Requisitos: Node.js 22 ou compatível e npm.

No PowerShell, na raiz do projeto:

```powershell
cd C:\Projetos\playwright_project
npm ci
npx playwright install chromium
```

### Executar toda a suíte

Para executar também os testes de login que dependem de credenciais, configure-as temporariamente no terminal. Use uma conta autorizada para testes; não coloque credenciais reais no código ou no README.

```powershell
$env:LOGIN_EMAIL = "email-da-conta-de-teste"
$env:LOGIN_PASSWORD = "senha-da-conta-de-teste"
npm test
Remove-Item Env:\LOGIN_EMAIL, Env:\LOGIN_PASSWORD
```

O comando `npm test` executa `playwright test --headed`. Localmente, o Chromium abre em janela maximizada e os testes rodam com um worker de cada vez. Sem as variáveis de login, os cenários que precisam delas são ignorados.

### Executar um arquivo específico

```powershell
npx playwright test tests\sort-by-price-low-to-high.spec.js --project=chromium
```

Substitua o caminho pelo arquivo desejado. Para visualizar o relatório HTML gerado após uma execução:

```powershell
npx playwright show-report
```

## GitHub Actions

O workflow em `.github/workflows/playwright.yml` executa em push e pull request para `main` e `master`, usando Ubuntu 24.04 e Node.js 22. No CI, o Chromium roda headless. Sem credenciais configuradas no workflow, os cenários de login que as exigem são ignorados.
