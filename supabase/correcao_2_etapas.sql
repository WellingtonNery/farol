-- Correção (11/12/2026): a sincronização era recusada ("O servidor recusou o acesso").
-- Causa: a regra que exige a verificação em duas etapas lia auth.mfa_factors direto, e no Supabase
-- o papel "authenticated" não tem permissão de ler essa tabela. Toda leitura e gravação dava
-- "permission denied for table mfa_factors" (erro 42501, que o servidor devolve como 403).
-- Esta correção troca essa leitura por uma função SECURITY DEFINER que só responde sobre o próprio usuário.
-- Pode rodar mais de uma vez sem problema. Não apaga nem altera nenhum dado.

-- Verifica se o usuário tem a verificação em duas etapas ativada.
-- O papel "authenticated" não pode ler auth.mfa_factors no Supabase (permission denied), então a
-- consulta fica numa função SECURITY DEFINER, com search_path vazio, que só responde sobre o próprio usuário.
create or replace function public.trilha_tem_2_etapas()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from auth.mfa_factors f
    where f.user_id = (select auth.uid()) and f.status = 'verified'
  );
$$;
revoke all on function public.trilha_tem_2_etapas() from public, anon;
grant execute on function public.trilha_tem_2_etapas() to authenticated;

drop policy if exists "exige 2 etapas se ativada" on public.trilha_estado;
create policy "exige 2 etapas se ativada" on public.trilha_estado
  as restrictive for all to authenticated
  using ((select auth.jwt() ->> 'aal') = 'aal2' or not (select public.trilha_tem_2_etapas()))
  with check ((select auth.jwt() ->> 'aal') = 'aal2' or not (select public.trilha_tem_2_etapas()));

drop policy if exists "exige 2 etapas se ativada" on public.trilha_capas;
create policy "exige 2 etapas se ativada" on public.trilha_capas
  as restrictive for all to authenticated
  using ((select auth.jwt() ->> 'aal') = 'aal2' or not (select public.trilha_tem_2_etapas()))
  with check ((select auth.jwt() ->> 'aal') = 'aal2' or not (select public.trilha_tem_2_etapas()));
