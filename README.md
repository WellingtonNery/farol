# Trilha de leitura

Aplicativo web progressivo (PWA) de uso pessoal para acompanhar uma trilha de leitura: livro atual, páginas lidas e previsão de término, ordem da trilha por blocos, estante de lidos com notas de uma a cinco estrelas, anotações por livro e diário de leitura. A troca do próximo livro é apoiada por um algoritmo que equilibra livros leves, médios e densos.

Cada conta começa vazia e escolhe, na primeira entrada, entre montar a própria trilha (marcando o que já leu, o que quer ler e o ritmo mensal; o app ordena e divide em meses) ou usar a trilha pronta. Todos os livros ficam numa biblioteca com status: na trilha, lendo, relendo, lido, fora da trilha e não vou ler.

Também há busca de livros na Open Library ao adicionar (título, autor, número de páginas e capa preenchidos a partir de uma sugestão), trechos favoritos guardados por livro com página, cronômetro de sessões de leitura que calcula o ritmo em páginas por hora, meta anual de livros e retrospectivas por ano e por mês (páginas, dias de leitura, tempo, tema e livro do período, melhor dia e comparação com o mês anterior), que podem ser baixadas ou compartilhadas como imagem. As páginas de cada período somam o diário de leitura e o total de páginas dos livros terminados nele que não foram acompanhados no app. Livros sem capa recebem uma ilustração própria, em SVG, de acordo com o gênero (terror, suspense e crime, romance, fantasia, ficção científica, poesia, literatura e não ficção): cada gênero tem as suas composições, paletas e fontes, e os mais formais seguem uma estética sóbria. Todo livro tem um número de páginas (o da edição da pessoa ou, se ela não informar, um aproximado da edição brasileira mais comum), e a retrospectiva soma as páginas lidas no período. A retrospectiva de cada mês usa um de 12 visuais, numa ordem que muda a cada ano. O mês e o ano de término de cada livro lido podem ser informados ao montar a trilha, ao concluir, na estante ou na ficha do livro (livros concluídos no app guardam também o dia), o que permite incluir na retrospectiva leituras de anos anteriores. Ao marcar um livro como lido, o app já pergunta o mês. Na estante, cada marcação é salva na hora, há filtros para os livros já marcados e os sem data, e a ordem “Mais recentes” segue a data de término; a montagem da trilha guarda um rascunho no aparelho até ser concluída. Na tela inicial do celular, o ícone do app oferece atalhos para atualizar a página do livro atual e para adicionar um livro.

O aplicativo funciona sem conexão e sincroniza os dados entre celular e computador por meio de uma conta própria (e-mail e senha), sem depender de login social.

## Como este projeto foi feito: com IA, de forma declarada

Este projeto foi construído com inteligência artificial, e isso é dito aqui de propósito. O código, o esquema do banco de dados e os testes automatizados foram gerados pelo Claude (Anthropic) a partir das minhas instruções. O trabalho que coube a mim foi o de quem especifica, dirige e valida:

