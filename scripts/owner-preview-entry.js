/* Generated into the owner-private preview only; not the production allowlist. */
(() => {
 const canonical='https://adigundrawsheet.hephzibahbehulah.com/';
 let notice;
 document.addEventListener('click',event=>{
  const anchor=event.target.closest('a');if(!anchor)return;
  const href=anchor.getAttribute('href')||'',candidate=new URL(href,location.href);if(candidate.origin!==location.origin)return;
  const example=candidate.pathname===location.pathname?/^#studio(?:\/(architecture|workflow))?$/.exec(candidate.hash):null;
  const nativePath=new URL('workspace/',location.href).pathname;
  if(!example&&candidate.pathname!==nativePath)return;
  event.preventDefault();event.stopImmediatePropagation();
  for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
  notice?.remove();notice=document.createElement('dialog');notice.id='owner-preview-native-entry';
  const locale=document.getElementById('hb-language')?.value||'en';
  const labels=({
   en:['Original Studio access','This owner-private review contains the original public examples and unchanged native source. Editable Studio uses this SAME product’s canonical workspace and its existing server trial/member check. This preview does not bypass the gate or simulate an account.','Continue to original Studio','Return to this preview'],
   de:['Zugang zum Original-Studio','Diese private Vorschau enthält die ursprünglichen öffentlichen Beispiele und unveränderten nativen Quellen. Das bearbeitbare Studio nutzt den kanonischen Arbeitsbereich desselben Produkts mit seiner bestehenden serverseitigen Zugangsprüfung. Die Vorschau umgeht keine Sperre und simuliert kein Konto.','Zum Original-Studio','Zur Vorschau zurück'],
   yo:['Ìráyè Studio àkọ́kọ́','Àyẹ̀wò aládàáni yìí ní àwọn àpẹẹrẹ gbangba àkọ́kọ́ àti orísun iṣẹ́ tí kò yí padà. Studio tí a lè ṣàtúnṣe ń lo ààyè iṣẹ́ ọja kan náà àti àyẹ̀wò ìráyè server tó ti wà. Àkótán yìí kò fo ẹnu-ọ̀nà ìráyè tàbí ṣe àkọọ́lẹ̀ èké.','Lọ sí Studio àkọ́kọ́','Padà sí àyẹ̀wò yìí'],
   pcm:['Original Studio access','This private review get the original public examples and native source wey no change. To edit, use this SAMEproduct canonical workspace with the existing server trial/member check. This preview no dey bypass gate or fake account.','Continue to original Studio','Return to this preview']
  })[locale]||[];
  const heading=document.createElement('h2');heading.textContent=labels[0];
  const p=document.createElement('p');p.textContent=labels[1];
  let target=new URL('workspace/',canonical);
  if(example&&typeof window.workspaceUrl==='function'){
   const native=window.workspaceUrl(example[1]);
   target=new URL(native.pathname+native.search+native.hash,canonical);
  }
  const link=document.createElement('a');link.id='owner-preview-canonical-studio';link.href=target.href;link.target='_blank';link.rel='noopener noreferrer';link.textContent=labels[2];
  const close=document.createElement('button');close.type='button';close.textContent=labels[3];close.onclick=()=>{notice.close();anchor.focus();};
  notice.append(heading,p,link,close);document.body.append(notice);
  notice.style.cssText='max-width:min(640px,calc(100vw - 24px));max-height:85dvh;overflow:auto;padding:24px;background:#071724;color:#eef8ff;border:1px solid #6fa2b6;border-radius:12px;font:16px/1.6 system-ui';
  link.style.cssText='display:block;color:#b7efff;margin:20px 0';close.style.cssText='font:inherit;padding:10px;background:#173447;color:#eef8ff;border:1px solid #6fa2b6';
  notice.showModal();
 },true);
})();
