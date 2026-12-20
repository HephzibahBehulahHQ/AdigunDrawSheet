-- Disposable PostgreSQL only. No real identities or secrets.
create role anon nologin;
create role authenticated nologin;
create schema auth;
create schema extensions;
create extension pgcrypto with schema extensions;
create table auth.users(id uuid primary key);
create table auth.sessions(id uuid primary key,user_id uuid references auth.users(id),not_after timestamptz);
create function auth.uid() returns uuid language sql stable as $$ select (nullif(current_setting('request.jwt.claims',true),'')::jsonb->>'sub')::uuid $$;
create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb $$;
\i /work/base.sql
\i /work/identity.sql
insert into adigundrawsheet_private.account_worker_key values(true,sha256(convert_to(repeat('a',72),'UTF8')));
insert into auth.users values('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa');
insert into auth.sessions(id,user_id) values('11111111-1111-4111-8111-111111111111','aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa');
insert into adigundrawsheet_private.product_accounts(user_id,login_email,password_hash) values('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','fixture@example.test','fixture-password-hash');
insert into adigundrawsheet_private.verified_sessions(session_id,user_id,expires_at) values('11111111-1111-4111-8111-111111111111','aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',now()+interval '1 hour');
insert into adigundrawsheet_private.account_tickets values('22222222-2222-4222-8222-222222222222','11111111-1111-4111-8111-111111111111',floor(extract(epoch from now())*1000)::bigint+60000);
set role anon;
do $$ begin
 if public.adigundrawsheet_account_ticket_owner(repeat('a',72),'22222222-2222-4222-8222-222222222222') is distinct from 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'::uuid then raise exception 'Active legacy ticket lost owner';end if;
 if public.adigundrawsheet_account_ticket_owner('wrong','22222222-2222-4222-8222-222222222222') is not null then raise exception 'Wrong proof disclosed identity';end if;
 if public.adigundrawsheet_account_ticket_owner(repeat('a',72),'33333333-3333-4333-8333-333333333333') is not null then raise exception 'Unknown ticket disclosed identity';end if;
 begin perform count(*) from adigundrawsheet_private.account_tickets;raise exception 'Direct table read was allowed';exception when insufficient_privilege then null;end;
end $$;
reset role;
update auth.sessions set not_after=now()-interval '1 second';
set role anon;
do $$ begin if public.adigundrawsheet_account_ticket_owner(repeat('a',72),'22222222-2222-4222-8222-222222222222') is not null then raise exception 'Expired provider deadline disclosed identity';end if;end $$;
reset role;
update auth.sessions set not_after=null;
update adigundrawsheet_private.verified_sessions set verified_at=now()-interval '2 hours',expires_at=now()-interval '1 hour';
set role anon;
do $$ begin if public.adigundrawsheet_account_ticket_owner(repeat('a',72),'22222222-2222-4222-8222-222222222222') is not null then raise exception 'Expired verification disclosed identity';end if;end $$;
reset role;
update adigundrawsheet_private.verified_sessions set expires_at=now()+interval '1 hour';
delete from auth.sessions;
set role anon;
do $$ begin if public.adigundrawsheet_account_ticket_owner(repeat('a',72),'22222222-2222-4222-8222-222222222222') is not null then raise exception 'Revoked provider identity survived';end if;end $$;
reset role;
select not has_table_privilege('anon','adigundrawsheet_private.account_tickets','SELECT') as direct_read_denied;