- **Problema e requisitos.** O app nasceu de uma necessidade minha: seguir uma trilha de leitura definida (começando em *As Ondas*, de Virginia Woolf), marcar cada livro como concluído, dar notas de uma a cinco estrelas e, ao trocar o próximo livro, receber as melhores alternativas e ver o restante da trilha reorganizado para alternar leituras leves e densas. Também defini que qualquer livro pudesse ser adicionado e que as capas aparecessem.
- **Direção do produto.** Revisei cada versão e pedi correções e melhorias até chegar a algo que eu usasse de verdade. Foram vinte versões, da primeira página até o app instalável com sincronização, contas independentes, biblioteca, trechos, cronômetro e retrospectiva. Na nona, pedi uma pesquisa de incrementos que agregassem algo, escolhi entre as propostas e organizei a entrega em quatro sprints. Na décima, pedi que a data de término pudesse ser informada ao marcar um livro como lido, para que a retrospectiva refletisse também o que li antes de usar o app. Na décima primeira, depois de usar, pedi que a data fosse só mês e ano e que nada do que eu marcasse se perdesse ao fechar a tela sem querer. Na décima segunda, pedi que a pergunta do mês aparecesse ao marcar o livro e que a usabilidade do site fosse revisada nessa linha. Na décima terceira, relatei que a tela de adicionar livro fechava sozinha, pedi capas desenhadas menos repetitivas, um botão de baixar a imagem e uma retrospectiva mensal no estilo dos resumos mensais dos apps de música. Na décima quarta, ao abrir no celular, a trilha não estava lá: a sincronização nunca tinha funcionado (detalhes no registro), e a versão corrige a causa e acrescenta proteções contra perda de dados. Na décima quinta, depois de perder as datas dos livros numa sincronização feita por uma versão antiga que continuava aberta, pedi a garantia de que nenhum dado se perde entre versões e aparelhos, capas por gênero, páginas em todos os livros e um visual diferente para cada mês. Na décima oitava, apontei que um livro marcado como lido em dezembro não somava as páginas na retrospectiva do mês. Na décima nona, escolhi entre duas propostas de acabamento desenhadas antes do código e pedi que todas as telas seguissem a escolhida, com tema escuro opcional, a trilha inteira à vista, a busca de qualquer livro ao montar a trilha (para o app servir a outras pessoas) e um visual de retrospectiva que muda conforme o que cada pessoa leu. Na vigésima, pedi uma revisão do que podia dar errado na lógica, na estrutura e na execução, sem mexer no visual, para não precisar de outras versões só de correção.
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
| Catálogo externo | Open Library (busca e capas) | Base aberta e gratuita, sem chave de API; usada só quando a pessoa busca [13][14] |
| Atalhos | `shortcuts` do manifesto | Ações direto do ícone instalado, sem código nativo [15] |

O navegador conversa com o Supabase por `fetch`, sem bibliotecas de terceiros, o que reduz a superfície de ataque da cadeia de dependências.

### Sincronização

Cada gravação leva um carimbo de tempo (`ts`). O servidor só aceita a atualização se o `ts` armazenado for menor (`PATCH ... ?ts=lt.<ts>`), de modo que um aparelho desatualizado nunca sobrescreve um estado mais novo. Quando os dois aparelhos mudaram desde a última sincronização, a estrutura da trilha vem do estado mais recente e o diário, as páginas, as anotações, as notas, os trechos, as sessões do cronômetro e a meta são combinados; uma data de término informada em um só aparelho não se perde.

## Segurança

