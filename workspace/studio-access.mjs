import {getDrawSheetAccount} from './account/drawsheet-account.mjs';
import {createDrawSheetAccountPanel} from './account/drawsheet-account-panel.mjs';

const profile = document.getElementById('profile');
const locale = document.getElementById('locale');
const client = getDrawSheetAccount();
const nativeScopeAtLoad=globalThis.DrawSheetOwnership?.state().scope;
const trialKey = 'adigundrawsheet.trial.installation.v1';
const dialog = document.createElement('dialog');
dialog.id = 'studio-account-access';
dialog.setAttribute('aria-labelledby', 'studio-access-heading');
const title = document.createElement('h2');
title.id = 'studio-access-heading';
const content = document.createElement('div');
const retry = document.createElement('button');
retry.type = 'button';
const back = document.createElement('a');
back.href = '../';
const dot = document.createElement('span');
dot.setAttribute('aria-hidden', 'true');
dot.className = 'account-status-dot';
profile.append(dot);
dialog.append(title, content, retry, back);
document.body.append(dialog);

const words = {
  en: ['Checking studio access…', 'Your four-minute studio trial has ended.', 'Studio access could not be checked.', 'Retry', 'Back to Overview', 'Account · Signed in', 'Account · Signed out', 'Account · Offline'],
  de: ['Studiozugang wird geprüft…', 'Dein vierminütiger Studio-Testzugang ist abgelaufen.', 'Der Studiozugang konnte nicht geprüft werden.', 'Erneut versuchen', 'Zur Übersicht', 'Konto · Angemeldet', 'Konto · Abgemeldet', 'Konto · Offline'],
  yo: ['À ń ṣàyẹ̀wò ìráyè sí studio…', 'Àkókò ìdánwò ìṣẹ́jú mẹ́rin rẹ ti parí.', 'A kò lè ṣàyẹ̀wò ìráyè sí studio.', 'Gbìyànjú lẹ́ẹ̀kan sí i', 'Padà sí àkótán', 'Àkọọ́lẹ̀ · O ti wọlé', 'Àkọọ́lẹ̀ · O ti jáde', 'Àkọọ́lẹ̀ · Kò sí lórí ayélujára'],
  pcm: ['We dey check studio access…', 'Your four-minute studio trial don end.', 'We no fit check studio access.', 'Try again', 'Go back to overview', 'Account · You don sign in', 'Account · You don sign out', 'Account · Offline'],
};
const label = index => (words[locale.value] ?? words.en)[index];
let deadline = 0;
let timer;
let signedIn = false;
let checking = false, retryRequested=false, accessEpoch=0;
let heading = 0;

function showStatus() {
  dot.classList.toggle('signed-in', signedIn && navigator.onLine);
  profile.title = label(navigator.onLine ? signedIn ? 5 : 6 : 7);
  profile.setAttribute('aria-label', profile.title);
  title.textContent = label(heading);
  retry.textContent = label(3);
  back.textContent = label(4);
}
function getInstallation() {
  let id = localStorage.getItem(trialKey);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(trialKey, id);
  }
  return id;
}
function lock(index, showAccount = false) {
  heading = index;
  retry.hidden = index !== 2;
  showStatus();
  if (!dialog.open) dialog.showModal();
  if (showAccount && !content.childElementCount) {
    const panel = createDrawSheetAccountPanel({locale: locale.value, onSessionChange: refresh});
    content.append(panel.panel);
    void panel.start();
  }
}
async function refresh() {
  if(globalThis.DrawSheetHasRetainedWork?.())return;
  if(checking){retryRequested=true;return;}
  let authority;try{authority=globalThis.DrawSheetOwnership?.capture();}catch{return;}
  if(!authority)return;
  const epoch=++accessEpoch,current=()=>epoch===accessEpoch&&authority.isCurrent();
  checking = true;
  clearTimeout(timer);
  globalThis.DrawSheetSetNativeVisible?.(false);
  lock(0);
  const started = performance.now();
  try {
    const installationId = navigator.locks
      ? await navigator.locks.request(trialKey, getInstallation)
      : getInstallation();
    if(!current())return;
    const result = await client.startTrial(installationId);
    if(!current())return;
    const confirmed=globalThis.DrawSheetOwnership?.confirm(result);
    if(!confirmed?.active||nativeScopeAtLoad&&confirmed.scope!==nativeScopeAtLoad){dispatchEvent(new Event('drawsheet-account-changed'));return;}
    signedIn = result.step === 'signed-in';
    const max = signedIn ? 28800000 : 240000;
    if (!Number.isFinite(result.remainingMs) || result.remainingMs < 0 || result.remainingMs > max) {
      throw new Error('Invalid account status');
    }
    const remaining = result.remainingMs - (performance.now() - started);
    if (remaining > 0) {
      deadline = performance.now() + remaining;
      content.replaceChildren();
      dialog.close();
      globalThis.DrawSheetSetNativeVisible?.(true);
      showStatus();
      globalThis.DrawSheetOfferRecovery?.();
      timer = setTimeout(refresh, remaining);
    } else if (result.remainingMs > 0) {
      timer = setTimeout(refresh, result.remainingMs);
    } else lock(1, true);
  } catch {
    if(!current())return;
    globalThis.DrawSheetOwnership?.lock();
    globalThis.DrawSheetSetNativeVisible?.(false);
    signedIn = false;
    lock(2, true);
  } finally {checking=false;if(retryRequested){retryRequested=false;queueMicrotask(()=>void refresh());}}
}

dialog.addEventListener('cancel', event => event.preventDefault());
for (const type of ['keydown', 'keyup']) dialog.addEventListener(type, event => event.stopPropagation());
for(const event of ['pagehide','drawsheet-local-sign-out'])addEventListener(event,()=>{accessEpoch++;clearTimeout(timer);});
retry.onclick = refresh;
locale.addEventListener('change', showStatus);
addEventListener('online', showStatus);
addEventListener('offline', showStatus);
addEventListener('drawsheet-account-changed', refresh);
addEventListener('drawsheet-access-refresh', refresh);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !checking) void refresh();
});
void refresh();
