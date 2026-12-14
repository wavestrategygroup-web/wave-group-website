-- God Bot 2.0 tables. Run once in the Supabase SQL editor.
-- Row level security is on with no policies, so the public (anon) key can't read or write
-- anything. Only the server, using the service role key, can.

create table if not exists godbot_config (
  id int primary key default 1 check (id = 1),
  config jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into godbot_config (id) values (1) on conflict (id) do nothing;

create table if not exists godbot_logs (
  id bigserial primary key,
  at timestamptz not null default now(),
  type text not null check (type in ('INFO','WARN','SUCCESS','ERROR','TRADE')),
  msg text not null check (length(msg) <= 500),
  mint text
);
create index if not exists godbot_logs_at on godbot_logs (at desc);

create table if not exists godbot_positions (
  id bigserial primary key,
  mint text not null,
  name text, symbol text,
  mode text not null default 'paper' check (mode in ('paper')),
  status text not null check (status in ('open','closed')),
  opened_at timestamptz not null,
  closed_at timestamptz,
  updated_at timestamptz,
  entry_price double precision not null,
  fill_price double precision not null,
  sol_usd_entry double precision not null,
  cost_sol double precision not null,
  tokens double precision not null,
  last_price double precision,
  peak_price double precision,
  exit_price double precision,
  exit_reason text,
  proceeds_sol double precision,
  pnl_sol double precision,
  pnl_pct double precision
);
create index if not exists godbot_positions_status on godbot_positions (status);
-- One open position per token at a time.
create unique index if not exists godbot_one_open_per_mint on godbot_positions (mint) where status = 'open';

alter table godbot_config enable row level security;
alter table godbot_logs enable row level security;
alter table godbot_positions enable row level security;

-- Keep the log table small: anything older than 14 days can go.
-- (Run by hand, or schedule with pg_cron if you enable it.)
-- delete from godbot_logs where at < now() - interval '14 days';

-- The old tables from the first version (portfolio, bot_logs, sniper_config) were readable and
-- writable with the public key. Lock them down too if they still exist:
do $$ begin
  if to_regclass('public.portfolio') is not null then execute 'alter table public.portfolio enable row level security'; end if;
  if to_regclass('public.bot_logs') is not null then execute 'alter table public.bot_logs enable row level security'; end if;
  if to_regclass('public.sniper_config') is not null then execute 'alter table public.sniper_config enable row level security'; end if;
  if to_regclass('public.watchlist') is not null then execute 'alter table public.watchlist enable row level security'; end if;
end $$;
