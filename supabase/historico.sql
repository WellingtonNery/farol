-- Histórico da trilha no servidor (11/12/2026).
-- Guarda sozinho uma versão anterior da trilha a cada meia hora de uso e SEMPRE que uma gravação
-- deixaria menos livros lidos ou menos datas do que antes. Ficam as 60 versões mais recentes de cada conta.
-- No app: Conta e backup, "Versões guardadas na nuvem", Restaurar.
-- Pode rodar mais de uma vez. Não apaga nem altera a trilha atual.

create table if not exists public.trilha_historico (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  estado jsonb not null,
  ts bigint not null default 0,
  lidos integer not null default 0,
  datas integer not null default 0,
  criado_em timestamptz not null default now()
);
create index if not exists trilha_historico_dono on public.trilha_historico (user_id, criado_em desc);

revoke all on table public.trilha_historico from public, anon, authenticated;
grant select on table public.trilha_historico to authenticated;
-- RLS ligada (sem FORCE): o dono da tabela, que é quem grava pelo gatilho, não passa pelas regras;
-- os usuários só leem as próprias versões.
alter table public.trilha_historico enable row level security;

drop policy if exists "dono le historico" on public.trilha_historico;
create policy "dono le historico" on public.trilha_historico
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "exige 2 etapas se ativada" on public.trilha_historico;
create policy "exige 2 etapas se ativada" on public.trilha_historico
  as restrictive for all to authenticated
  using ((select auth.jwt() ->> 'aal') = 'aal2' or not (select public.trilha_tem_2_etapas()));

create or replace function public.trilha_conta(e jsonb, so_com_data boolean)
returns integer language sql immutable set search_path = '' as $$
  select count(*)::integer
  from jsonb_array_elements(case when jsonb_typeof(e -> 'done') = 'array' then e -> 'done' else '[]'::jsonb end) x
  where not so_com_data or coalesce(x ->> 'at', '') <> '';
$$;
revoke all on function public.trilha_conta(jsonb, boolean) from public, anon, authenticated;

create or replace function public.trilha_guarda_historico()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  ultimo timestamptz;
  perdeu boolean;
begin
  if old.estado is not distinct from new.estado then
    return new;
  end if;
  select max(h.criado_em) into ultimo from public.trilha_historico h where h.user_id = old.user_id;
  perdeu := public.trilha_conta(new.estado, false) < public.trilha_conta(old.estado, false)
         or public.trilha_conta(new.estado, true) < public.trilha_conta(old.estado, true);
  if perdeu or ultimo is null or ultimo < now() - interval '30 minutes' then
    insert into public.trilha_historico (user_id, estado, ts, lidos, datas)
    values (old.user_id, old.estado, old.ts, public.trilha_conta(old.estado, false), public.trilha_conta(old.estado, true));
    delete from public.trilha_historico h
    where h.user_id = old.user_id
      and h.id not in (select h2.id from public.trilha_historico h2 where h2.user_id = old.user_id order by h2.criado_em desc, h2.id desc limit 60);
  end if;
  return new;
end;
$$;
revoke all on function public.trilha_guarda_historico() from public, anon, authenticated;

drop trigger if exists trilha_historico_t on public.trilha_estado;
create trigger trilha_historico_t after update on public.trilha_estado
  for each row execute function public.trilha_guarda_historico();
