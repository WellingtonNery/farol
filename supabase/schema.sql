-- Farol (antes Trilha de leitura): esquema do banco (Supabase / Postgres).
-- Rode este arquivo inteiro uma vez no SQL Editor do Supabase. Pode rodar de novo sem estragar nada.
--
-- Defesas, em camadas:
-- 1. RLS (Row Level Security) ligado e FORÇADO nas duas tabelas: cada conta só lê e grava a própria linha.
-- 2. Permissões mínimas: o papel "anon" (quem não entrou) não tem acesso nenhum; "authenticated" só o necessário.
-- 3. Se a conta tiver verificação em duas etapas, uma sessão só com senha (aal1) não vê nem grava nada.
-- 4. Limites no próprio banco: tamanho do estado, formato e tamanho das imagens, número de capas, relógio.

-- ---------- tabelas ----------
create table if not exists public.trilha_estado (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  estado jsonb not null,
  ts bigint not null default 0,
  atualizado_em timestamptz not null default now(),
  constraint estado_e_objeto check (jsonb_typeof(estado) = 'object'),
  constraint estado_tamanho check (octet_length(estado::text) <= 2000000)
);

create table if not exists public.trilha_capas (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  livro_id text not null,
  imagem text not null,
  versao bigint not null,
  atualizado_em timestamptz not null default now(),
  primary key (user_id, livro_id),
  constraint livro_id_formato check (livro_id ~ '^[a-z0-9]{1,40}$'),
  constraint imagem_tamanho check (length(imagem) <= 400000),
  constraint imagem_formato check (imagem ~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$')
);

-- ---------- gatilhos: hora da alteração, relógio e limite de capas ----------
create or replace function public.trilha_toca()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.ts > (extract(epoch from now()) * 1000)::bigint + 86400000 then
    raise exception 'ts no futuro: confira o relógio do aparelho';
  end if;
  new.atualizado_em := now();
  return new;
end
$$;

create or replace function public.trilha_capas_toca()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' and (select count(*) from public.trilha_capas c where c.user_id = new.user_id) >= 400 then
    raise exception 'limite de 400 capas atingido';
  end if;
  new.atualizado_em := now();
  return new;
end
$$;

drop trigger if exists trilha_toca on public.trilha_estado;
create trigger trilha_toca before insert or update on public.trilha_estado
  for each row execute function public.trilha_toca();

drop trigger if exists trilha_capas_toca on public.trilha_capas;
create trigger trilha_capas_toca before insert or update on public.trilha_capas
  for each row execute function public.trilha_capas_toca();

-- funções de gatilho não são chamáveis pela API
revoke all on function public.trilha_toca() from public, anon, authenticated;
revoke all on function public.trilha_capas_toca() from public, anon, authenticated;

-- ---------- permissões mínimas ----------
revoke all on table public.trilha_estado from public, anon, authenticated;
revoke all on table public.trilha_capas from public, anon, authenticated;
grant select, insert, update, delete on table public.trilha_estado to authenticated;
grant select, insert, update, delete on table public.trilha_capas to authenticated;

-- ---------- RLS ----------
alter table public.trilha_estado enable row level security;
alter table public.trilha_estado force row level security;
alter table public.trilha_capas enable row level security;
alter table public.trilha_capas force row level security;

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

drop policy if exists "dono le" on public.trilha_estado;
drop policy if exists "dono cria" on public.trilha_estado;
drop policy if exists "dono altera" on public.trilha_estado;
drop policy if exists "dono apaga" on public.trilha_estado;
drop policy if exists "exige 2 etapas se ativada" on public.trilha_estado;

create policy "dono le" on public.trilha_estado
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "dono cria" on public.trilha_estado
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "dono altera" on public.trilha_estado
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "dono apaga" on public.trilha_estado
  for delete to authenticated using ((select auth.uid()) = user_id);
-- restritiva: soma-se às de cima. Com 2 etapas ativada, só sessões aal2 passam.
create policy "exige 2 etapas se ativada" on public.trilha_estado
  as restrictive for all to authenticated
  using ((select auth.jwt() ->> 'aal') = 'aal2' or not (select public.trilha_tem_2_etapas()))
  with check ((select auth.jwt() ->> 'aal') = 'aal2' or not (select public.trilha_tem_2_etapas()));

drop policy if exists "dono le" on public.trilha_capas;
drop policy if exists "dono cria" on public.trilha_capas;
drop policy if exists "dono altera" on public.trilha_capas;
drop policy if exists "dono apaga" on public.trilha_capas;
drop policy if exists "exige 2 etapas se ativada" on public.trilha_capas;

create policy "dono le" on public.trilha_capas
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "dono cria" on public.trilha_capas
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "dono altera" on public.trilha_capas
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "dono apaga" on public.trilha_capas
  for delete to authenticated using ((select auth.uid()) = user_id);
create policy "exige 2 etapas se ativada" on public.trilha_capas
  as restrictive for all to authenticated
  using ((select auth.jwt() ->> 'aal') = 'aal2' or not (select public.trilha_tem_2_etapas()))
  with check ((select auth.jwt() ->> 'aal') = 'aal2' or not (select public.trilha_tem_2_etapas()));

-- ===== Histórico (versões anteriores da trilha) =====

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
