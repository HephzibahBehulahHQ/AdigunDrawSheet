import {getDrawSheetAccount} from './account/drawsheet-account.mjs';
import {createDrawSheetAccountPanel} from './account/drawsheet-account-panel.mjs';
import {createWorkspaceOwnership,randomWorkspaceId} from './private-ownership.mjs';

const client=getDrawSheetAccount(),ownership=createWorkspaceOwnership();
const nativeDialog=document.getElementById('dialog'),content=document.getElementById('dialogContent');
const locale=()=>document.getElementById('locale').value;
try{
 const language=localStorage.getItem('adigundrawsheet.locale');if(['en','de','yo','pcm'].includes(language))document.getElementById('locale').value=language;
 const appearance=localStorage.getItem('adigundrawsheet.appearance');document.documentElement.classList.toggle('light',appearance==='Light'||appearance==='Automatic'&&matchMedia('(prefers-color-scheme: light)').matches);
}catch{}
let started=false,checking=false,generation=0,retainedScope=null,localSignOutPending=false,retryRequested=false,nativeScope=null;
globalThis.DrawSheetOwnership=ownership;
globalThis.DrawSheetNewLocalId=randomWorkspaceId;
globalThis.DrawSheetHasRetainedWork=()=>!!retainedScope||localSignOutPending;
ownership.subscribe(()=>globalThis.DrawSheetInvalidatePending?.());
nativeDialog.addEventListener('cancel',event=>{if(!ownership.state().active)event.preventDefault();});
// Only owned code paths may become executable scripts; never reinterpret DOM text as code.
const initialSources=Object.freeze(['editor.js','shared-controls.js','drawing-copilot.js','../hb-shell.js']);
const surfaces=()=>['workspace-top-row','command-row','workspace-controls','page-dock','bot-window','bot-launcher'].map(id=>document.getElementById(id)).filter(Boolean).concat(document.querySelector('main'));
function hideNative(){for(const element of surfaces()){element.style.visibility='hidden';element.style.pointerEvents='none';}nativeDialog.style.visibility='hidden';}
function showNative(){if(!ownership.state().active||nativeScope&&ownership.state().scope!==nativeScope){hideNative();return;}for(const element of surfaces()){element.style.visibility='';element.style.pointerEvents='';}nativeDialog.style.visibility='';}
globalThis.DrawSheetSetNativeVisible=show=>show?showNative():hideNative();
async function load(src){await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=()=>reject(Error('Native editor unavailable'));document.body.append(script);});}
function locked(){
 if(nativeDialog.open)nativeDialog.close();
 if(!document.getElementById('hb-company-header')){const chrome=initialSources.find(src=>src.includes('hb-shell.js'));if(chrome)void load(chrome).catch(()=>{});}
 hideNative();nativeDialog.style.visibility='';document.getElementById('dialogTitle').textContent=({en:'Verify workspace access',de:'Arbeitsbereich-Zugang prüfen',yo:'Ṣàyẹ̀wò ìráyè sí ààyè iṣẹ́',pcm:'Verify workspace access'})[locale()]||'Verify workspace access';
 const retry=document.createElement('button');retry.textContent=({en:'Retry',de:'Erneut versuchen',yo:'Gbìyànjú lẹ́ẹ̀kan sí i',pcm:'Try again'})[locale()]||'Retry';retry.onclick=()=>void initialise();
 const panel=createDrawSheetAccountPanel({account:client,locale:locale(),onSessionChange:()=>void initialise()});content.replaceChildren(retry,panel.panel);if(retainedScope){const note=document.createElement('p');note.textContent=({en:'Unsaved work is retained in this tab. Sign in with the original account to recover it.',de:'Ungespeicherte Arbeit bleibt in diesem Tab erhalten. Melde dich mit dem ursprünglichen Konto an, um sie wiederherzustellen.',yo:'Iṣẹ́ tí a kò fi pamọ́ wà nínú taabu yìí. Wọlé pẹ̀lú àkọọ́lẹ̀ àkọ́kọ́ láti gba á padà.',pcm:'Unsaved work still dey this tab. Sign in with the first account to recover am.'})[locale()]||'Unsaved work is retained in this tab.';content.prepend(note);}nativeDialog.showModal();void panel.start();
}
async function initialise(){
 if(checking){retryRequested=true;return;}checking=true;const epoch=++generation;const current=()=>epoch===generation;
 try{
  let result=await client.status();if(epoch!==generation)return;
  if(!started&&result.step==='guest'){
   const key='adigundrawsheet.trial.installation.v1';
   const installation=()=>{let value=localStorage.getItem(key);if(!value){value=randomWorkspaceId();localStorage.setItem(key,value);}return value;};
   const id=navigator.locks?await navigator.locks.request(key,installation):installation();
   result=await client.startTrial(id);if(epoch!==generation)return;
   if(result.step==='guest'&&(!Number.isFinite(result.remainingMs)||result.remainingMs<=0||result.remainingMs>240000)){locked();return;}
  }
  const state=ownership.confirm(result);if(!state.active){locked();return;}
  if(state.member)localSignOutPending=false;
  if(started){
   if(retainedScope){
    if(state.scope!==retainedScope){ownership.lock();locked();return;}
    retainedScope=null;nativeDialog.close();showNative();dispatchEvent(new Event('drawsheet-access-refresh'));return;
   }
   location.reload();return;
  }
  started=true;nativeScope=state.scope;const authority=ownership.capture();showNative();
  const loading=document.createElement('p');loading.setAttribute('role','status');loading.textContent=({en:'Loading native workspace…',de:'Nativer Arbeitsbereich wird geladen…',yo:'À ń ṣí ààyè iṣẹ́ abinibi…',pcm:'We dey load native workspace…'})[locale()]||'Loading native workspace…';
  nativeDialog.style.visibility='';document.getElementById('dialogTitle').textContent=loading.textContent;content.replaceChildren(loading);if(!nativeDialog.open)nativeDialog.show();
  for(const src of initialSources){if(!current()||!authority.isCurrent())return;await load(src);if(!current()||!authority.isCurrent())return;}
  if(content.contains(loading))nativeDialog.close();await import('./studio-access.mjs');if(!current()||!authority.isCurrent())return;showNative();
 }catch{if(current()){ownership.lock();locked();}}finally{checking=false;if(retryRequested){retryRequested=false;queueMicrotask(()=>void initialise());}}
}
// Freeze access immediately, before any async status request; a new realm cannot inherit
// old editor callbacks, undo stacks, previews, custom libraries or clipboard transactions.
function transition(){
 generation++;hideNative();
 if(retainedScope){ownership.lock();locked();return;}
 const prior=ownership.state().scope;
 // A failed browser recovery write must never discard the native live document.
 const preserved=globalThis.DrawSheetPreserveRecovery?.()!==false;
 ownership.lock();nativeDialog.close();content.replaceChildren();
 if(!preserved){retainedScope=prior??retainedScope;locked();return;}
 location.reload();
}
addEventListener('drawsheet-local-sign-out',()=>{
 generation++;hideNative();const prior=ownership.state().scope;
 if(globalThis.DrawSheetPreserveRecovery?.()===false)retainedScope=prior??retainedScope;
 ownership.lock();localSignOutPending=true;nativeDialog.style.visibility='';
},true);
addEventListener('drawsheet-account-changed',event=>{
 event.stopImmediatePropagation();
 if(event.detail?.step==='signed-out'&&event.detail.remoteRevocationPending&&!event.detail.remoteRevocationConfirmed){localSignOutPending=true;if(retainedScope)locked();return;}
 localSignOutPending=false;transition();
},true);
addEventListener('pagehide',()=>{generation++;const prior=ownership.state().scope;if(globalThis.DrawSheetPreserveRecovery?.()===false)retainedScope=prior??retainedScope;ownership.lock();hideNative();});
addEventListener('pageshow',event=>{if(event.persisted){hideNative();void initialise();}});
function peerLogout(detail){
 if(!client.acceptPeerLogout(detail))return;
 localSignOutPending=false;transition();
}
addEventListener('storage',event=>{if(event.key==='adigundrawsheet.account.logout.v1')try{peerLogout(JSON.parse(event.newValue));}catch{}});
addEventListener('drawsheet-peer-sign-out',event=>peerLogout(event.detail));
function checkLocalDenial(){if(client.locallyDenied())peerLogout({event:randomWorkspaceId(),owner:null});}
addEventListener('focus',checkLocalDenial);
document.addEventListener('pointerdown',checkLocalDenial,true);
document.addEventListener('keydown',checkLocalDenial,true);
hideNative();void initialise();
