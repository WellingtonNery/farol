-- Simula o essencial do Supabase num Postgres local (papéis, esquema auth, auth.uid(), auth.jwt()).
-- Uso: createdb teste && psql -d teste -f simula_supabase.sql && psql -d teste -f ../schema.sql && psql -d teste -f testes_rls.sql
-- Não rode isto no Supabase de verdade.
create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
create schema auth;
create table auth.users (id uuid primary key, email text);
create table auth.mfa_factors (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id), status text, factor_type text);
create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
create function auth.uid() returns uuid language sql stable as $$ select nullif(auth.jwt()->>'sub','')::uuid $$;
grant usage on schema auth to anon, authenticated;
grant execute on function auth.jwt(), auth.uid() to anon, authenticated;
-- Como no Supabase de verdade: o papel authenticated NÃO lê auth.mfa_factors (por isso a função SECURITY DEFINER no schema).
grant usage on schema public to anon, authenticated;
insert into auth.users values ('11111111-1111-1111-1111-111111111111','a@x.com'),('22222222-2222-2222-2222-222222222222','b@x.com');
