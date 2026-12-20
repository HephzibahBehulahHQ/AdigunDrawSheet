// Actual native UI lifecycle with explicit synthetic account transport; no real mail/provider.
const {chromium}=await import(process.env.DRAWSHEET_PLAYWRIGHT_MODULE||'playwright');
import assert from 'node:assert/strict';
const scenario=process.env.DRAWSHEET_PRIVATE_SCENARIO||'all';if(!['all','continuity','offline'].includes(scenario))throw Error('Unknown required private scenario');
const A='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',B='bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
const ticket=id=>'a'.repeat(24)+'.'+(id===A?'b':'c').repeat(34),challenge='a'.repeat(24)+'.'+'d'.repeat(34);
const browser=await chromium.launch({executablePath:process.env.DRAWSHEET_TEST_CHROMIUM||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 const context=await browser.newContext(),page=await context.newPage();page.on('pageerror',error=>console.error('NATIVE PAGE ERROR',error.message));let pending=A,offlineRevoke=false;const revoked=new Set(),restores=[];
 const signed=id=>({step:'signed-in',userId:id,privateIdentityReady:true,expiresAt:Date.now()+240000,remainingMs:240000});
 // External catalogue image loading is outside this native Save/ownership test.
 await context.route('**/*',route=>{const url=new URL(route.request().url());return url.hostname==='127.0.0.1'||url.hostname==='fqcbfnktdvqojyezxeis.supabase.co'?route.fallback():route.abort();});
 await context.route('https://fqcbfnktdvqojyezxeis.supabase.co/functions/v1/adigundrawsheet-accounts',async route=>{
  const body=route.request().postDataJSON();let result;
  if(body.step==='begin'){pending=body.email.startsWith('b@')?B:A;result={step:'verify',ticketUpdates:{challenge}};}
  else if(body.step==='verify'){revoked.delete(ticket(pending));result={...signed(pending),ticketUpdates:{challenge:null,session:ticket(pending)}};}
  else if(body.step==='sign-out'){if(offlineRevoke){await route.fulfill({status:503,contentType:'application/json',body:JSON.stringify({error:'account-unavailable'})});return;}revoked.add(body.tickets?.session);result={step:'signed-out',ticketUpdates:{session:null}};}
  else {const t=body.tickets?.session;restores.push(t);const id=t===ticket(A)?A:t===ticket(B)?B:null;result=id&&!revoked.has(t)?signed(id):{step:'guest',remainingMs:240000};}
  await route.fulfill({contentType:'application/json',body:JSON.stringify(result)});
 });
 await page.addInitScript(({ticketA})=>{
  if(!sessionStorage.getItem('drawsheet-synthetic-seeded')){sessionStorage.setItem('drawsheet-synthetic-seeded','true');sessionStorage.setItem('adigundrawsheet.account.session.v1',ticketA);}
  if(!localStorage.getItem('unknown-legacy-fixture')){localStorage.setItem('unknown-legacy-fixture','seeded');localStorage.setItem('adigundrawsheet.documents.v1',JSON.stringify([{id:'unknown',title:'Unknown previous person',page:0,pages:[{name:'Private legacy page',nodes:[]}]}]));localStorage.setItem('adigundrawsheet.libraries.v1',JSON.stringify([{name:'Unknown private library',shapes:[]}]));}
 },{ticketA:ticket(A)});
 const ready=async id=>{try{await page.waitForFunction(id=>globalThis.DrawSheetOwnership?.state().scope==='user:'+id,id,{timeout:90000,polling:100});}catch(error){throw Error('Verified native owner '+id+' did not become ready: '+JSON.stringify(await page.evaluate(()=>({state:globalThis.DrawSheetOwnership?.state(),dialog:document.querySelector('#dialogTitle')?.textContent,status:document.querySelector('#dialogContent [role=status]')?.textContent}))),{cause:error})}await page.locator('#profile .account-status-dot').waitFor({timeout:90000});await page.locator('#editor-menu-0').waitFor();await page.locator('#studio-account-access').waitFor({state:'hidden'});};
 const save=async name=>{await page.locator('#title').fill(name);await page.keyboard.press('Control+s');const dialog=page.locator('#dialog');await dialog.getByRole('button',{name:'Save in this browser',exact:true}).click();await dialog.waitFor({state:'hidden'});};
 const recent=async()=>{await page.locator('#editor-menu-0').click();await page.getByRole('button',{name:'Open Recent',exact:true}).click();await page.locator('#dialogTitle').filter({hasText:'Open Recent'}).waitFor();await page.waitForFunction(()=>document.querySelector('#dialogContent [role=status]')?.textContent!=='Loading…');};
 const close=()=>page.locator('#closeDialog').click();
 const logout=async()=>{await page.locator('#profile').click();await page.locator('#dialog').getByRole('button',{name:'Sign out',exact:true}).click();await page.waitForFunction(()=>globalThis.DrawSheetOwnership?.state().scope?.startsWith('guest:'),null,{polling:100,timeout:90000});try{await page.locator('#profile .account-status-dot').waitFor({timeout:90000});}catch(error){throw Error('Logged-out native reconstruction failed: '+JSON.stringify(await page.evaluate(()=>({state:globalThis.DrawSheetOwnership?.state(),dialog:document.querySelector('#dialogTitle')?.textContent,status:document.querySelector('#dialogContent')?.textContent,gate:document.querySelector('#studio-account-access')?.textContent,profile:document.querySelector('#profile')?.outerHTML}))),{cause:error});}await page.locator('#editor-menu-0').waitFor();await page.locator('#studio-account-access').waitFor({state:'hidden'});};
 const authenticate=async(id,locked=false)=>{if(!locked){await page.locator('#profile').click();const discard=page.locator('#dialog').getByRole('button',{name:'Discard changes',exact:true});if(await discard.isVisible())await discard.click();}try{const signIn=page.locator('#dialog').getByRole('button',{name:'Sign in',exact:true});await signIn.waitFor({state:'visible',timeout:90000});await signIn.click();}catch(error){throw Error('Account sign-in action unavailable: '+JSON.stringify(await page.evaluate(()=>({state:globalThis.DrawSheetOwnership?.state(),dialog:document.querySelector('#dialogTitle')?.textContent,statuses:[...document.querySelectorAll('#dialogContent [role=status]')].map(el=>el.textContent),buttons:[...document.querySelectorAll('#dialogContent button')].map(el=>({text:el.textContent,disabled:el.disabled})),visible:document.querySelector('#dialog')?.style.visibility,documentVisibility:document.visibilityState,documentFocus:document.hasFocus()}))),{cause:error});}await page.locator('#dialog').getByLabel('Email address',{exact:true}).fill(id===A?'a@example.test':'b@example.test');await page.locator('#dialog').getByLabel('Password',{exact:true}).fill('Synthetic product password');await page.locator('#dialog').getByRole('button',{name:'Sign in',exact:true}).click();await page.locator('#dialog').getByLabel('Email verification code',{exact:true}).fill('123456');await page.locator('#dialog').getByRole('button',{name:'Verify code',exact:true}).click();};
 const login=async id=>{await authenticate(id);await ready(id);};
 await page.goto(new URL('workspace/',process.env.DRAWSHEET_TEST_URL||'http://127.0.0.1:4187/').href,{waitUntil:'networkidle'});await ready(A);console.log('PASS initial verified A native ready');assert.equal(await page.getByText('Unknown previous person',{exact:true}).count(),0);assert.equal(await page.getByText('Unknown private library',{exact:true}).count(),0);
 await page.locator('#search').fill('Rectangle');await page.locator('#libraries summary').filter({hasText:/^General$/}).click();await page.locator('#libraries').getByRole('button',{name:'Rectangle',exact:true}).first().click();await page.waitForFunction(()=>document.querySelectorAll('#drawing .node').length>0);
 if(scenario!=='offline'){
 await save('A private diagram');console.log('PASS A browser Save');await recent();await page.getByRole('button',{name:'A private diagram',exact:true}).waitFor();await close();await logout();console.log('PASS A logout');assert.equal(await page.locator('#title').inputValue(),'Untitled Diagram');await page.locator('#title').fill('Guest browser refusal');await page.keyboard.press('Control+s');assert.equal(await page.locator('#dialog').getByRole('button',{name:'Save in this browser',exact:true}).isDisabled(),true);await close();
 await login(B);console.log('PASS B sign-in native ready');assert.equal(await page.locator('#title').inputValue(),'Untitled Diagram');await recent();assert.equal(await page.getByRole('button',{name:'A private diagram',exact:true}).count(),0);await close();await save('B private diagram');await logout();await login(A);await recent();await page.getByRole('button',{name:'A private diagram',exact:true}).waitFor();assert.equal(await page.getByRole('button',{name:'B private diagram',exact:true}).count(),0);await page.getByRole('button',{name:'A private diagram',exact:true}).click();await page.waitForFunction(()=>document.getElementById('title').value==='A private diagram');assert.ok(await page.locator('#drawing .node').count()>0,'A reopens its actual saved native geometry');

 // Injected browser quota denial: another real tab signs A out while this tab has unsaved work.
 await page.locator('#title').fill('A unsaved quota draft');
 await page.evaluate(()=>{window.originalStorageSetItem=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(String(key).includes(':recovery:'))throw new DOMException('Injected quota denial','QuotaExceededError');return window.originalStorageSetItem.call(this,key,value);};});
 const popup=page.waitForEvent('popup');await page.evaluate(()=>window.open(location.href,'drawsheet-quota-signout'));const second=await popup;
 await second.waitForFunction(()=>globalThis.DrawSheetOwnership?.state().scope==='user:aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',null,{polling:100,timeout:90000});// Both real native catalogues are constructed concurrently; retain a bounded startup deadline.
 await second.locator('#profile .account-status-dot').waitFor({timeout:180000});await second.locator('#studio-account-access').waitFor({state:'hidden'});
 await second.evaluate(()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(key==='adigundrawsheet.account.logout.v1')throw new DOMException('Injected signalling quota denial','QuotaExceededError');return original.call(this,key,value);};});
 await second.locator('#profile').click();await second.getByRole('button',{name:'Sign out',exact:true}).click();
 await page.getByText('Unsaved work is retained in this tab. Sign in with the original account to recover it.',{exact:true}).waitFor();assert.equal(await page.locator('#title').isVisible(),false);await second.close();await page.bringToFront();await page.waitForFunction(()=>!document.hidden&&document.hasFocus());
 await authenticate(B,true);await page.locator('#dialog').getByRole('button',{name:'Sign out',exact:true}).waitFor({timeout:90000});assert.equal(await page.locator('#title').isVisible(),false);assert.equal(await page.locator('#title').inputValue(),'A unsaved quota draft');
 await page.locator('#dialog').getByRole('button',{name:'Sign out',exact:true}).click();await page.locator('#dialog').getByRole('button',{name:'Sign in',exact:true}).waitFor();await authenticate(A,true);await ready(A);assert.equal(await page.locator('#title').inputValue(),'A unsaved quota draft');assert.equal(await page.locator('#save').isVisible(),true);
 await page.evaluate(()=>Storage.prototype.setItem=window.originalStorageSetItem);
 console.log('PASS actual second-tab logout with injected quota denial: A retained in memory, B concealed, only reverified A recovers unsaved native work');
 }else await save('A private diagram');
 if(scenario!=='continuity'){
 // Failed remote revocation: the provider deliberately continues accepting old A.
 await save('A saved after quota recovery');offlineRevoke=true;
 await page.locator('#profile').click();await page.locator('#dialog').getByRole('button',{name:'Sign out',exact:true}).click();
 await page.getByText('Server sign-out is unconfirmed. The previous session is blocked in this browser.',{exact:true}).waitFor();assert.equal(await page.locator('#title').isVisible(),false);
 assert.equal(await page.evaluate(()=>sessionStorage.getItem('adigundrawsheet.account.session.v1')),null);
 assert.equal(await page.evaluate(old=>Object.values(sessionStorage).includes(old),ticket(A)),false);
 // Reintroduce a stale persisted credential as a defensive restoration fixture.
 await page.evaluate(old=>sessionStorage.setItem('adigundrawsheet.account.session.v1',old),ticket(A));const restoreStart=restores.length;
 await page.reload({waitUntil:'networkidle'});await page.waitForFunction(()=>globalThis.DrawSheetOwnership?.state().scope?.startsWith('guest:'),null,{polling:100,timeout:90000});await page.locator('#profile .account-status-dot').waitFor({timeout:90000});await page.locator('#studio-account-access').waitFor({state:'hidden'});
 assert.equal(await page.locator('#title').inputValue(),'Untitled Diagram');assert.ok(restores.slice(restoreStart).every(value=>value!==ticket(A)),'No locally denied ticket is sent to the stale provider');
 await page.locator('#profile').click();await page.getByText('Server sign-out is unconfirmed. The previous session is blocked in this browser.',{exact:true}).waitFor();assert.equal(await page.getByRole('button',{name:'Retry remote sign-out',exact:true}).count(),0,'Reload retains truthful unconfirmed status without inventing a retry credential');await close();
 offlineRevoke=false;await login(B);await recent();assert.equal(await page.getByRole('button',{name:'A saved after quota recovery',exact:true}).count(),0);await close();
 console.log('PASS offline logout is concealed immediately; denied A cannot restore after reload against stale provider; fresh B OTP works; no old credential in storage');

 }
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('adigundrawsheet.documents.v1'))[0].title),'Unknown previous person');
 console.log('PASS required native scenario',scenario,'unknown legacy retained and hidden');
}finally{await browser.close()}
