-- Qadam English website: its own schema. The website's login (qadam_web) can use ONLY this schema,
-- never the bot's tables (qadam_config holds the bot token). Safe to run again.
create schema if not exists web;

create table if not exists web.people (
  id            serial primary key,
  name          text not null,
  role          text not null check (role in ('student', 'supervisor')),
  sees_all      boolean not null default false,          -- the owner: sees every student
  supervisor_id int references web.people(id) on delete set null,
  code_hash     text not null unique,                    -- sha256 of the normalized code; the code itself is never stored here
  tg_id         bigint,                                  -- Telegram chat, set by the bot when the person joins it
  created_at    timestamptz not null default now()
);

create table if not exists web.devices (
  id          uuid primary key default gen_random_uuid(),  -- used in the bot's Yes/No buttons
  token_hash  text not null unique,                        -- sha256 of the cookie token
  person_id   int not null references web.people(id) on delete cascade,
  status      text not null check (status in ('pending', 'ok', 'denied')),
  ua          text,
  created_at  timestamptz not null default now(),
  decided_at  timestamptz,
  decided_by  text,                                        -- 'telegram' or 'supervisor'
  last_seen   timestamptz not null default now()
);
create index if not exists devices_person on web.devices(person_id);

create table if not exists web.kv (
  person_id  int not null references web.people(id) on delete cascade,
  key        text not null,
  value      jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (person_id, key)
);

create table if not exists web.failed_signins (
  ip text not null,
  at timestamptz not null default now()
);
create index if not exists failed_signins_ip on web.failed_signins(ip, at);
