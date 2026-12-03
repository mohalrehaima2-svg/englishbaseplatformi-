create table classes(code text primary key, created_at text default (datetime('now')));
create table students(id text primary key, name text not null, class_code text not null references classes(code), token_hash text not null, recovery_hash text, created_at text default (datetime('now')));
create table progress(student_id text primary key references students(id) on delete cascade, points integer default 0, level text, units_passed integer default 0, placement text, review_count integer default 0, days integer default 0, data text default '[]', state text, updated_at text default (datetime('now')));
create index students_recovery on students(recovery_hash);
