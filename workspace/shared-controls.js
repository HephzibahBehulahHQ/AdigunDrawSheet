const uiWords={
 en:{menus:['File','Edit','View','Arrange','Extras','Help'],shapes:'Shapes',format:'Format',search:'Search shapes',more:'More Shapes',share:'Share',language:'Language',appearance:'Appearance',themes:['Dark','Light','Automatic'],login:'Sign in',account:'Account',guest:'Continue without an account',desc:'Find drawing tools and shortcuts.',commands:'Search commands',keys:'Keyboard shortcuts'},
 de:{menus:['Datei','Bearbeiten','Ansicht','Anordnen','Extras','Hilfe'],shapes:'Formen',format:'Format',search:'Formen suchen',more:'Weitere Formen',share:'Teilen',language:'Sprache',appearance:'Darstellung',themes:['Dunkel','Hell','Automatisch'],login:'Anmelden',account:'Konto',guest:'Ohne Konto fortfahren',desc:'Finde Zeichenwerkzeuge und Tastenkürzel.',commands:'Befehle suchen',keys:'Tastenkürzel'},
 yo:{menus:['Fáìlì','Ṣàtúnṣe','Ìwòye','Ṣètò','Àfikún','Ìrànlọ́wọ́'],shapes:'Àwọn àpẹrẹ',format:'Ìgúnrégé',search:'Wá àpẹrẹ',more:'Àpẹrẹ sí i',share:'Pín',language:'Èdè',appearance:'Ìrísí',themes:['Dúdú','Ìmọ́lẹ̀','Aládàáṣe'],login:'Wọlé',account:'Àkọọ́lẹ̀',guest:'Tẹ̀síwájú láìsí àkọọ́lẹ̀',desc:'Wá irinṣẹ́ yíya àti ọ̀nà àbùjá.',commands:'Wá àṣẹ',keys:'Ọ̀nà àbùjá àtẹ bọ́tìnì'},
 pcm:{menus:['File','Edit','See','Arrange','Extra','Help'],shapes:'Shapes',format:'Format',search:'Find shapes',more:'More shapes',share:'Share am',language:'Language',appearance:'How e look',themes:['Dark','Light','Automatic'],login:'Sign in',account:'Account',guest:'Continue without account',desc:'Find tools wey you fit use draw and keyboard shortcuts.',commands:'Find command',keys:'Keyboard shortcuts'}
};
const localeControl=$('locale'), appearanceControl=$('appearance'), botWindow=$('bot-window'), botLauncher=$('bot-launcher');
const deviceTheme=matchMedia('(prefers-color-scheme: light)');
function readPreference(key,fallback){try{return localStorage.getItem(key)||fallback;}catch{return fallback;}}
function writePreference(key,value){try{localStorage.setItem(key,value);}catch{}}
const appearancePreferenceKey='adigundrawsheet.appearance';
function setAppearance(value,persist=true){
 const choice=['Dark','Light','Automatic'].includes(value)?value:'Dark';
 const light=choice==='Light'||choice==='Automatic'&&deviceTheme.matches;
 const root=document.documentElement;
 const colorsChanged=root.classList.contains('light')!==light;
 appearanceControl.value=choice;
 root.classList.toggle('light',light);
 if(colorsChanged)renderInspector();
 if(persist)writePreference(appearancePreferenceKey,choice);
}
const localePreferenceKey='adigundrawsheet.locale';
function setLocale(value,persist=true){
 value=Object.hasOwn(uiWords,value)?value:'en';
 const words=uiWords[value];
 if(document.documentElement.lang!==value)document.documentElement.lang=value;
 localeControl.value=value;
 syncCanvasVisibilityLabel();
 for(const [index,group] of [...$('menus').children].entries()){
  const trigger=group.firstElementChild;
  trigger.textContent=words.menus[index];trigger.setAttribute('aria-label',words.menus[index]);
 }
 document.querySelector('#library h2').textContent=words.shapes;
 document.querySelector('#inspector h2').textContent=words.format;
 $('search').placeholder=words.search;$('search').setAttribute('aria-label',words.search);
 $('more').textContent='＋ '+words.more;$('share').textContent=words.share;
 localeControl.setAttribute('aria-label',words.language);appearanceControl.setAttribute('aria-label',words.appearance);
 [...appearanceControl.options].forEach((option,index)=>option.textContent=words.themes[index]);
 $('profile').setAttribute('aria-label',words.account);$('profile').title=words.account;
 $('bot-description').textContent=words.desc;$('bot-search').textContent=words.commands;$('bot-shortcuts').textContent=words.keys;
 $('save').textContent=editorText('Unsaved changes. Click here to save.');
 for(const item of $('tools').querySelectorAll('[data-toolbar-label]')){
  const label=editorText(item.dataset.toolbarLabel);
  item.setAttribute('aria-label',label);item.title=label;
 }
 renderInspector();
 if(persist)writePreference(localePreferenceKey,value);
}
localeControl.onchange=()=>setLocale(localeControl.value);
window.addEventListener('storage',event=>{
 if(event.storageArea===localStorage&&(event.key===localePreferenceKey||event.key===null))
  setLocale(readPreference(localePreferenceKey,'en'),false);
 if(event.key===appearancePreferenceKey||event.key===null)
  setAppearance(readPreference(appearancePreferenceKey,'Dark'),false);
});
appearanceControl.onchange=()=>setAppearance(appearanceControl.value);
deviceTheme.addEventListener('change',()=>{if(appearanceControl.value==='Automatic')setAppearance('Automatic',false);});
for(const value of ['Light','Dark','Automatic'])actions[value]=()=>setAppearance(value);
for(const [label,value] of Object.entries({English:'en',Deutsch:'de',Yorùbá:'yo','Nigerian Pidgin':'pcm'}))actions[label]=()=>setLocale(value);
function showGuestAccount(words){
 const login=button(words.login);login.disabled=true;
 const note=make('p',({en:'This workspace saves diagrams locally. Online sign-in is not available; continue without an account to draw, save and export.',de:'Dieser Arbeitsbereich speichert Diagramme lokal. Eine Online-Anmeldung ist nicht verfügbar; ohne Konto kannst du zeichnen, speichern und exportieren.',yo:'Ààyè iṣẹ́ yìí ń fi àwòrán pamọ́ lórí ẹ̀rọ rẹ. Wíwọlé lórí ayélujára kò sí; tẹ̀síwájú láìsí àkọọ́lẹ̀ láti yà, fi pamọ́ àti gbé jáde.',pcm:'This workspace dey save diagrams for your device. Online sign-in no dey available; continue without account to draw, save and export.'})[localeControl.value]||'');
 dialog(words.account,[note,login,button(words.guest,()=>$('dialog').close())]);
}
$('profile').onclick=()=>withSavedChanges('Account',openVerifiedAccount);
async function openVerifiedAccount(){
 const locale=localeControl.value;
 const words=uiWords[locale]||uiWords.en;
 if($('profile').dataset.accountEnabled!=='true'){
  showGuestAccount(words);
  return;
 }
 const loading=make('p');
 loading.setAttribute('aria-busy','true');
 dialog(words.account,[loading]);
 try{
  const {createDrawSheetAccountPanel}=await import('./account/drawsheet-account-panel.mjs');
  if(!$('dialog').open||!loading.isConnected)return;
  const account=createDrawSheetAccountPanel({locale,close:()=>{if(globalThis.DrawSheetOwnership?.state().active)$('dialog').close();else dispatchEvent(new CustomEvent('drawsheet-account-changed',{detail:{step:'signed-out'}}));},onSessionChange:result=>{
    if(result?.step!=='signed-out'||!result.remoteRevocationPending||result.remoteRevocationConfirmed)$('dialog').close();
    dispatchEvent(new CustomEvent('drawsheet-account-changed',{detail:result}));
   }});
  loading.replaceWith(account.panel);
  await account.start();
 }catch{
  if($('dialog').open&&loading.isConnected)showGuestAccount(words);
 }
}
function showBot(open){
 botWindow.hidden=!open;botLauncher.setAttribute('aria-expanded',String(open));
 if(open)$('bot-minimize').focus();else botLauncher.focus();
}
botLauncher.onclick=()=>showBot(botWindow.hidden);
$('bot-minimize').onclick=$('bot-close').onclick=()=>showBot(false);
$('bot-maximize').onclick=()=>botWindow.classList.toggle('is-maximized');
$('bot-search').onclick=()=>commandSearch();
$('bot-shortcuts').onclick=()=>$('shortcuts').click();
$('bot-header').onpointerdown=event=>{
 if(event.target.closest('button')||botWindow.classList.contains('is-maximized'))return;
 const header=event.currentTarget, bounds=botWindow.getBoundingClientRect();
 header.setPointerCapture(event.pointerId);
 header.onpointermove=move=>{
  const x=Math.max(0,Math.min(innerWidth-bounds.width,bounds.left+move.clientX-event.clientX));
  const y=Math.max(0,Math.min(innerHeight-bounds.height,bounds.top+move.clientY-event.clientY));
  Object.assign(botWindow.style,{left:x+'px',top:y+'px',right:'auto',bottom:'auto'});
 };
 header.onlostpointercapture=()=>{header.onpointermove=null;};
};
setLocale(readPreference('adigundrawsheet.locale','en'));
setAppearance(readPreference(appearancePreferenceKey,'Dark'),false);