| Decisão | Fundamento |
|---|---|
| RLS habilitado e forçado (`FORCE ROW LEVEL SECURITY`) nas duas tabelas; cada conta lê e grava apenas a própria linha | A lista de verificação de produção do Supabase exige RLS em todas as tabelas: sem ele, qualquer cliente lê e altera os dados [1] |
| Permissões explícitas: o papel `anon` não tem acesso; `authenticated` tem apenas `select`, `insert`, `update` e `delete` | O Supabase separa permissões (`grant`, quais papéis alcançam a tabela) de políticas RLS (quais linhas) [2] |
| Apenas a chave publicável (`sb_publishable_...`) vai para o navegador; o app recusa a chave secreta | A chave publicável é feita para ser exposta; a secreta ignora o RLS e nunca deve sair do servidor [3] |
| Cadastro público desativado no servidor; a conta é criada pelo painel | Esconder o botão de cadastro não basta: com a chave pública, a API de cadastro pode ser chamada diretamente [4][5] |
| Verificação em duas etapas (TOTP) opcional, com política RLS restritiva que exige sessão `aal2` quando ativada. A consulta aos fatores do usuário fica numa função `SECURITY DEFINER` com `search_path` vazio, porque o papel `authenticated` não pode ler `auth.mfa_factors` | Regra de MFA do Supabase [6], recomendada pela OWASP [7]; funções `SECURITY DEFINER` com `search_path` fixo [17] |
| Junção entre aparelhos por união: um livro lido marcado em qualquer aparelho permanece; só sai o que foi desmarcado depois de marcado (cada livro lido guarda a hora da última mudança, e cada desmarcação também); data, nota e páginas preenchidas nunca são trocadas por vazio | Nenhuma junção apaga dados; conflitos resolvidos pela mudança mais recente de cada livro |
| Antes de a nuvem trocar ou juntar a trilha de um aparelho que tinha mudanças, o app guarda uma cópia local (até 5) que pode ser restaurada | Rede de segurança no próprio aparelho |
| Cada gravação leva a versão do app que a fez; uma versão antiga que encontra dados de uma mais nova não grava nada e se atualiza. Campos que a versão não conhece são guardados e devolvidos intactos | Uma aba esquecida aberta com o app antigo não estraga dados novos |
| O servidor guarda sozinho versões anteriores da trilha (a cada meia hora de uso e sempre que uma gravação reduziria os livros lidos ou as datas), até 60 por conta, num gatilho `SECURITY DEFINER`; o usuário só lê as próprias | Restauração pelo app mesmo se todos os aparelhos errarem |
| O service worker confere a versão nova a cada abertura (`cache: no-cache`) e o app recarrega sozinho quando ela chega | Correções chegam na hora, sem cópia velha rodando |
| Senha mínima de 15 caracteres na criação de senha nova, sem regras de composição e sem truncamento silencioso (limite de 72 bytes verificado antes de enviar) | NIST SP 800-63B-4 (15 caracteres quando a senha é o único fator) [8]; OWASP ASVS 2.1.1 (mínimo de 12) [9]; OWASP sobre comprimento máximo e truncamento [7] |
| Mensagem de erro genérica no login e no "esqueci a senha" (não revela se o e-mail existe) e espera progressiva após 5 falhas, além do limite de taxa do próprio Supabase | OWASP Authentication Cheat Sheet [7] |
| A senha nunca é armazenada; só os tokens da sessão, em `sessionStorage` quando o usuário não pede para manter a conexão | Minimiza o que fica no aparelho |
| Content Security Policy por `<meta>`: scripts só do próprio site, nenhum script em linha, conexões apenas com `*.supabase.co` e `openlibrary.org`, imagens externas apenas de `covers.openlibrary.org` (e do `archive.org`, para onde as capas redirecionam), `object-src 'none'`, `base-uri 'none'`, `form-action 'none'` | O GitHub Pages não permite cabeçalhos HTTP personalizados; a meta tag é a alternativa [10] |
| Proteção contra clickjacking por CSS e JavaScript (a página só aparece fora de iframe) | `frame-ancestors` não funciona em meta tag; a OWASP descreve a defesa por script para esse caso [11] |
| Todo conteúdo exibido passa por escape de HTML; dados vindos do servidor passam pela mesma validação dos dados locais | Defesa contra XSS mesmo com dados adulterados |
| Restrições no banco: tamanho do estado, formato `data:image/(jpeg\|png\|webp)` e tamanho das capas, limite de 400 capas, recusa de `ts` no futuro | Defesa em profundidade: o cliente não é a única barreira |
| Dados pessoais (notas, comentários, progresso) ficam só no banco; o código contém apenas o catálogo | Princípio da necessidade (LGPD, art. 6º, III) [12] |
| Busca na Open Library: só o texto digitado sai do aparelho, sem cookies (`credentials: 'omit'`) e sem referrer; a resposta é validada (tipos e tamanhos) antes de aparecer; a capa só é aceita no formato `https://covers.openlibrary.org/b/id/<número>-L.jpg`, buscada pelo identificador da capa | A API de busca é pública e sem chave [13]; capas por identificador (`/b/id/`) não entram no limite de requisições aplicado às buscas por ISBN e outros códigos [14] |
| A retrospectiva é desenhada num `canvas` no próprio aparelho; há sempre o botão de baixar, e o de compartilhar aparece só onde a Web Share API aceita arquivos | Nada sai do aparelho sem uma ação da pessoa [16] |
| A busca de páginas para a retrospectiva só acontece quando a pessoa toca no botão e envia apenas título e autor | Mesma regra da busca ao adicionar livro [13] |
| `noindex` e `robots.txt` bloqueando indexação; `Referrer-Policy: no-referrer` | O app é pessoal e não deve aparecer em buscadores |

### Testes

