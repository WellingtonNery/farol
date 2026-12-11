-- Testes das políticas RLS. Cada bloco diz o resultado esperado; as linhas que devem falhar mostram ERROR.
\set ON_ERROR_STOP 0
\echo '--- A (aal1) cria e le a propria linha, sem user_id explicito'
set role authenticated;
set request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","aal":"aal1","role":"authenticated"}';
insert into public.trilha_estado (estado, ts) values ('{"order":[],"done":[]}', 100);
select user_id, ts from public.trilha_estado;
\echo '--- A tenta criar linha em nome de B (deve falhar)'
insert into public.trilha_estado (user_id, estado, ts) values ('22222222-2222-2222-2222-222222222222','{}',1);
\echo '--- PATCH com guarda de ts: ts=lt.200 atualiza 1, ts=lt.50 atualiza 0'
update public.trilha_estado set estado='{"a":1}', ts=200 where ts < 200;
update public.trilha_estado set estado='{"a":2}', ts=50 where ts < 50;
select ts from public.trilha_estado;
\echo '--- relogio no futuro (deve falhar)'
update public.trilha_estado set ts=99999999999999;
\echo '--- estado que nao e objeto (deve falhar)'
update public.trilha_estado set estado='[1,2]';
\echo '--- capa valida e invalidas'
insert into public.trilha_capas (livro_id, imagem, versao) values ('quarto','data:image/jpeg;base64,AAAA',1);
insert into public.trilha_capas (livro_id, imagem, versao) values ('../x','data:image/jpeg;base64,AAAA',1);
insert into public.trilha_capas (livro_id, imagem, versao) values ('ok2','javascript:alert(1)',1);
insert into public.trilha_capas (livro_id, imagem, versao) values ('ok3','data:image/svg+xml;base64,AAAA',1);
insert into public.trilha_capas (user_id, livro_id, imagem, versao) values ('11111111-1111-1111-1111-111111111111','quarto','data:image/png;base64,BBBB',2) on conflict (user_id, livro_id) do update set imagem=excluded.imagem, versao=excluded.versao;
select livro_id, versao from public.trilha_capas;
\echo '--- B nao ve nada de A, e nao altera nem apaga'
set request.jwt.claims = '{"sub":"22222222-2222-2222-2222-222222222222","aal":"aal1","role":"authenticated"}';
select count(*) as b_ve_estado from public.trilha_estado;
select count(*) as b_ve_capas from public.trilha_capas;
update public.trilha_estado set ts=300;
delete from public.trilha_capas;
reset role;
select count(*) as capas_de_a_intactas from public.trilha_capas;
\echo '--- anon nao tem acesso nenhum'
set role anon;
select * from public.trilha_estado;
select * from public.trilha_capas;
reset role;
\echo '--- A ativa 2 etapas: sessao aal1 fica cega, aal2 enxerga'
insert into auth.mfa_factors (user_id, status, factor_type) values ('11111111-1111-1111-1111-111111111111','verified','totp');
set role authenticated;
set request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","aal":"aal1","role":"authenticated"}';
select count(*) as aal1_ve from public.trilha_estado;
update public.trilha_estado set ts=400 where true;
insert into public.trilha_capas (livro_id, imagem, versao) values ('outro','data:image/jpeg;base64,AAAA',1);
set request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","aal":"aal2","role":"authenticated"}';
select count(*) as aal2_ve from public.trilha_estado;
update public.trilha_estado set ts=500 where ts < 500;
select ts from public.trilha_estado;
\echo '--- chamar funcao de gatilho pela API (deve falhar)'
select public.trilha_toca();
reset role;
