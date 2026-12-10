-- Wave Finance Academy: Phase 1 schema (PostgreSQL 15+, written for Supabase).
-- Principles: curriculum is versioned; answer keys live in separate tables students can never read;
-- students can only read their own records; scores are written by the service role or by the audited regrade function.

create type academy_role as enum ('student','author','admin');
create type content_status as enum ('draft','published','retired');
create type attempt_status as enum ('in_progress','submitted','graded');
create type grader_kind as enum ('deterministic','ai','human');
create type progress_status as enum ('in_progress','complete');

create table profiles(
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text, role academy_role not null default 'student',
  study_schedule jsonb not null default '{}', privacy jsonb not null default '{"ai_tutor_may_store_history":true}',
  created_at timestamptz not null default now());

-- helper: is the caller staff? (security definer so policies on profiles do not recurse)
create function is_staff() returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from profiles where id=auth.uid() and role in ('author','admin')) $$;
create function is_admin() returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from profiles where id=auth.uid() and role='admin') $$;

create table modules(id text primary key, position int not null unique, title text not null, objectives text[] not null default '{}');
create table skills(id text primary key, module_id text references modules(id), name text not null, description text);
create table lessons(id text primary key, module_id text not null references modules(id), day int not null unique check(day>0), title text not null);
create table lesson_versions(
  id uuid primary key default gen_random_uuid(), lesson_id text not null references lessons(id), version int not null check(version>0),
  status content_status not null default 'draft', content jsonb not null,         -- learner-safe content only
  created_by uuid references profiles(id), published_at timestamptz, created_at timestamptz not null default now(),
  unique(lesson_id,version));
create unique index one_published_version on lesson_versions(lesson_id) where status='published';
create table lesson_keys(lesson_version_id uuid primary key references lesson_versions(id) on delete cascade, key jsonb not null);   -- NEVER readable by students
create table prerequisites(lesson_id text references lessons(id), skill_id text references skills(id), min_level int not null check(min_level between 1 and 5), critical boolean not null default false, primary key(lesson_id,skill_id));
create table lesson_skills(lesson_id text references lessons(id), skill_id text references skills(id), primary key(lesson_id,skill_id));
create table exercises(
  id text not null, lesson_version_id uuid not null references lesson_versions(id) on delete cascade, component text not null,
  kind text not null check(kind in ('choice','numeric','written','excel')), points numeric not null check(points>0), spec jsonb not null,
  primary key(lesson_version_id,id));
create table rubrics(lesson_version_id uuid, exercise_id text, criteria jsonb not null, primary key(lesson_version_id,exercise_id),
  foreign key(lesson_version_id,exercise_id) references exercises(lesson_version_id,id) on delete cascade);   -- shown to learners before the task
create table exercise_keys(lesson_version_id uuid, exercise_id text, key jsonb not null, primary key(lesson_version_id,exercise_id),
  foreign key(lesson_version_id,exercise_id) references exercises(lesson_version_id,id) on delete cascade);   -- NEVER readable by students
create table sources(id uuid primary key default gen_random_uuid(), lesson_version_id uuid references lesson_versions(id) on delete cascade, title text not null, url text, publisher text, published_on date, accessed_on date not null default current_date);

create table attempts(
  id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references profiles(id) on delete cascade,
  lesson_version_id uuid not null references lesson_versions(id), component text not null,
  idempotency_key text not null, status attempt_status not null default 'in_progress',
  answers jsonb not null default '{}', points_earned numeric, points_possible numeric,
  started_at timestamptz not null default now(), submitted_at timestamptz, graded_at timestamptz,
  unique(user_id,idempotency_key));                                  -- a refresh or retry cannot create a duplicate submission
create table criterion_scores(
  id uuid primary key default gen_random_uuid(), attempt_id uuid not null references attempts(id) on delete cascade,
  exercise_id text not null, criterion_id text not null default '_total', marks numeric not null, max_marks numeric not null,
  evidence text, graded_by grader_kind not null, grader_ref text, created_at timestamptz not null default now(),
  superseded_by uuid references criterion_scores(id), check(marks>=0 and marks<=max_marks));
create index on criterion_scores(attempt_id) where superseded_by is null;
create table skill_evidence(id uuid primary key default gen_random_uuid(), user_id uuid not null references profiles(id) on delete cascade, skill_id text not null references skills(id), attempt_id uuid references attempts(id),
  pct numeric not null check(pct between 0 and 100), independent boolean not null, reasoning_correct boolean not null, recorded_at timestamptz not null default now());
