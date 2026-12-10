-- Run after the migration on a scratch database. Stubs Supabase's auth schema and roles. Each check raises on failure.
\set ON_ERROR_STOP on
create schema auth; create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
do $$ begin if not exists(select 1 from pg_roles where rolname='anon') then create role anon nologin; end if; if not exists(select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if; if not exists(select 1 from pg_roles where rolname='service_role') then create role service_role nologin bypassrls; end if; end $$;
grant usage on schema public,auth to anon,authenticated,service_role;
\i migrations/001_academy_schema.sql
grant select,insert,update,delete on all tables in schema public to authenticated; grant all on all tables in schema public to service_role; grant usage on all sequences in schema public to authenticated,service_role;
revoke all on lesson_keys,exercise_keys from authenticated; grant select on lesson_keys,exercise_keys to authenticated;
-- seed as superuser
insert into auth.users values('00000000-0000-0000-0000-00000000000a'),('00000000-0000-0000-0000-00000000000b'),('00000000-0000-0000-0000-0000000000ad');
insert into profiles(id,display_name,role) values('00000000-0000-0000-0000-00000000000a','Ann','student'),('00000000-0000-0000-0000-00000000000b','Ben','student'),('00000000-0000-0000-0000-0000000000ad','Admin','admin');
insert into modules values('m1',1,'Financial foundations','{}'); insert into skills values('profit.margins','m1','Margins',null);
insert into lessons values('d001','m1',1,'Business profitability');
insert into lesson_versions(id,lesson_id,version,status,content) values('11111111-1111-1111-1111-111111111111','d001',1,'published','{"title":"x"}'),('22222222-2222-2222-2222-222222222222','d001',2,'draft','{"title":"draft"}');
insert into exercises values('c1','11111111-1111-1111-1111-111111111111','case','numeric',1,'{}'),('w1','11111111-1111-1111-1111-111111111111','case','written',6,'{}');
insert into exercise_keys values('11111111-1111-1111-1111-111111111111','c1','{"expected":5000000}');
insert into lesson_keys values('11111111-1111-1111-1111-111111111111','{"secret":true}');
create function t_as(u text, r text) returns void language plpgsql as $$ begin perform set_config('request.jwt.claim.sub',u,false); execute 'set role '||r; end $$;
create function must_fail(q text, why text) returns void language plpgsql as $$ begin begin execute q; exception when others then return; end; raise exception 'SHOULD HAVE FAILED: %',why; end $$;
grant execute on all functions in schema public to authenticated;

-- 1. a student reads published content, never keys, never drafts
select t_as('00000000-0000-0000-0000-00000000000a','authenticated');
do $$ begin
 assert (select count(*) from lesson_versions)=1,'student sees only published version';
 assert (select count(*) from lesson_keys)=0,'student must not read lesson keys';
 assert (select count(*) from exercise_keys)=0,'student must not read exercise keys';
 assert (select count(*) from exercises)=2,'student reads exercise specs'; end $$;
select must_fail($$insert into exercise_keys values('11111111-1111-1111-1111-111111111111','w1','{}')$$,'student writing keys');
do $$ declare n int; begin update lesson_versions set status='published' where id='22222222-2222-2222-2222-222222222222'; get diagnostics n=row_count; assert n=0,'student must not be able to publish (RLS hides the row)'; end $$;
-- 2. attempts: own only, idempotent, cannot self-score
insert into attempts(lesson_version_id,component,idempotency_key) values('11111111-1111-1111-1111-111111111111','kc','k-1');
select must_fail($$insert into attempts(lesson_version_id,component,idempotency_key) values('11111111-1111-1111-1111-111111111111','kc','k-1')$$,'duplicate submission on refresh');
select must_fail($$insert into attempts(lesson_version_id,component,idempotency_key,points_earned,points_possible,status) values('11111111-1111-1111-1111-111111111111','kc','k-2',10,10,'graded')$$,'self-granted score');
select must_fail($$insert into attempts(user_id,lesson_version_id,component,idempotency_key) values('00000000-0000-0000-0000-00000000000b','11111111-1111-1111-1111-111111111111','kc','k-3')$$,'writing as another user');
select must_fail($$update profiles set role='admin' where id=auth.uid()$$,'self-promotion to admin');
select must_fail($$insert into criterion_scores(attempt_id,exercise_id,marks,max_marks,graded_by) select id,'c1',1,1,'human' from attempts$$,'student writing scores');
select must_fail($$select regrade_criterion((select id from attempts limit 1),'c1','_total',1,'student trying')$$,'student regrade');
-- 3. server (service role) grades, records evidence, completes lesson
select t_as('','service_role');
do $$ declare a uuid; begin select id into a from attempts limit 1;
 update attempts set status='graded',points_earned=9,points_possible=10,graded_at=now() where id=a;
 insert into criterion_scores(attempt_id,exercise_id,marks,max_marks,graded_by) values(a,'c1',9,10,'deterministic');
 insert into lesson_progress(user_id,lesson_id,status,lesson_version_id,points_earned,points_possible,completed_at) values('00000000-0000-0000-0000-00000000000a','d001','complete','11111111-1111-1111-1111-111111111111',9,10,now());
end $$;
-- 4. isolation: Ben sees nothing of Ann's
select t_as('00000000-0000-0000-0000-00000000000b','authenticated');
do $$ begin assert (select count(*) from attempts)=0,'Ben sees Ann attempts'; assert (select count(*) from criterion_scores)=0,'Ben sees scores'; assert (select count(*) from transcript)=0,'Ben sees transcript'; assert (select count(*) from profiles)=1,'Ben sees other profiles'; end $$;
-- 5. admin regrade updates transcript and keeps history
select t_as('00000000-0000-0000-0000-0000000000ad','authenticated');
select must_fail($$select regrade_criterion((select id from attempts limit 1),'c1','_total',11,'too many marks')$$,'marks above max');
select must_fail($$select regrade_criterion((select id from attempts limit 1),'c1','_total',5,'')$$,'regrade without reason');
select regrade_criterion((select id from attempts limit 1),'c1','_total',10,'Learner answer was correct within tolerance');
do $$ begin
 assert (select points_earned from attempts)=10,'attempt total updated';
 assert (select count(*) from criterion_scores where superseded_by is null)=1,'one live score';
 assert (select count(*) from criterion_scores)=2,'history kept';
 assert (select count(*) from audit_events where action='regrade')=1,'audit written'; end $$;
-- 6. learner's transcript reflects the regrade
select t_as('00000000-0000-0000-0000-00000000000a','authenticated');
do $$ begin assert (select pct from transcript)=100,'transcript updated to 100%'; assert (select count(*) from audit_events)=0,'student cannot read audit log'; end $$;
select 'ALL RLS CHECKS PASSED' as result;
