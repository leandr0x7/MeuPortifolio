-- Arsenal 2x7: compra única (acesso vitalício) e conteúdo pago (já aplicado no projeto "Portifolio").

create table public.compras (
  user_id uuid primary key references auth.users (id) on delete cascade,
  pagamento_id text unique, -- número do pagamento no Mercado Pago
  pago_em timestamptz, -- vazio = foi pagar e ainda não pagou, ou foi estornado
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

-- o nome vem da época da assinatura; hoje quer dizer "comprou o acesso vitalício"
create or replace function public.is_assinante()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.compras c
    where c.user_id = (select auth.uid()) and c.pago_em is not null
  )
$$;
revoke all on function public.is_assinante() from public, anon;
grant execute on function public.is_assinante() to authenticated;

alter table public.compras enable row level security;
alter table public.arsenal_conteudo enable row level security;
revoke all on public.compras, public.arsenal_conteudo from public, anon, authenticated;

-- a pessoa só lê a própria compra; quem grava é a função "compra" (service_role)
grant select on public.compras to authenticated;
create policy "vê a própria compra" on public.compras for select to authenticated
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

grant select, insert, update, delete on public.compras to service_role;
grant select, insert, update, delete on public.arsenal_conteudo to service_role;
