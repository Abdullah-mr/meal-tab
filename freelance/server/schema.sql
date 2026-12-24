-- Lancelon database. Browsers cannot read or write the "app" schema at all; only the server function can.
create schema if not exists app;
revoke all on schema app from public, anon, authenticated;

create table app.docs (
  n bigint generated always as identity,
  kind text not null, id text not null, data jsonb not null,
  primary key (kind, id)
);
create index docs_order on app.docs (n);
create unique index one_profile_per_login on app.docs ((data->>'auth')) where kind = 'users';
alter table app.docs enable row level security;

create table app.meta (
  id int primary key check (id = 1),
  seq bigint not null default 1, version bigint not null default 1,
  settings jsonb not null, join_code text not null, setup_hash text
);
alter table app.meta enable row level security;

-- Money entries can be added but never changed or removed.
create function app.keep_ledger() returns trigger language plpgsql set search_path = '' as $$
begin raise exception 'Money entries cannot be changed or removed'; end $$;
create trigger ledger_is_final before update or delete on app.docs for each row when (old.kind = 'ledger') execute function app.keep_ledger();

-- One public number that goes up on every change, so open apps know when to refresh.
create table public.pulse (id int primary key check (id = 1), v bigint not null);
alter table public.pulse enable row level security;
revoke all on public.pulse from anon, authenticated;
grant select on public.pulse to authenticated;
create policy "signed-in people can see the change counter" on public.pulse for select to authenticated using (true);
insert into public.pulse values (1, 1);

-- Files: private. People upload into their own folder; downloads go through the server, which checks access.
insert into storage.buckets (id, name, public, file_size_limit) values ('files', 'files', false, 5242880);
create policy "upload to own folder" on storage.objects for insert to authenticated
  with check (bucket_id = 'files' and (storage.foldername(name))[1] = (select auth.uid())::text);
