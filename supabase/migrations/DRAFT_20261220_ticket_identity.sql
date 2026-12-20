-- Additive product-only identity lookup. Existing baseline migrations must not be replayed.
begin;
do $$ begin
 if pg_catalog.to_regprocedure('public.adigundrawsheet_account_ticket_owner(text,uuid)') is not null
 or pg_catalog.to_regprocedure('adigundrawsheet_private.account_ticket_owner(text,uuid)') is not null then
  raise exception 'DrawSheet ticket identity function already exists; review instead of replaying';
 end if;
end $$;
create function adigundrawsheet_private.account_ticket_owner(worker_proof text,ticket_id uuid)
returns uuid language plpgsql stable security definer set search_path = ''
as $$
declare subject uuid;
begin
 if adigundrawsheet_private.worker_is_authorized(worker_proof) is not true then return null; end if;
 if adigundrawsheet_private.account_ticket(worker_proof,'check',ticket_id,null) is not true then return null; end if;
 select verified.user_id into subject
 from adigundrawsheet_private.account_tickets ticket
 join adigundrawsheet_private.verified_sessions verified on verified.session_id=ticket.verified_session_id
 join auth.sessions provider on provider.id=verified.session_id and provider.user_id=verified.user_id
 join adigundrawsheet_private.product_accounts account on account.user_id=verified.user_id
 where ticket.id=ticket_id and verified.expires_at>pg_catalog.statement_timestamp()
 and (provider.not_after is null or provider.not_after>pg_catalog.statement_timestamp());
 return subject;
end;
$$;
create function public.adigundrawsheet_account_ticket_owner(worker_proof text,ticket_id uuid)
returns uuid language sql stable security invoker set search_path = ''
as $$ select adigundrawsheet_private.account_ticket_owner(worker_proof,ticket_id); $$;
revoke all on function adigundrawsheet_private.account_ticket_owner(text,uuid),public.adigundrawsheet_account_ticket_owner(text,uuid) from public,anon,authenticated;
grant execute on function adigundrawsheet_private.account_ticket_owner(text,uuid),public.adigundrawsheet_account_ticket_owner(text,uuid) to anon;
commit;
