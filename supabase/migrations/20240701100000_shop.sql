-- Sundry: shelf, orders, packing.

create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  email text,
  role text not null default 'shopper' check (role in ('shopper', 'staff')),
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price_cents integer not null,
  in_stock boolean not null default true
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'placed' check (status in ('placed', 'packed', 'done')),
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid not null references public.products (id),
  qty integer not null check (qty > 0),
  price_cents integer not null
);

create index orders_user_idx on public.orders (user_id);
create index order_items_order_idx on public.order_items (order_id);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'staff');
$$;

create policy "profiles self or staff" on public.profiles for select using (id = auth.uid() or public.is_staff());
create policy "profiles self update" on public.profiles for update using (id = auth.uid());
create policy "products readable" on public.products for select using (true);
create policy "orders self or staff" on public.orders for select
  using (user_id = auth.uid() or public.is_staff());
create policy "orders insert self" on public.orders for insert
  with check (user_id = auth.uid());
create policy "items via order" on public.order_items for select
  using (
    exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_staff()))
  );
create policy "items insert self" on public.order_items for insert
  with check (
    exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
  );

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'shopper')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.place_order(
  product uuid,
  qty integer
) returns uuid language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  oid uuid;
  price integer;
  stock boolean;
begin
  if uid is null then raise exception 'Not signed in'; end if;
  if qty is null or qty < 1 then raise exception 'Need at least one'; end if;
  select price_cents, in_stock into price, stock from public.products where id = product;
  if price is null then raise exception 'Unknown product'; end if;
  if not stock then raise exception 'That one is gone'; end if;
  insert into public.orders (user_id) values (uid) returning id into oid;
  insert into public.order_items (order_id, product_id, qty, price_cents)
  values (oid, product, qty, price);
  return oid;
end;
$$;

grant execute on function public.place_order(uuid, integer) to authenticated;
grant execute on function public.is_staff() to authenticated;
