-- Farol, v23 (14/12/2026): apagar a própria conta e mandar comentários pelo app.
-- Rode este arquivo inteiro no SQL Editor do Supabase, primeiro no projeto dev e depois no de verdade.
-- Pode rodar mais de uma vez. Não apaga nem altera nenhum dado que já existe.
-- Precisa do schema.sql e do correcao_2_etapas.sql (usa a função trilha_tem_2_etapas).

-- ---------- apagar a própria conta ----------
-- A API comum do Supabase não deixa o app apagar um usuário. Esta função roda com os direitos do dono
-- (SECURITY DEFINER), mas só apaga a conta de quem a chamou: auth.uid() vem do token da sessão.
-- As tabelas trilha_estado, trilha_capas, trilha_historico e trilha_comentarios apagam junto (on delete cascade).
-- Se a conta tiver verificação em duas etapas, a sessão precisa estar com as duas (aal2).
create or replace function public.apagar_minha_conta()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  eu uuid := (select auth.uid());
begin
  if eu is null then
    raise exception 'sem sessão' using errcode = '28000';
  end if;
  if (select public.trilha_tem_2_etapas()) and coalesce((select auth.jwt() ->> 'aal'), '') <> 'aal2' then
    raise exception 'exige 2 etapas' using errcode = '42501';
  end if;
  delete from auth.users where id = eu;
end;
$$;
revoke all on function public.apagar_minha_conta() from public, anon;
grant execute on function public.apagar_minha_conta() to authenticated;

-- ---------- comentários dos testadores ----------
-- Cada pessoa só escreve, e só com o próprio usuário. Ninguém lê pelo app: você lê no painel
-- (Table Editor, trilha_comentarios). O e-mail vem do token da sessão, não do que o app manda.
create table if not exists public.trilha_comentarios (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  email text not null default coalesce(auth.jwt() ->> 'email', ''),
  tipo text not null,
  texto text not null,
  versao integer not null default 0,
  aparelho text not null default '',
  erros jsonb,
  criado_em timestamptz not null default now(),
  constraint comentario_tipo check (tipo in ('problema', 'ideia', 'outro')),
  constraint comentario_texto check (char_length(texto) between 1 and 4000),
  constraint comentario_aparelho check (char_length(aparelho) <= 120),
  constraint comentario_erros check (erros is null or (jsonb_typeof(erros) = 'array' and octet_length(erros::text) <= 20000))
);
create index if not exists trilha_comentarios_quando on public.trilha_comentarios (user_id, criado_em desc);

revoke all on table public.trilha_comentarios from public, anon, authenticated;
-- só estas colunas podem vir do app; user_id e email saem dos valores padrão acima
grant insert (tipo, texto, versao, aparelho, erros) on table public.trilha_comentarios to authenticated;
-- RLS ligada (sem FORCE), como no histórico: a contagem do limite, feita pelo dono da tabela, enxerga as linhas.
alter table public.trilha_comentarios enable row level security;

drop policy if exists "dono escreve comentario" on public.trilha_comentarios;
create policy "dono escreve comentario" on public.trilha_comentarios
  for insert to authenticated with check ((select auth.uid()) = user_id);

-- limite: 20 comentários por pessoa a cada 24 horas
create or replace function public.trilha_limite_comentarios()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.trilha_comentarios c
      where c.user_id = new.user_id and c.criado_em > now() - interval '24 hours') >= 20 then
    raise exception 'limite de comentários por dia' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
revoke all on function public.trilha_limite_comentarios() from public, anon, authenticated;
drop trigger if exists trilha_limite_comentarios on public.trilha_comentarios;
create trigger trilha_limite_comentarios before insert on public.trilha_comentarios
  for each row execute function public.trilha_limite_comentarios();
