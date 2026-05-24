-- =============================================
-- SCHEMA PRIVATE (không exposed ra API)
-- =============================================
create schema if not exists private;


-- =============================================
-- 1. USERS
-- =============================================
create table public.users (
  id         uuid primary key references auth.users(id) on delete cascade,
  email      text unique not null,
  full_name  text,
  avatar_url text,
  provider   text default 'email',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Tự động tạo user trong public.users khi có user mới trong auth.users
create or replace function private.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, full_name, avatar_url, provider)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url',
    new.raw_app_meta_data->>'provider'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- Block user tự sửa email trực tiếp
create or replace function private.prevent_email_change()
returns trigger as $$
begin
  if new.email <> old.email then
    raise exception 'Email cannot be changed directly. Use Supabase Auth to update email.';
  end if;
  return new;
end;
$$ language plpgsql;

create trigger lock_email
  before update on public.users
  for each row execute function private.prevent_email_change();

-- Sync email từ auth.users khi user đổi email qua Supabase Auth
create or replace function private.handle_user_email_update()
returns trigger as $$
begin
  update public.users
  set email = new.email, updated_at = now()
  where id = new.id;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_email_updated
  after update of email on auth.users
  for each row execute function private.handle_user_email_update();


-- =============================================
-- 2. SPACES
-- =============================================
create table public.spaces (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references public.users(id) on delete cascade,
  name        text not null,
  description text,
  color       text,
  icon        text,
  slug        text unique not null,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);


-- =============================================
-- 3. SPACE MEMBERS
-- =============================================
create table public.space_members (
  id        uuid primary key default gen_random_uuid(),
  space_id  uuid not null references public.spaces(id) on delete cascade,
  user_id   uuid not null references public.users(id) on delete cascade,
  user_name text,
  role      text not null default 'viewer'
            check (role in ('admin', 'editor', 'viewer')),
  joined_at timestamptz default now(),
  unique(space_id, user_id)
);


-- =============================================
-- 4. SPACE INVITATIONS
-- =============================================
create table public.space_invitations (
  id         uuid primary key default gen_random_uuid(),
  space_id   uuid not null references public.spaces(id) on delete cascade,
  invited_by uuid not null references public.users(id),
  email      text,
  role       text not null default 'viewer'
             check (role in ('admin', 'editor', 'viewer')),
  token      text unique default gen_random_uuid()::text,
  status     text default 'pending'
             check (status in ('pending', 'accepted', 'expired')),
  expires_at timestamptz default now() + interval '7 days',
  created_at timestamptz default now()
);


-- =============================================
-- 5. BOARDS
-- =============================================
create table public.boards (
  id         uuid primary key default gen_random_uuid(),
  space_id   uuid not null references public.spaces(id) on delete cascade,
  created_by uuid not null references public.users(id),
  created_by_name text,
  name       text not null default 'Untitled board',
  content    jsonb,
  is_public  boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);


-- =============================================
-- 6. BOARD SNAPSHOTS
-- =============================================
create table public.board_snapshots (
  id         uuid primary key default gen_random_uuid(),
  board_id   uuid not null references public.boards(id) on delete cascade,
  created_by uuid not null references public.users(id),
  content    jsonb not null,
  label      text,
  created_at timestamptz default now()
);


-- =============================================
-- INDEXES
-- =============================================
create index on public.spaces (owner_id);
create index on public.spaces (slug);
create index on public.space_members (space_id);
create index on public.space_members (user_id);
create index on public.space_invitations (token);
create index on public.space_invitations (space_id);
create index on public.boards (space_id);
create index on public.boards (created_by);
create index on public.boards (updated_at desc);
create index on public.board_snapshots (board_id, created_at desc);

-- Populate `created_by_name` on insert using the user's stored full_name/email
create or replace function private.set_board_creator_name()
returns trigger as $$
declare
  nm text;
begin
  select coalesce(full_name, email) into nm from public.users where id = NEW.created_by;
  NEW.created_by_name := nm;
  return NEW;
end;
$$ language plpgsql security definer;

create trigger trg_set_board_creator_name
  before insert on public.boards
  for each row execute function private.set_board_creator_name();

-- Backfill / safe-migration: add new columns if table already exists
-- alter table if exists public.spaces
--   add column if not exists color text;

-- alter table if exists public.spaces
--   add column if not exists icon text;

-- alter table if exists public.boards
--   add column if not exists created_by_name text;

-- alter table if exists public.space_members
--   add column if not exists user_name text;

-- =============================================
-- HELPER FUNCTIONS (private schema)
-- =============================================
create or replace function private.is_space_member(sid uuid)
returns boolean as $$
  select exists (
    select 1 from public.space_members
    where space_id = sid and user_id = auth.uid()
  );
$$ language sql security definer stable;

create or replace function private.get_space_role(sid uuid)
returns text as $$
  select role from public.space_members
  where space_id = sid and user_id = auth.uid()
  limit 1;