create table learner_skills(user_id uuid references profiles(id) on delete cascade, skill_id text references skills(id), level int not null default 0 check(level between 0 and 5), next_review date, passed_at date, updated_at timestamptz not null default now(), primary key(user_id,skill_id));
create table lesson_progress(user_id uuid references profiles(id) on delete cascade, lesson_id text references lessons(id), status progress_status not null default 'in_progress', lesson_version_id uuid references lesson_versions(id),
  points_earned numeric, points_possible numeric, completed_at timestamptz, skipped_reason text, primary key(user_id,lesson_id));
create table study_sessions(id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references profiles(id) on delete cascade, lesson_id text references lessons(id), started_at timestamptz not null default now(), ended_at timestamptz, minutes numeric);
create table workbook_submissions(id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references profiles(id) on delete cascade, attempt_id uuid references attempts(id), storage_path text not null, sha256 text, size_bytes int check(size_bytes<=5000000), status text not null default 'uploaded', inspection jsonb, created_at timestamptz not null default now());
create table feedback(id uuid primary key default gen_random_uuid(), attempt_id uuid not null references attempts(id) on delete cascade, body text not null, source grader_kind not null, created_at timestamptz not null default now());
create table external_learning_records(id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references profiles(id) on delete cascade, provider text not null, label text not null, completed_on date, minutes int);
create table tutor_threads(id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references profiles(id) on delete cascade, lesson_id text references lessons(id), created_at timestamptz not null default now());
create table tutor_messages(id uuid primary key default gen_random_uuid(), thread_id uuid not null references tutor_threads(id) on delete cascade, role text not null check(role in ('user','assistant')), content text not null, created_at timestamptz not null default now());
create table audit_events(id bigserial primary key, actor_id uuid, action text not null, entity text not null, entity_id text, before jsonb, after jsonb, at timestamptz not null default now());

-- Audited regrade. The only path for staff to change a grade; keeps full history and recomputes totals and progress.
create function regrade_criterion(p_attempt uuid, p_exercise text, p_criterion text, p_marks numeric, p_reason text) returns void
language plpgsql security definer set search_path=public as $$
declare old criterion_scores; new_id uuid; a attempts; lid text;
begin
  if not is_staff() then raise exception 'not authorized'; end if;
  if p_reason is null or length(trim(p_reason))<5 then raise exception 'a reason is required'; end if;
  select * into old from criterion_scores where attempt_id=p_attempt and exercise_id=p_exercise and criterion_id=p_criterion and superseded_by is null for update;
  if not found then raise exception 'score not found'; end if;
  if p_marks<0 or p_marks>old.max_marks then raise exception 'marks must be between 0 and %',old.max_marks; end if;
  insert into criterion_scores(attempt_id,exercise_id,criterion_id,marks,max_marks,evidence,graded_by,grader_ref)
    values(p_attempt,p_exercise,p_criterion,p_marks,old.max_marks,p_reason,'human',auth.uid()::text) returning id into new_id;
  update criterion_scores set superseded_by=new_id where id=old.id;
  update attempts set points_earned=(select coalesce(sum(marks),0) from criterion_scores where attempt_id=p_attempt and superseded_by is null) where id=p_attempt returning * into a;
  select l.lesson_id into lid from lesson_versions l where l.id=a.lesson_version_id;
  update lesson_progress lp set points_earned=(select coalesce(sum(at.points_earned),0) from attempts at join lesson_versions v on v.id=at.lesson_version_id where at.user_id=a.user_id and v.lesson_id=lid and at.status='graded'),
         points_possible=(select coalesce(sum(at.points_possible),0) from attempts at join lesson_versions v on v.id=at.lesson_version_id where at.user_id=a.user_id and v.lesson_id=lid and at.status='graded')
   where lp.user_id=a.user_id and lp.lesson_id=lid;
  insert into audit_events(actor_id,action,entity,entity_id,before,after) values(auth.uid(),'regrade','criterion_score',p_attempt::text||':'||p_exercise||':'||p_criterion,jsonb_build_object('marks',old.marks),jsonb_build_object('marks',p_marks,'reason',p_reason));
end $$;

-- Learners cannot change their own role.
create function protect_role() returns trigger language plpgsql as $$ begin
  if new.role<>old.role and not (current_setting('role',true)='service_role' or is_admin()) then raise exception 'role cannot be changed'; end if; return new; end $$;
create trigger profiles_protect_role before update on profiles for each row execute function protect_role();

