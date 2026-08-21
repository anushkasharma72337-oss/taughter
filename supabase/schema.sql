create extension if not exists pgcrypto;

create table if not exists public.institutes (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    slug text not null unique,
    logo_url text,
    address text,
    phone text,
    email text,
    academic_year text,
    settings jsonb not null default '{}'::jsonb,
    subscription_tier text not null default 'free',
    is_active boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists public.users (
    id uuid primary key references auth.users(id) on delete cascade,
    email text not null,
    full_name text not null,
    phone text,
    avatar_url text,
    role text not null default 'owner',
    institute_id uuid references public.institutes(id) on delete set null,
    is_active boolean not null default true,
    last_login timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
    new_institute_id uuid;
    institute_name text := coalesce(new.raw_user_meta_data->>'institute_name', 'My Institute');
    institute_slug text := lower(regexp_replace(institute_name, '[^a-zA-Z0-9]+', '-', 'g')) || '-' || substring(new.id::text, 1, 8);
begin
    insert into public.institutes (name, slug, email)
    values (institute_name, institute_slug, new.email)
    returning id into new_institute_id;

    insert into public.users (id, email, full_name, role, institute_id)
    values (
        new.id,
        new.email,
        coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
        coalesce(new.raw_user_meta_data->>'role', 'owner'),
        new_institute_id
    );
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();

alter table public.institutes enable row level security;
alter table public.users enable row level security;

create policy "Users can view their institute"
    on public.institutes for select to authenticated
    using (id in (select institute_id from public.users where id = auth.uid()));

create policy "Users can view their profile"
    on public.users for select to authenticated
    using (id = auth.uid());