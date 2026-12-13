-- Run only on the disposable PostgreSQL provider schema created by CI.
begin;

insert into adigundrawsheet_private.account_worker_key(singleton, proof_hash)
values (true, sha256(convert_to(repeat('a',72),'UTF8')));
insert into auth.users(id) values ('b627b561-c463-465e-ac79-784dcf93e2a8');
insert into auth.sessions(id,user_id)
values ('5203f6e5-99ad-4b99-89c8-8ee8ea34b474','b627b561-c463-465e-ac79-784dcf93e2a8');

set local role authenticated;
do $$
declare
  proof text := repeat('a',72);
  email text := 'drawsheet-ci@example.test';
  password_proof text := repeat('b',64);
  ticket uuid := 'e4c4a163-94fc-4a43-9465-d11cb3d0c119';
  revoked_ticket uuid := '8029e317-82d7-4e51-8c31-f1353acc7604';
  deadline bigint := floor(extract(epoch from clock_timestamp()) * 1000)::bigint + 60000;
begin
  perform set_config('request.jwt.claims',jsonb_build_object(
    'sub','b627b561-c463-465e-ac79-784dcf93e2a8',
    'session_id','5203f6e5-99ad-4b99-89c8-8ee8ea34b474',
    'email',email,'amr',jsonb_build_array(jsonb_build_object(
      'method','otp','timestamp',extract(epoch from statement_timestamp())
    ))
  )::text,true);
  if public.adigundrawsheet_account_ticket(proof,'issue',ticket,deadline) is distinct from false then
    raise exception 'A provider login alone issued a DrawSheet ticket';
  end if;
  if public.adigundrawsheet_activate_product_account(proof,email,password_proof) is distinct from true then
    raise exception 'Valid registration failed';
  end if;
  if public.adigundrawsheet_verify_product_session(proof,email,password_proof) is distinct from true then
    raise exception 'Valid sign-in failed';
  end if;
  if public.adigundrawsheet_account_ticket(proof,'issue',ticket,deadline) is distinct from true then
    raise exception 'Verified sign-in did not issue a ticket';
  end if;
  if public.adigundrawsheet_account_ticket(proof,'check',ticket,null) is distinct from true then
    raise exception 'Issued ticket was not active';
  end if;
  if public.adigundrawsheet_account_ticket(proof,'issue',revoked_ticket,deadline) is distinct from true then
    raise exception 'Second ticket could not be issued';
  end if;
  if public.adigundrawsheet_account_ticket(proof,'revoke',revoked_ticket,null) is distinct from true
     then raise exception 'Sign-out could not revoke the ticket'; end if;
  if public.adigundrawsheet_account_ticket(proof,'check',revoked_ticket,null) is distinct from false
     or public.adigundrawsheet_account_ticket(proof,'check',ticket,null) is distinct from true then
    raise exception 'Sign-out did not revoke exactly one ticket';
  end if;
  if public.adigundrawsheet_reset_product_password(proof,email,repeat('c',64)) is distinct from true then
    raise exception 'Valid password reset failed';
  end if;
  if public.adigundrawsheet_account_ticket(proof,'check',ticket,null) is distinct from false then
    raise exception 'Password reset left an existing ticket active';
  end if;
end;
$$;
reset role;
rollback;
