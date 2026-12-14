-- Testes do conta.sql (v23). Rode depois de simula_supabase.sql, schema.sql, correcao_2_etapas.sql, historico.sql e conta.sql.
-- Cada bloco diz o resultado esperado; as linhas que devem falhar mostram ERROR.
\set ON_ERROR_STOP 0
\echo '--- A manda um comentario: user_id e email saem do token'
set role authenticated;
set request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","email":"a@x.com","aal":"aal1","role":"authenticated"}';
insert into public.trilha_comentarios (tipo, texto, versao, aparelho, erros) values ('ideia','Seria bom ver no computador',23,'Android, Chrome','[{"t":"x","m":"erro"}]');
\echo '--- A tenta mandar em nome de B, ou com outro email (deve falhar 2x)'
insert into public.trilha_comentarios (user_id, tipo, texto) values ('22222222-2222-2222-2222-222222222222','outro','x');
insert into public.trilha_comentarios (email, tipo, texto) values ('falso@x.com','outro','x');
\echo '--- tipo invalido e texto vazio (deve falhar 2x)'
insert into public.trilha_comentarios (tipo, texto) values ('spam','x');
insert into public.trilha_comentarios (tipo, texto) values ('ideia','');
\echo '--- ninguem le os comentarios pelo app (deve falhar)'
select * from public.trilha_comentarios;
\echo '--- limite de 20 por dia: o 21o falha'
insert into public.trilha_comentarios (tipo, texto) select 'outro', 'n'||g from generate_series(2,20) g;
insert into public.trilha_comentarios (tipo, texto) values ('outro','vigesimo primeiro');
reset role;
select user_id, email, count(*) as comentarios_de_a from public.trilha_comentarios group by 1,2;
\echo '--- anon nao manda nem apaga conta (deve falhar 2x)'
set role anon;
insert into public.trilha_comentarios (tipo, texto) values ('ideia','x');
select public.apagar_minha_conta();
reset role;
\echo '--- B com 2 etapas e sessao aal1 nao apaga (deve falhar)'
insert into auth.mfa_factors (user_id, status, factor_type) values ('22222222-2222-2222-2222-222222222222','verified','totp');
set role authenticated;
set request.jwt.claims = '{"sub":"22222222-2222-2222-2222-222222222222","email":"b@x.com","aal":"aal1","role":"authenticated"}';
select public.apagar_minha_conta();
reset role;
select count(*) as b_continua from auth.users where id='22222222-2222-2222-2222-222222222222';
\echo '--- A apaga a propria conta: some o usuario e tudo dele; B fica'
insert into public.trilha_estado (user_id, estado, ts) values ('11111111-1111-1111-1111-111111111111','{"order":[],"done":[]}',1) on conflict do nothing;
set role authenticated;
set request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","email":"a@x.com","aal":"aal1","role":"authenticated"}';
select public.apagar_minha_conta();
reset role;
select (select count(*) from auth.users where id='11111111-1111-1111-1111-111111111111') as a_usuario,
       (select count(*) from public.trilha_estado where user_id='11111111-1111-1111-1111-111111111111') as a_estado,
       (select count(*) from public.trilha_comentarios where user_id='11111111-1111-1111-1111-111111111111') as a_comentarios,
       (select count(*) from auth.users where id='22222222-2222-2222-2222-222222222222') as b_usuario;
