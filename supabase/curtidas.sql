-- Curtidas e visitas dos projetos do portfólio.
-- Rodar uma vez no SQL Editor do projeto "Portifolio" (pode rodar de novo sem problema).
-- `visitante` é um código aleatório guardado no navegador: não identifica ninguém.
-- ponytail: um script pode inventar visitantes e inflar os números; se acontecer, pôr captcha.

create table if not exists public.projeto_sinais (
  slug text not null check (slug ~ '^[a-z0-9-]{1,60}$'),
  visitante uuid not null,
  tipo text not null check (tipo in ('curtida', 'visita')),
  criado_em timestamptz not null default now(),
  primary key (slug, tipo, visitante) -- cada navegador conta uma vez só
);

-- ninguém lê nem grava direto na tabela: só pelas duas funções abaixo
alter table public.projeto_sinais enable row level security;
revoke all on public.projeto_sinais from public, anon, authenticated;

create or replace function public.ranking_projetos()
returns table (slug text, curtidas int, visitas int)
language sql stable security definer set search_path = '' as $$
  select s.slug,
         count(*) filter (where s.tipo = 'curtida')::int,
         count(*) filter (where s.tipo = 'visita')::int
  from public.projeto_sinais s
  group by s.slug
$$;

-- p_ativo = false desfaz a curtida
create or replace function public.marcar_projeto(p_slug text, p_visitante uuid, p_tipo text, p_ativo boolean default true)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_ativo then
    insert into public.projeto_sinais (slug, visitante, tipo) values (p_slug, p_visitante, p_tipo)
    on conflict do nothing;
  elsif p_tipo = 'curtida' then
    delete from public.projeto_sinais s
    where s.slug = p_slug and s.visitante = p_visitante and s.tipo = 'curtida';
  end if;
end
$$;

revoke all on function public.ranking_projetos() from public;
revoke all on function public.marcar_projeto(text, uuid, text, boolean) from public;
grant execute on function public.ranking_projetos() to anon, authenticated;
grant execute on function public.marcar_projeto(text, uuid, text, boolean) to anon, authenticated;
