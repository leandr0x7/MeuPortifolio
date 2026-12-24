-- Arsenal 2x7: assinatura mensal e conteúdo pago (já aplicado no projeto "Portifolio").

create table public.assinaturas (
  user_id uuid primary key references auth.users (id) on delete cascade,
  preapproval_id text not null unique,
  status text not null check (status in ('pending', 'authorized', 'paused', 'cancelled')),
  valido_ate timestamptz, -- até quando o acesso vale; vazio = ainda não pagou
  atualizado_em timestamptz not null default now()
);

create table public.arsenal_conteudo (
  id text primary key check (id ~ '^[a-z0-9-]{1,60}$'),
  prompt text not null,
  estudo jsonb not null default '[]',
  exercicio text,
  codigo text not null,
  atualizado_em timestamptz not null default now()
);

create or replace function public.is_assinante()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.assinaturas a
    where a.user_id = (select auth.uid()) and a.valido_ate > now()
  )
$$;
revoke all on function public.is_assinante() from public, anon;
grant execute on function public.is_assinante() to authenticated;

alter table public.assinaturas enable row level security;
alter table public.arsenal_conteudo enable row level security;
revoke all on public.assinaturas, public.arsenal_conteudo from public, anon, authenticated;

-- a pessoa só lê a própria assinatura; quem grava é a função "assinatura" (service_role)
grant select on public.assinaturas to authenticated;
create policy "vê a própria assinatura" on public.assinaturas for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));

grant select, insert, update, delete on public.arsenal_conteudo to authenticated;
create policy "assinante lê o arsenal" on public.arsenal_conteudo for select to authenticated
  using ((select public.is_assinante()) or (select public.is_admin()));
create policy "admin cria no arsenal" on public.arsenal_conteudo for insert to authenticated
  with check ((select public.is_admin()));
create policy "admin edita o arsenal" on public.arsenal_conteudo for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin apaga do arsenal" on public.arsenal_conteudo for delete to authenticated
  using ((select public.is_admin()));

grant select, insert, update, delete on public.assinaturas to service_role;
grant select, insert, update, delete on public.arsenal_conteudo to service_role;
