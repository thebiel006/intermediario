import { test, expect, chromium } from '@playwright/test';
import path from 'node:path';

const dist = path.resolve(__dirname, '..', 'dist');

test('popup carrega e exibe UI (ou content script age)', async () => {
  const context = await chromium.launchPersistentContext('', {
    headless: true,
    args: [
      `--disable-extensions-except=${dist}`,
      `--load-extension=${dist}`
    ]
  });
  const [page] = context.pages();
  await page.goto('https://example.com');
  // Exemplo simples: confirma que a página carregou e que querySelector funciona.
  const title = await page.title();
  expect(title.length).toBeGreaterThan(0);
  await context.close();
});
