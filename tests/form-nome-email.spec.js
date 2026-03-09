// @ts-check
const { test, expect } = require('@playwright/test');
const config = require('./config');

/**
 * Testes de regras de negócio dos campos NOME e EMAIL na página do site.
 * URL: https://qualidade.apprbs.com.br/site
 *
 * Campos obrigatórios: Nome e Email.
 * Regras esperadas: obrigatório + validação de formato no email.
 * Os testes que falham indicam bugs ou validações que a página ainda não implementa.
 *
 * Comportamento observado: o botão pode permanecer desabilitado mesmo com nome+email
 * válidos (formulário multi-step ou outro campo obrigatório). Ajuste os testes se necessário.
 *
 * Vetores de teste parametrizados – adicione/remova casos nos arrays abaixo.
 */

// --- CAMPO NOME ---
const casosNomeInvalido = [
  { input: '', desc: 'campo vazio' },
  { input: '   ', desc: 'só espaços em branco' },
];

const casosNomeValido = [
  { input: 'João Silva', desc: 'nome completo' },
  { input: 'Maria', desc: 'nome simples' },
  { input: 'José da Silva Santos', desc: 'nome composto' },
];

// --- CAMPO EMAIL ---
const casosEmailInvalido = [
  { input: '', desc: 'campo vazio' },
  { input: '   ', desc: 'só espaços em branco' },
  { input: 'usuario.dominio.com', desc: 'sem @' },
  { input: 'usuario@', desc: 'sem domínio' },
  { input: 'usuario@dominio', desc: 'sem TLD' },
];

const casosEmailValido = [
  { input: 'usuario@dominio.com', desc: 'email simples' },
  { input: 'user@mail.dominio.com.br', desc: 'subdomínio' },
  { input: 'user+tag@dominio.com', desc: 'plus addressing' },
  { input: 'nome.sobrenome@empresa.com', desc: 'ponto no local part' },
];

function rodarTestesNomeInvalido() {
  for (const { input, desc } of casosNomeInvalido) {
    test(`Nome inválido: ${desc} → botão desabilitado`, async ({ page }) => {
      const nomeInput = page.locator(config.nomeSelector);
      const emailInput = page.locator(config.emailSelector);
      const submitBtn = page.locator(config.submitSelector);

      await nomeInput.fill(input);
      await emailInput.fill(config.emailValido); // email válido para isolar o teste do nome
      await expect(submitBtn).toBeDisabled();
    });
  }
}

function rodarTestesNomeValido() {
  for (const { input, desc } of casosNomeValido) {
    test(`Nome válido: ${desc} + email válido → botão habilitado`, async ({ page }) => {
      const nomeInput = page.locator(config.nomeSelector);
      const emailInput = page.locator(config.emailSelector);
      const submitBtn = page.locator(config.submitSelector);

      await nomeInput.fill(input);
      await emailInput.fill(config.emailValido);
      await expect(submitBtn).toBeEnabled();
    });
  }
}

function rodarTestesEmailInvalido() {
  for (const { input, desc } of casosEmailInvalido) {
    test(`Email inválido: ${desc} → botão desabilitado`, async ({ page }) => {
      const nomeInput = page.locator(config.nomeSelector);
      const emailInput = page.locator(config.emailSelector);
      const submitBtn = page.locator(config.submitSelector);

      await nomeInput.fill(config.nomeValido); // nome válido para isolar o teste do email
      await emailInput.fill(input);
      await expect(submitBtn).toBeDisabled();
    });
  }
}

function rodarTestesEmailValido() {
  for (const { input, desc } of casosEmailValido) {
    test(`Email válido: ${desc} + nome válido → botão habilitado`, async ({ page }) => {
      const nomeInput = page.locator(config.nomeSelector);
      const emailInput = page.locator(config.emailSelector);
      const submitBtn = page.locator(config.submitSelector);

      await nomeInput.fill(config.nomeValido);
      await emailInput.fill(input);
      await expect(submitBtn).toBeEnabled();
    });
  }
}

test.describe('Campos Nome e Email – Site (qualidade.apprbs.com.br/site)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(config.url);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForSelector(config.nomeSelector, { timeout: 15000 });
  });

  rodarTestesNomeInvalido();
  rodarTestesNomeValido();
  rodarTestesEmailInvalido();
  rodarTestesEmailValido();

  test('Campos nome e email estão visíveis', async ({ page }) => {
    const nomeInput = page.locator(config.nomeSelector);
    const emailInput = page.locator(config.emailSelector);
    await expect(nomeInput).toBeVisible();
    await expect(emailInput).toBeVisible();
    await expect(emailInput).toHaveAttribute('placeholder', config.emailPlaceholder);
  });

  test('Botão Concluir está presente', async ({ page }) => {
    const submitBtn = page.locator(config.submitSelector);
    await expect(submitBtn).toBeVisible();
    await expect(submitBtn).toContainText(config.submitText);
  });
});
