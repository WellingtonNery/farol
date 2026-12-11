# Trilha de leitura

Aplicativo web progressivo (PWA) de uso pessoal para acompanhar uma trilha de leitura: livro atual, páginas lidas e previsão de término, ordem da trilha por blocos, estante de lidos com notas de uma a cinco estrelas, anotações por livro e diário de leitura. A troca do próximo livro é apoiada por um algoritmo que equilibra livros leves, médios e densos.

Cada conta começa vazia e escolhe, na primeira entrada, entre montar a própria trilha (marcando o que já leu, o que quer ler e o ritmo mensal; o app ordena e divide em meses) ou usar a trilha pronta. Todos os livros ficam numa biblioteca com status: na trilha, lendo, relendo, lido, fora da trilha e não vou ler.

O aplicativo funciona sem conexão e sincroniza os dados entre celular e computador por meio de uma conta própria (e-mail e senha), sem depender de login social.

## Como este projeto foi feito: com IA, de forma declarada

Este projeto foi construído com inteligência artificial, e isso é dito aqui de propósito. O código, o esquema do banco de dados e os testes automatizados foram gerados pelo Claude (Anthropic) a partir das minhas instruções. O trabalho que coube a mim foi o de quem especifica, dirige e valida:

- **Problema e requisitos.** O app nasceu de uma necessidade minha: seguir uma trilha de leitura definida (começando em *As Ondas*, de Virginia Woolf), marcar cada livro como concluído, dar notas de uma a cinco estrelas e, ao trocar o próximo livro, receber as melhores alternativas e ver o restante da trilha reorganizado para alternar leituras leves e densas. Também defini que qualquer livro pudesse ser adicionado e que as capas aparecessem.
- **Direção do produto.** Revisei cada versão e pedi correções e melhorias até chegar a algo que eu usasse de verdade. Foram sete versões, da primeira página até o app instalável com sincronização, contas independentes e biblioteca.
- **Decisões de arquitetura.** Decidi tirar o app do ambiente do Claude e hospedá-lo no GitHub Pages, funcionando no celular e no computador, com conta própria (sem depender de login do Google) e sincronização entre os aparelhos.
- **Segurança como requisito.** Exigi que as boas práticas fossem pesquisadas e aplicadas, e que cada decisão viesse com a fonte (tabela abaixo). A configuração do Supabase (cadastro desligado, conta, chaves) e a publicação foram feitas por mim.

Por que declarar: hoje, saber transformar uma necessidade em requisitos claros, conduzir uma IA até um resultado confiável e cobrar dela segurança e testes é uma habilidade de engenharia. Este README registra essa divisão de trabalho com honestidade: a implementação é da IA; o problema, as decisões e a validação do resultado são meus.

## Arquitetura

| Camada | Escolha | Motivo |
|---|---|---|
| Interface | HTML, CSS e JavaScript sem framework, em arquivos estáticos | Nada a compilar; hospedagem gratuita em qualquer servidor estático |
| Hospedagem | GitHub Pages | Gratuito, HTTPS obrigatório no domínio `github.io` |
| Autenticação | Supabase Auth (e-mail e senha, TOTP opcional) | Serviço gerenciado: o hash e o armazenamento das senhas não ficam a cargo do aplicativo |
| Dados | Postgres do Supabase via API REST (PostgREST) | Regras de acesso aplicadas no próprio banco (RLS) |
| Offline | `localStorage` + service worker | O app abre e registra leituras sem internet; sincroniza depois |

O navegador conversa com o Supabase por `fetch`, sem bibliotecas de terceiros, o que reduz a superfície de ataque da cadeia de dependências.

### Sincronização

Cada gravação leva um carimbo de tempo (`ts`). O servidor só aceita a atualização se o `ts` armazenado for menor (`PATCH ... ?ts=lt.<ts>`), de modo que um aparelho desatualizado nunca sobrescreve um estado mais novo. Quando os dois aparelhos mudaram desde a última sincronização, a estrutura da trilha vem do estado mais recente e o diário, as páginas, as anotações e as notas são combinados.

## Segurança

