create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  hobby_id text not null,
  category text not null check (category in ('운동형', '지능형', '예술형')),
  created_at timestamptz not null default now(),
  constraint bookmarks_user_hobby_unique unique (user_id, hobby_id)
);

create index if not exists bookmarks_user_created_at_idx
  on public.bookmarks (user_id, created_at desc);

alter table public.bookmarks enable row level security;

grant select, insert, delete on public.bookmarks to authenticated;

create policy "Users can read their own bookmarks"
  on public.bookmarks for select
  using (auth.uid() = user_id);

create policy "Users can add their own bookmarks"
  on public.bookmarks for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their own bookmarks"
  on public.bookmarks for delete
  using (auth.uid() = user_id);