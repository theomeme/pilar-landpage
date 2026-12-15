# Regras de arquitetura · Pilar landing page

Lidas pelo PR Guard a cada PR, sempre da branch `master`. `MUST` quebrado bloqueia o merge. `SHOULD` quebrado vira aviso.

## Estrutura

- **ARQ-001 (MUST)** O site é HTML, CSS e JavaScript puros, sem dependência de execução nem etapa de compilação. Nada de `package.json` com dependências de runtime, bundler ou framework.
- **ARQ-002 (MUST)** Fontes, ícones e imagens são servidos de `assets/`. Nenhum script, fonte ou estilo carregado de CDN ou domínio de terceiros, exceto o endpoint do Apps Script da lista de espera.
- **ARQ-003 (SHOULD)** Cada arquivo mantém sua responsabilidade: conteúdo em `index.html`, apresentação em `styles.css`, comportamento em `app.js`.

## Lista de espera e dados pessoais

- **ARQ-010 (MUST)** `LISTA_DE_ESPERA_URL` em `app.js` aponta para a URL `/exec` de produção ou é `''`. Um PR não pode trocá-la por outro endereço sem dizer por quê na descrição.
- **ARQ-011 (MUST)** O campo invisível anti-robô (`site`) continua no formulário e continua sendo descartado em `apps-script/lista-de-espera.gs`.
- **ARQ-012 (MUST)** O Apps Script valida o e-mail no servidor e não grava duplicados. Nenhum dado além de `data`, `email`, `origem` e `pagina` é coletado sem atualizar `docs/lista-de-espera.md` (LGPD).
- **ARQ-013 (MUST)** Nenhum script de analytics ou rastreamento de terceiros.

## Experiência

- **ARQ-020 (SHOULD)** Animação nova só roda dentro de `@media (prefers-reduced-motion: no-preference)`.
- **ARQ-021 (SHOULD)** Toda cor nova tem versão para o tema claro e para o escuro. A primeira visita continua no tema claro.
- **ARQ-022 (SHOULD)** Textos em pt-BR. A simulação e a prévia do painel continuam marcadas como dados fictícios.
