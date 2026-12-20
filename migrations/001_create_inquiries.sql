create table if not exists inquiries (
  id bigserial primary key,
  kind text not null,
  name text not null,
  email text not null,
  shop_name text,
  state text,
  website text,
  details text not null,
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);
