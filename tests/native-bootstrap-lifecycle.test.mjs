import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {createWorkspaceOwnership,randomWorkspaceId} from '../workspace/private-ownership.mjs';
async function finishNative(h){for(let i=0;i<4;i++){assert.ok(h.scripts[i]);h.scripts[i].onload();await flush();}}
const A='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',B='bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
const verified=id=>({step:'signed-in',privateIdentityReady:true,userId:id});
const flush=()=>new Promise(resolve=>setImmediate(resolve));
function deferred(){let resolve,reject;const promise=new Promise((yes,no)=>{resolve=yes;reject=no;});return {promise,resolve,reject};}
class Element extends EventTarget{
 constructor(){super();this.style={};this.children=[];this.value='en';this.open=false;this.textContent='';}
 append(child){this.children.push(child);}
 replaceChildren(...children){this.children=children;}
 prepend(child){this.children.unshift(child);}
 contains(child){return this.children.includes(child);}
 setAttribute(){}
 close(){this.open=false;}
 show(){this.open=true;}
 showModal(){this.open=true;}
}
async function harness(){
 const events=new EventTarget(),elements=new Map(),scripts=[],statuses=[];let panelCount=0,reloads=0;
 const element=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id);};
 const importResult=deferred();
 const client={status(){const result=deferred();statuses.push(result);return result.promise;},locallyDenied:()=>false,acceptPeerLogout:()=>false};
 const body=new Element();body.append=script=>scripts.push(script);
 const document={body,getElementById:element,querySelector:selector=>selector==='main'?element('main'):null,querySelectorAll:()=>[{getAttribute:()=> 'https://untrusted.invalid/payload.js'}],createElement:()=>new Element(),addEventListener:events.addEventListener.bind(events),documentElement:{classList:{toggle(){}}}};
 const context={document,localStorage:{getItem:()=>null},navigator:{},location:{reload(){reloads++;}},matchMedia:()=>({matches:false}),queueMicrotask,crypto:globalThis.crypto,addEventListener:events.addEventListener.bind(events),dispatchEvent:events.dispatchEvent.bind(events),Event,deps:{client,createWorkspaceOwnership,randomWorkspaceId,createDrawSheetAccountPanel(){panelCount++;return {panel:new Element(),start:async()=>{}};},importStudio:()=>importResult.promise}};
 let source=readFileSync(new URL('../workspace/native-bootstrap.mjs',import.meta.url),'utf8').replace(/^import .*;\n/gm,'');
 source='const {createWorkspaceOwnership,randomWorkspaceId,createDrawSheetAccountPanel}=deps;const getDrawSheetAccount=()=>deps.client;\n'+source.replace("import('./studio-access.mjs')",'deps.importStudio()');
 runInNewContext(source,context);await flush();
 const emit=(type,persisted)=>{const event=new Event(type);if(persisted)Object.defineProperty(event,'persisted',{value:true});events.dispatchEvent(event);};
 return {context,element,scripts,statuses,importResult,emit,get panelCount(){return panelCount;},get reloads(){return reloads;}};
}
test('late native script completion cannot reopen a locally signed-out owner',async()=>{
 const h=await harness();h.statuses[0].resolve(verified(A));await flush();assert.equal(h.scripts.length,1);
 h.emit('drawsheet-local-sign-out');h.scripts[0].onload();await flush();
 assert.equal(h.context.DrawSheetOwnership.state().active,false);assert.equal(h.element('main').style.visibility,'hidden');
 h.context.DrawSheetSetNativeVisible(true);assert.equal(h.element('main').style.visibility,'hidden');assert.equal(h.panelCount,0);
});
test('BFCache revalidation queued during obsolete status retries after rejection without stale lock UI',async()=>{
 const h=await harness();h.emit('pagehide');h.emit('pageshow',true);h.statuses[0].reject(Error('obsolete outage'));await flush();
 assert.equal(h.panelCount,0);assert.equal(h.statuses.length,2);h.statuses[1].resolve(verified(B));await flush();
 assert.equal(h.context.DrawSheetOwnership.state().scope,'user:'+B);assert.equal(h.scripts.length,1);
});
test('post-import completion and rejection stay concealed after pagehide; queued newer identity reloads instead of exposing old realm',async()=>{
 const h=await harness();h.statuses[0].resolve(verified(A));await flush();await finishNative(h);
 h.emit('pagehide');h.emit('pageshow',true);h.importResult.reject(Error('obsolete module failure'));await flush();
 assert.equal(h.panelCount,0);assert.equal(h.statuses.length,2);assert.equal(h.element('main').style.visibility,'hidden');
 h.statuses[1].resolve(verified(B));await flush();assert.equal(h.reloads,1);assert.equal(h.context.DrawSheetOwnership.state().scope,'user:'+B);
 h.context.DrawSheetSetNativeVisible(true);assert.equal(h.element('main').style.visibility,'hidden');
});
test('successful late import cannot reveal a pagehidden workspace',async()=>{
 const h=await harness();h.statuses[0].resolve(verified(A));await flush();await finishNative(h);
 h.emit('pagehide');h.importResult.resolve();await flush();
 assert.equal(h.context.DrawSheetOwnership.state().active,false);assert.equal(h.element('main').style.visibility,'hidden');assert.equal(h.panelCount,0);
});
test('a status response arriving after local logout cannot establish a native owner',async()=>{
 const h=await harness();h.emit('drawsheet-local-sign-out');h.statuses[0].resolve(verified(A));await flush();
 assert.equal(h.context.DrawSheetOwnership.state().active,false);assert.equal(h.scripts.length,0);assert.equal(h.element('main').style.visibility,'hidden');assert.equal(h.panelCount,0);
});

test('a fresh signed-in identity transitions even while an older revocation is unconfirmed',async()=>{const h=await harness();h.statuses[0].resolve(verified(A));await flush();await finishNative(h);h.importResult.resolve();await flush();const event=new Event('drawsheet-account-changed');Object.defineProperty(event,'detail',{value:{step:'signed-in',remoteRevocationPending:true,canRetryRemote:false}});h.context.dispatchEvent(event);await flush();assert.equal(h.reloads,1);assert.equal(h.context.DrawSheetOwnership.state().active,false);assert.equal(h.element('main').style.visibility,'hidden');});

test('native executable URLs come only from the owned code list, ignoring injected DOM script metadata',async()=>{const h=await harness();h.statuses[0].resolve(verified(A));await flush();assert.deepEqual(h.scripts.map(script=>script.src),['editor.js']);});
