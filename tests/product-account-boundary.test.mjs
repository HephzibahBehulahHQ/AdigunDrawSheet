import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
const root=new URL('../',import.meta.url),read=p=>readFile(new URL(p,root),'utf8');
test('backend namespace and provider are independently DrawSheet owned; source never activates frontend',async()=>{
 const paths=['supabase/functions/adigundrawsheet-accounts/account-core.mjs','supabase/functions/adigundrawsheet-accounts/edge-transport.mjs','supabase/functions/adigundrawsheet-accounts/provider-adapter.mjs','supabase/functions/adigundrawsheet-accounts/index.ts','supabase/migrations/DRAFT_adigundrawsheet_product_accounts.sql'];
 for(const path of paths){const s=await read(path);assert.doesNotMatch(s,/adigunoscilloscope|vnckoocsookbaqalybje|adigungamesbank|adigundrawsheet_preview/);}
 const entry=await read(paths[3]);assert.match(entry,/ADIGUNDRAWSHEET_ACCOUNT_SECRET/);assert.match(entry,/ADIGUNDRAWSHEET_ACCOUNT_RPC_PROOF/);assert.match(entry,/SUPABASE_ANON_KEY/);const config=await read('supabase/config.toml');assert.match(config,/\[functions\.adigundrawsheet-accounts\]/);assert.match(config,/verify_jwt = false/);assert.doesNotMatch(config,/adiguniot|adigunoscilloscope|vncko/);
 for(const path of ['index.html','overview.js','hb-shell.js'])assert.doesNotMatch(await read(path),/adigundrawsheet-accounts|ticketUpdates|portfolio-account/);
 const stage=await read('scripts/stage-pages.mjs');assert.doesNotMatch(stage,/['"]supabase['"]/);assert.doesNotMatch(stage,/['"]tests['"]/);
});
test('migration has only scoped DrawSheet RPCs; no global auth mutation, direct table grant or renewable lease',async()=>{
 const sql=await read('supabase/migrations/DRAFT_adigundrawsheet_product_accounts.sql');
 const publicNames=[...sql.matchAll(/create function public\.([a-z_]+)\(/g)].map(x=>x[1]).sort();
 assert.deepEqual(publicNames,['account_rate_limit','account_ticket','activate_product_account','check_product_password','guest_trial_status','has_verified_product_session','reset_product_password','verify_product_session'].map(x=>'adigundrawsheet_'+x).sort());
 assert.doesNotMatch(sql,/(?:alter|insert into|update|delete from)\s+auth\./i);
 assert.match(sql,/expires_ms bigint generated always as \(started_ms \+ 240000\) stored/);
 assert.match(sql,/values\(installation_key,current_ms\) on conflict do nothing/);
 assert.doesNotMatch(sql,/update\s+adigundrawsheet_private\.guest_trials|delete from\s+adigundrawsheet_private\.guest_trials/i);
 for(const table of ['product_accounts','verified_sessions','account_worker_key','guest_trials','account_rate_buckets','account_tickets'])assert.match(sql,new RegExp('alter table adigundrawsheet_private\\.'+table+' enable row level security'));
 assert.doesNotMatch(sql,/grant (?:all|select|insert|update|delete)\b/i);
 assert.equal([...sql.matchAll(/(?:create(?: or replace)? function)[\s\S]*?as \$\$/g)].filter(m=>!/set search_path = ''/.test(m[0])).length,0);
 const fixture=await read('supabase/tests/adigundrawsheet_account_isolation.sql');assert.match(fixture,/set local role anon/);assert.match(fixture,/rollback;/);assert.match(fixture,/Expired first entry was renewed/);
});
