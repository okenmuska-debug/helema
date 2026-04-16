-- 用户表
create table if not exists users (
  id text primary key,
  name text default '微醺用户',
  avatar text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 帖子表（所有人共享）
create table if not exists posts (
  id bigint generated always as identity primary key,
  user_id text references users(id),
  title text,
  content text,
  media text[],
  tags jsonb default '[]',
  location text,
  visibility text default 'public',
  likes int default 0,
  comments int default 0,
  created_at timestamptz default now()
);

-- 点赞表
create table if not exists likes (
  user_id text references users(id),
  post_id bigint references posts(id),
  primary key (user_id, post_id)
);

-- 开放读写权限（测试模式）
alter table users enable row level security;
alter table posts enable row level security;
alter table likes enable row level security;

create policy "allow all users" on users for all using (true) with check (true);
create policy "allow all posts" on posts for all using (true) with check (true);
create policy "allow all likes" on likes for all using (true) with check (true);
