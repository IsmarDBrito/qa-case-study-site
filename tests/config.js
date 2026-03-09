/**
 * Configuração dos testes para a página do site (Newsletter).
 * Ajuste os seletores se a página mudar.
 */

module.exports = {
  url: 'https://qualidade.apprbs.com.br/site',

  // Campo Nome (obrigatório)
  nomeSelector: 'input[name="pessoa.nome"]',

  // Campo Email (obrigatório)
  emailSelector: 'input[name="pessoa.emailPrincipal"]',
  emailPlaceholder: 'email@exemplo.com',

  // Botão de envio
  submitSelector: '#rbBtnNext',
  submitText: 'Concluir',

  // Valores válidos para preencher o outro campo ao testar um
  nomeValido: 'João Silva',
  emailValido: 'joao@exemplo.com',
};
