create table public.course_resume (
 user_id uuid primary key references auth.users(id) on delete cascade,
 lesson_id text not null check (char_length(lesson_id) between 1 and 100)
);
alter table public.course_resume enable row level security;
revoke all on public.course_resume from public, anon, authenticated;
grant select,insert,update on public.course_resume to authenticated;
create policy course_resume_read on public.course_resume for select to authenticated using (user_id=(select auth.uid()));
create policy course_resume_insert on public.course_resume for insert to authenticated with check (user_id=(select auth.uid()));
create policy course_resume_update on public.course_resume for update to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