-- Transcript: each learner sees only their own rows (security_invoker applies the caller's RLS).
create view transcript with(security_invoker=true) as
  select lp.user_id,l.day,l.title,lp.status,lp.points_earned,lp.points_possible,
         case when lp.points_possible>0 then round(lp.points_earned/lp.points_possible*100,2) end as pct,lp.completed_at,lp.skipped_reason
  from lesson_progress lp join lessons l on l.id=lp.lesson_id;

-- ---------- Row level security ----------
do $$ declare t text; begin
  for t in select unnest(array['profiles','modules','skills','lessons','lesson_versions','lesson_keys','prerequisites','lesson_skills','exercises','rubrics','exercise_keys','sources','attempts','criterion_scores','skill_evidence','learner_skills','lesson_progress','study_sessions','workbook_submissions','feedback','external_learning_records','tutor_threads','tutor_messages','audit_events']) loop
    execute format('alter table %I enable row level security',t); end loop; end $$;

-- profiles
create policy profiles_self_read on profiles for select using(id=auth.uid() or is_staff());
create policy profiles_self_update on profiles for update using(id=auth.uid()) with check(id=auth.uid());
-- published curriculum is readable by any signed-in user; only staff write
create policy cur_read_modules on modules for select to authenticated using(true);
create policy cur_read_skills on skills for select to authenticated using(true);
create policy cur_read_lessons on lessons for select to authenticated using(true);
create policy cur_read_prereq on prerequisites for select to authenticated using(true);
create policy cur_read_lskills on lesson_skills for select to authenticated using(true);
create policy ver_read on lesson_versions for select to authenticated using(status='published' or is_staff());
create policy ex_read on exercises for select to authenticated using(exists(select 1 from lesson_versions v where v.id=lesson_version_id and (v.status='published' or is_staff())));
create policy rub_read on rubrics for select to authenticated using(exists(select 1 from lesson_versions v where v.id=lesson_version_id and (v.status='published' or is_staff())));
create policy src_read on sources for select to authenticated using(true);
create policy staff_write_modules on modules for all to authenticated using(is_staff()) with check(is_staff());
create policy staff_write_skills on skills for all to authenticated using(is_staff()) with check(is_staff());
create policy staff_write_lessons on lessons for all to authenticated using(is_staff()) with check(is_staff());
create policy staff_write_prereq on prerequisites for all to authenticated using(is_staff()) with check(is_staff());
create policy staff_write_lskills on lesson_skills for all to authenticated using(is_staff()) with check(is_staff());
create policy staff_write_ver on lesson_versions for all to authenticated using(is_staff()) with check(is_staff());
create policy staff_write_ex on exercises for all to authenticated using(is_staff()) with check(is_staff());
create policy staff_write_rub on rubrics for all to authenticated using(is_staff()) with check(is_staff());
create policy staff_write_src on sources for all to authenticated using(is_staff()) with check(is_staff());
-- answer keys: staff only. No student policy exists, so students read nothing.
create policy keys_staff on lesson_keys for all to authenticated using(is_staff()) with check(is_staff());
create policy exkeys_staff on exercise_keys for all to authenticated using(is_staff()) with check(is_staff());
-- learner-owned records: read own; staff read all. Writes below are deliberately narrow.
create policy att_read on attempts for select to authenticated using(user_id=auth.uid() or is_staff());
create policy att_insert on attempts for insert to authenticated with check(user_id=auth.uid() and status='in_progress' and points_earned is null and points_possible is null);
create policy cs_read on criterion_scores for select to authenticated using(exists(select 1 from attempts a where a.id=attempt_id and (a.user_id=auth.uid() or is_staff())));
create policy ev_read on skill_evidence for select to authenticated using(user_id=auth.uid() or is_staff());
create policy ls_read on learner_skills for select to authenticated using(user_id=auth.uid() or is_staff());
create policy lp_read on lesson_progress for select to authenticated using(user_id=auth.uid() or is_staff());
create policy ss_all on study_sessions for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy wb_read on workbook_submissions for select to authenticated using(user_id=auth.uid() or is_staff());
create policy wb_insert on workbook_submissions for insert to authenticated with check(user_id=auth.uid() and status='uploaded' and inspection is null);
create policy fb_read on feedback for select to authenticated using(exists(select 1 from attempts a where a.id=attempt_id and (a.user_id=auth.uid() or is_staff())));
create policy elr_all on external_learning_records for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy tt_all on tutor_threads for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy tm_all on tutor_messages for all to authenticated using(exists(select 1 from tutor_threads t where t.id=thread_id and t.user_id=auth.uid())) with check(exists(select 1 from tutor_threads t where t.id=thread_id and t.user_id=auth.uid()));
create policy audit_read on audit_events for select to authenticated using(is_admin());
-- Scores, evidence, skill levels and progress are written only by the service role (server grader) or regrade_criterion().
revoke all on lesson_keys,exercise_keys from anon,authenticated;
grant select on lesson_keys,exercise_keys to authenticated;     -- gated by staff-only policies above
grant execute on function regrade_criterion(uuid,text,text,numeric,text) to authenticated;
