create table if not exists settings (
  id integer primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists services (
  id serial primary key,
  slug text unique not null,
  title text not null,
  audience text not null,
  summary text not null,
  body text not null,
  sort_order integer not null default 0,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists offices (
  id serial primary key,
  slug text unique not null,
  name text not null,
  address text not null,
  city text not null,
  cap text not null,
  province text not null,
  phone text not null,
  whatsapp text not null,
  hours jsonb not null,
  maps_query text not null,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists closures (
  id serial primary key,
  office_slug text,
  start_date date not null,
  end_date date not null,
  reason text not null
);

create table if not exists notices (
  id serial primary key,
  message text not null,
  active boolean not null default true,
  starts_on date,
  ends_on date
);

create table if not exists news (
  id serial primary key,
  slug text unique not null,
  title text not null,
  excerpt text not null,
  body text not null,
  published_on date not null,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists transparency_docs (
  id serial primary key,
  slug text unique not null,
  title text not null,
  description text not null,
  filename text,
  mime text,
  content bytea,
  updated_at timestamptz not null default now()
);

create table if not exists contact_requests (
  id serial primary key,
  created_at timestamptz not null default now(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  office text not null,
  service text not null,
  message text not null,
  privacy_accepted boolean not null,
  status text not null default 'nuova',
  notes text not null default ''
);

create table if not exists app_kv (
  key text primary key,
  value text not null
);

create index if not exists contact_requests_created_idx on contact_requests (created_at desc);
create index if not exists news_published_idx on news (published, published_on desc);
