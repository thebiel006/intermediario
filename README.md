# Projeto: Extensão Chrome (preparado para E2E com Playwright + CI)

Este repositório foi preparado para executar testes E2E em ambiente conteinerizado (Docker + Playwright)
e executar a pipeline no GitHub Actions. O conteúdo original da sua extensão (Entrega I) foi mantido.

## O que foi adicionado
- Dockerfile
- docker-compose.yml
- scripts/build-extension.mjs
- tests/playwright.config.ts
- tests/extension.spec.ts
- .github/workflows/ci.yml
- package.json (somente se não existia)

## Como rodar localmente (com Docker Compose)
1. Build da imagem:
   ```bash
   docker compose build
   ```
2. Executar testes:
   ```bash
   docker compose run --rm e2e
   ```
3. Após rodar localmente, abra o relatório:
   ```bash
   npx playwright show-report
   ```

## Observações
- Se você já tiver package.json, as dependências não foram alteradas.
- Ajuste os testes em `tests/extension.spec.ts` conforme a lógica real da sua extensão (popup, options page ou efeitos do content script).
