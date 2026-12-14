-- Wave Trading Lab tables. Run once in the Supabase SQL editor (after godbot.sql is fine, or on its own).
-- Row level security is on with no policies, so the public (anon) key can't read or write anything.
-- Only the server, using the service role key, can.

create table if not exists lab_config (
  id int primary key default 1 check (id = 1),
  config jsonb not null default '{}'::jsonb,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into lab_config (id) values (1) on conflict (id) do nothing;

create table if not exists lab_journal (
  id bigserial primary key,
  at timestamptz not null default now(),
  kind text not null check (kind in ('run','warn','info')),
  title text not null check (length(title) <= 200),
  body text check (length(body) <= 4000),
  data jsonb
);
create index if not exists lab_journal_at on lab_journal (at desc);

alter table lab_config enable row level security;
alter table lab_journal enable row level security;