- `supabase/testes/testes_historico.sql`: o histórico guarda a versão anterior na primeira mudança e sempre que a gravação perde lidos ou datas, não guarda de novo em mudanças seguidas, outra conta não lê, usuário não escreve direto e o limite de 60 versões vale.
- `supabase/testes/`: testes das políticas RLS em Postgres 16, com um esquema `auth` simulado (sem permissão de leitura em `auth.mfa_factors` para o papel `authenticated`, como no Supabase; a primeira versão da simulação concedia essa permissão e por isso não pegou o erro) (funções `auth.uid()` e `auth.jwt()` como as do Supabase). Cobrem leitura e escrita entre contas diferentes, acesso anônimo, guarda de `ts`, relógio no futuro, formato das capas e bloqueio de sessões `aal1` quando a verificação em duas etapas está ativa.
- Testes de ponta a ponta (Playwright, 292 verificações em onze roteiros) contra um servidor que imita as APIs do Supabase: login, senha errada, limite de tentativas, importação de backup, sincronização entre dois aparelhos, conflito com um aparelho offline, troca de capa, ativação de TOTP, login com código, recuperação de senha, uso offline com service worker, recusa da chave secreta e execução dentro de iframe. O terceiro roteiro simula a Open Library e cobre sugestões ao adicionar, troca de capa, atalhos do ícone, trechos (inclusive o trecho do dia), cronômetro que continua contando depois de fechar o app, meta anual e a imagem da retrospectiva. O quarto cobre a data de término por mês e ano: a pergunta do mês ao marcar, o desmarcar pelo seletor, os filtros e o atalho dos livros sem data, a ordem da estante pela data, a data ao montar a trilha, na estante, na ficha, ao concluir e ao adicionar um livro já lido, a recusa de meses no futuro, o salvamento imediato na estante, a retomada da montagem depois de fechar a página, a retrospectiva de anos anteriores e a combinação entre aparelhos. O quinto cobre o formulário que não fecha com toque fora quando há algo digitado, a variedade das capas desenhadas (paletas e composições), a cor das lombadas, as páginas na ficha, a retrospectiva mensal (páginas dos livros terminados, busca das páginas que faltam, comparação com o mês anterior) e a imagem baixada. O sexto cobre a mensagem de erro com o motivo do servidor, a trilha chegando à nuvem mesmo com uma capa recusada, a junção sem perda entre aparelhos e as cópias automáticas. O sétimo cobre dois aparelhos mexendo ao mesmo tempo (livro novo de um, desmarcado no outro, data posta no outro), campos de versões futuras preservados, versão antiga que não grava por cima, restauração de uma versão da nuvem, páginas em todos os livros e obrigatórias ao adicionar, gênero da capa vindo da busca e a retrospectiva do mês com visual e prévia. O oitavo cobre as capas desenhadas: todas as do catálogo com o acabamento de papel, a lombada com a mesma cor da capa e as capas fixas (Me Chame pelo Seu Nome e títulos com número). O nono confere que as páginas de um livro terminado entram na retrospectiva do mês em que ele terminou, inclusive as que não passaram pelo diário, sem contar duas vezes as que passaram. O décimo cobre a décima nona versão: listas de A a Z e busca na Open Library ao montar a trilha, faixa do céu com o horizonte como progresso, links sem sublinhado, a trilha inteira (o livro do meio maior, rolagem e régua), numeração pela trilha inteira, a frase do visual do ano, o mês sem nome de visual e a escolha entre claro e escuro, que continua depois de recarregar. O décimo primeiro cobre a revisão da vigésima versão: releitura que guarda a leitura anterior (estante, retrospectiva, desistir de reler, junção entre aparelhos), páginas certas nos livros do catálogo marcados como paralelos e nos adicionados à mão, gênero e páginas ao editar um livro do catálogo, título repetido barrado, Esc que não descarta um formulário preenchido, desfazer e apagar de vez respeitados pela nuvem, diário sem limite de quatro anos, armazenamento cheio, duas janelas do app abertas ao mesmo tempo, estado ilegível guardado, livro da Open Library desmarcado ao montar a trilha e a biblioteca desenhada só quando aparece.

## Estrutura

```
index.html             página e estilos
app.js                 o aplicativo (trilha, algoritmo, estante, diário, sincronização)
nuvem.js               autenticação e chamadas ao Supabase
config.js              endereço do projeto e chave publicável
sw.js                  service worker (uso offline)
tema.js                aplica a aparência escolhida (clara ou escura) antes de desenhar a página
manifest.webmanifest   instalação como aplicativo e atalhos do ícone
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
13. Open Library. *Search API*. https://openlibrary.org/dev/docs/api/search
14. Open Library. *Covers API*. https://openlibrary.org/dev/docs/api/covers
15. MDN Web Docs. *shortcuts* (Web app manifest). https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/shortcuts
16. MDN Web Docs. *Navigator: share() method*. https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share
17. Supabase. *Database Functions: Security definer vs invoker*. https://supabase.com/docs/guides/database/functions#security-definer-vs-invoker