$$ language sql security definer stable;


-- =============================================
-- ROW LEVEL SECURITY
-- =============================================
alter table public.users             enable row level security;
alter table public.spaces            enable row level security;
alter table public.space_members     enable row level security;
alter table public.space_invitations enable row level security;
alter table public.boards            enable row level security;
alter table public.board_snapshots   enable row level security;


-- ── USERS ──────────────────────────────────
create policy "users_select_own"
  on public.users for select
  using (id = auth.uid());

-- Chỉ cho update full_name và avatar_url, trigger sẽ block đổi email
create policy "users_update_own"
  on public.users for update
  using (id = auth.uid())
  with check (id = auth.uid());


-- ── SPACES ─────────────────────────────────
create policy "spaces_select"
  on public.spaces for select
  using (
    owner_id = auth.uid()
    or private.is_space_member(id)
  );

create policy "spaces_insert"
  on public.spaces for insert
  with check (owner_id = auth.uid());

create policy "spaces_update"
  on public.spaces for update
  using (
    owner_id = auth.uid()
    or private.get_space_role(id) = 'admin'
  );

create policy "spaces_delete"
  on public.spaces for delete
  using (owner_id = auth.uid());


-- ── SPACE MEMBERS ───────────────────────────
create policy "space_members_select"
  on public.space_members for select
  using (private.is_space_member(space_id));

create policy "space_members_insert"
  on public.space_members for insert
  with check (
    exists (
      select 1 from public.spaces
      where id = space_id and owner_id = auth.uid()
    )
    or private.get_space_role(space_id) = 'admin'
  );

create policy "space_members_delete"
  on public.space_members for delete
  using (
    user_id = auth.uid()
    or private.get_space_role(space_id) = 'admin'
    or exists (
      select 1 from public.spaces
      where id = space_id and owner_id = auth.uid()
    )
  );


-- ── SPACE INVITATIONS ───────────────────────
-- SELECT: member của space hoặc người được mời (so email với auth.users, không phải public.users)
create policy "invitations_select"
  on public.space_invitations for select
  using (
    private.is_space_member(space_id)
    or email = (select email from auth.users where id = auth.uid())
  );

-- INSERT: chỉ admin/editor/owner mới mời được
create policy "invitations_insert"
  on public.space_invitations for insert
  with check (
    invited_by = auth.uid()
    and (
      private.get_space_role(space_id) in ('admin', 'editor')
      or exists (
        select 1 from public.spaces
        where id = space_id and owner_id = auth.uid()
      )
    )
  );

-- UPDATE: KHÔNG có policy — việc accept invite xử lý hoàn toàn qua Route Handler + adminClient
-- Điều này ngăn user tự sửa role/token/expires_at trực tiếp


-- Public boards can be listed without signing in.
create policy "boards_select_public"
  on public.boards for select
  to anon
  using (is_public = true);

create policy "boards_select_authenticated"
  on public.boards for select
  to authenticated
  using (
    is_public = true
    or private.is_space_member(space_id)
  );

create policy "boards_insert"
  on public.boards for insert
  with check (
    created_by = auth.uid()
    and private.get_space_role(space_id) in ('admin', 'editor')
  );

create policy "boards_update"
  on public.boards for update
  using (private.get_space_role(space_id) in ('admin', 'editor'));

create policy "boards_delete"
  on public.boards for delete
  using (
    created_by = auth.uid()
    or private.get_space_role(space_id) = 'admin'
  );


-- ── BOARD SNAPSHOTS ─────────────────────────
create policy "snapshots_select"
  on public.board_snapshots for select
  using (
    exists (
      select 1 from public.boards
      where id = board_id
      and private.is_space_member(space_id)
    )
  );

create policy "snapshots_insert"
  on public.board_snapshots for insert
  with check (
    created_by = auth.uid()
    and exists (
      select 1 from public.boards
      where id = board_id
      and private.get_space_role(space_id) in ('admin', 'editor')
    )
  );


-- =============================================
-- GRANTS
-- =============================================
-- Private helpers are used by RLS policies, so authenticated users need access.
grant usage on schema private to authenticated;
grant execute on function private.handle_new_user() to authenticated;
grant execute on function private.handle_user_email_update() to authenticated;
grant execute on function private.prevent_email_change() to authenticated;
grant execute on function private.is_space_member(uuid) to authenticated;
grant execute on function private.get_space_role(uuid) to authenticated;

-- Client-accessible tables
grant select, update on public.users to authenticated;
grant select, insert, update, delete on public.spaces to authenticated;
grant select, insert, delete on public.space_members to authenticated;
grant select, insert on public.space_invitations to authenticated;
grant select, insert, update, delete on public.boards to authenticated;
grant select, insert on public.board_snapshots to authenticated;

-- Public board listing can be read without signing in.
grant select on public.boards to anon;