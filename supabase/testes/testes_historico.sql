-- Testes do histórico. Rode depois de simula_supabase.sql e schema.sql (ou do schema antigo + correções).
\echo '--- A grava, altera e perde livros: o histórico guarda as versões certas'
begin;
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"22222222-2222-2222-2222-222222222222","aal":"aal1"}',true);
insert into public.trilha_estado (estado, ts) values ('{"done":[{"id":"a","at":"2025-03"},{"id":"b","at":"2025-04"}]}', 1);
update public.trilha_estado set estado='{"done":[{"id":"a","at":"2025-03"},{"id":"b","at":"2025-04"},{"id":"c","at":""}]}', ts=2;
update public.trilha_estado set estado='{"done":[{"id":"a","at":"2025-03"},{"id":"b","at":"2025-04"},{"id":"c","at":"2025-05"}]}', ts=3;
select count(*) as versoes_apos_2_mudancas_seguidas_esperado_1 from public.trilha_historico;
update public.trilha_estado set estado='{"done":[{"id":"a","at":""},{"id":"b","at":""},{"id":"c","at":""}]}', ts=4;
select count(*) as versoes_apos_perder_datas_esperado_2, max(datas) as datas_guardadas_esperado_3 from public.trilha_historico;
commit;
\echo '--- outra conta não vê o histórico de B'
begin; set local role authenticated;
select set_config('request.jwt.claims','{"sub":"11111111-1111-1111-1111-111111111111","aal":"aal2"}',true);
select count(*) as a_ve_historico_de_b_esperado_0 from public.trilha_historico where user_id='22222222-2222-2222-2222-222222222222';
commit;
\echo '--- usuário não escreve no histórico (deve falhar)'
begin; set local role authenticated;
select set_config('request.jwt.claims','{"sub":"22222222-2222-2222-2222-222222222222","aal":"aal1"}',true);
insert into public.trilha_historico (user_id, estado) values ('22222222-2222-2222-2222-222222222222','{}');
rollback;
\echo '--- anon não lê (deve falhar)'
begin; set local role anon; select count(*) from public.trilha_historico; rollback;
\echo '--- limite de 60 versões'
begin; set local role authenticated;
select set_config('request.jwt.claims','{"sub":"22222222-2222-2222-2222-222222222222","aal":"aal1"}',true);
do $$ begin for i in 1..140 loop
  update public.trilha_estado set estado = jsonb_build_object('done', case when i % 2 = 0 then '[{"id":"a","at":"2025-03"}]'::jsonb else '[]'::jsonb end), ts = 10 + i;
end loop; end $$;
select count(*) as versoes_no_maximo_60 from public.trilha_historico;
commit;