| Decisão | Fundamento |
|---|---|
| RLS habilitado e forçado (`FORCE ROW LEVEL SECURITY`) nas duas tabelas; cada conta lê e grava apenas a própria linha | A lista de verificação de produção do Supabase exige RLS em todas as tabelas: sem ele, qualquer cliente lê e altera os dados [1] |
| Permissões explícitas: o papel `anon` não tem acesso; `authenticated` tem apenas `select`, `insert`, `update` e `delete` | O Supabase separa permissões (`grant`, quais papéis alcançam a tabela) de políticas RLS (quais linhas) [2] |
| Apenas a chave publicável (`sb_publishable_...`) vai para o navegador; o app recusa a chave secreta | A chave publicável é feita para ser exposta; a secreta ignora o RLS e nunca deve sair do servidor [3] |
| Cadastro público desativado no servidor; a conta é criada pelo painel | Esconder o botão de cadastro não basta: com a chave pública, a API de cadastro pode ser chamada diretamente [4][5] |
| Verificação em duas etapas (TOTP) opcional, com política RLS restritiva que exige sessão `aal2` quando ativada | Padrão documentado pelo Supabase para MFA [6]; recomendado pela OWASP [7] |
| Senha mínima de 15 caracteres na criação de senha nova, sem regras de composição e sem truncamento silencioso (limite de 72 bytes verificado antes de enviar) | NIST SP 800-63B-4 (15 caracteres quando a senha é o único fator) [8]; OWASP ASVS 2.1.1 (mínimo de 12) [9]; OWASP sobre comprimento máximo e truncamento [7] |
| Mensagem de erro genérica no login e no "esqueci a senha" (não revela se o e-mail existe) e espera progressiva após 5 falhas, além do limite de taxa do próprio Supabase | OWASP Authentication Cheat Sheet [7] |
| A senha nunca é armazenada; só os tokens da sessão, em `sessionStorage` quando o usuário não pede para manter a conexão | Minimiza o que fica no aparelho |
| Content Security Policy por `<meta>`: scripts só do próprio site, nenhum script em linha, conexões apenas com `*.supabase.co`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'` | O GitHub Pages não permite cabeçalhos HTTP personalizados; a meta tag é a alternativa [10] |
| Proteção contra clickjacking por CSS e JavaScript (a página só aparece fora de iframe) | `frame-ancestors` não funciona em meta tag; a OWASP descreve a defesa por script para esse caso [11] |
| Todo conteúdo exibido passa por escape de HTML; dados vindos do servidor passam pela mesma validação dos dados locais | Defesa contra XSS mesmo com dados adulterados |
| Restrições no banco: tamanho do estado, formato `data:image/(jpeg\|png\|webp)` e tamanho das capas, limite de 400 capas, recusa de `ts` no futuro | Defesa em profundidade: o cliente não é a única barreira |
| Dados pessoais (notas, comentários, progresso) ficam só no banco; o código contém apenas o catálogo | Princípio da necessidade (LGPD, art. 6º, III) [12] |
| `noindex` e `robots.txt` bloqueando indexação; `Referrer-Policy: no-referrer` | O app é pessoal e não deve aparecer em buscadores |

### Testes

- `supabase/testes/`: testes das políticas RLS em Postgres 16, com um esquema `auth` simulado (funções `auth.uid()` e `auth.jwt()` como as do Supabase). Cobrem leitura e escrita entre contas diferentes, acesso anônimo, guarda de `ts`, relógio no futuro, formato das capas e bloqueio de sessões `aal1` quando a verificação em duas etapas está ativa.
- Testes de ponta a ponta (Playwright, 85 verificações em dois roteiros) contra um servidor que imita as APIs do Supabase: login, senha errada, limite de tentativas, importação de backup, sincronização entre dois aparelhos, conflito com um aparelho offline, troca de capa, ativação de TOTP, login com código, recuperação de senha, uso offline com service worker, recusa da chave secreta e execução dentro de iframe.

## Estrutura

```
index.html             página e estilos
app.js                 o aplicativo (trilha, algoritmo, estante, diário, sincronização)
nuvem.js               autenticação e chamadas ao Supabase
config.js              endereço do projeto e chave publicável
sw.js                  service worker (uso offline)
manifest.webmanifest   instalação como aplicativo
covers/  icons/        capas do catálogo e ícones
supabase/schema.sql    tabelas, gatilhos, permissões e políticas RLS
supabase/testes/       testes das políticas
```

## Referências

1. Supabase. *Production security checklist*. https://supabase.com/docs/guides/security/production-checklist
2. Supabase. *Securing your API*. https://supabase.com/docs/guides/api/hardening-data-api
3. Supabase. *Understanding API keys*. https://supabase.com/docs/guides/getting-started/api-keys
4. Supabase. *General configuration* (Allow new users to sign up). https://supabase.com/docs/guides/auth/general-configuration
5. HackTricks Cloud. *Supabase security* (server-side signup enforcement). https://github.com/HackTricks-wiki/hacktricks-cloud/pull/208/files
6. Supabase. *Multi-Factor Authentication*. https://supabase.com/docs/guides/auth/auth-mfa
7. OWASP. *Authentication Cheat Sheet*. https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
8. NIST. *SP 800-63B-4, Digital Identity Guidelines: Authentication*. https://pages.nist.gov/800-63-4/sp800-63b.html
9. OWASP. *ASVS 4.0, V2.1 Password Security*. https://owasp-aasvs4.readthedocs.io/en/latest/V2.1.html
10. GitHub Community. *HTTP Headers (e.g. Content-Security-Policy) on Pages* (#54257). https://github.com/orgs/community/discussions/54257
11. OWASP. *Clickjacking Defense Cheat Sheet*. https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html
12. Brasil. *Lei nº 13.709/2018 (LGPD)*. https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
