const endpoint = 'https://fqcbfnktdvqojyezxeis.supabase.co/functions/v1/adigundrawsheet-accounts';
const sessionKey = 'adigundrawsheet.account.session.v1';
const sealed = /^[0-9a-f]{24}\.(?:[0-9a-f]{2}){17,1024}$/;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const denialPrefix='adigundrawsheet.signed-out.';
const remotePendingCookie='adigundrawsheet_remote_signout_unconfirmed';
const remotePendingKey='adigundrawsheet.account.remote-sign-out-unconfirmed.v1';
const modes = new Set(['sign-in', 'register', 'reset-password']);

export function createDrawSheetAccount({fetcher = fetch, storage} = {}) {
  const denied=new Set(),revocations=new Map(),seenSignals=new Set();
  let inheritedRemoteUnconfirmed=false;
  let signalSequence=0;
  let challenge = null;
  let session = null;
  let pending = false, verifiedUserId = null, generation = 0, activeController = null, activeOwner = null;

  const marker=ticket=>sealed.test(ticket??'')?ticket.slice(0,24)+'-'+ticket.slice(-16):null;
  function isDenied(ticket){
    const id=marker(ticket);if(!id)return false;
    if(denied.has(id))return true;
    try{if(storage?.getItem(denialPrefix+id)==='1')return true;}catch{}
    try{return document.cookie.split(';').some(value=>value.trim().startsWith(denialPrefix+id+'=1'));}catch{return false;}
  }
  function markDenied(ticket){
    const id=marker(ticket);if(!id)return;denied.add(id);
    try{storage?.setItem(denialPrefix+id,'1');}catch{}
    try{document.cookie=denialPrefix+id+'=1; Path=/; Max-Age=28800; SameSite=Strict; Secure';}catch{}
  }
  function clearVerifiedDenial(ticket){
    const id=marker(ticket);if(!id)return;denied.delete(id);
    try{storage?.removeItem(denialPrefix+id);}catch{}
    try{document.cookie=denialPrefix+id+'=; Path=/; Max-Age=0; SameSite=Strict; Secure';}catch{}
  }
  function remoteState(){
    let persisted=false;try{persisted=storage?.getItem(remotePendingKey)==='1';}catch{}
    try{persisted||=document.cookie.split(';').some(value=>value.trim()===remotePendingCookie+'=1');}catch{}
    return revocations.size||persisted?{remoteRevocationPending:true,canRetryRemote:revocations.size>0}:{};
  }
  function invalidate(){generation++;activeController?.abort();activeController=null;activeOwner=null;pending=false;}
  function clearActive(){invalidate();if(session)markDenied(session);rememberSession(null);challenge=null;verifiedUserId=null;}
  function signal(kind,detail){try{globalThis.dispatchEvent(new CustomEvent(kind,{detail}));}catch{}}
  let channel;
  if(typeof window!=='undefined'&&typeof BroadcastChannel==='function'){
    try{channel=new BroadcastChannel('adigundrawsheet.account.logout.v1');channel.onmessage=event=>signal('drawsheet-peer-sign-out',event.data);}catch{}
  }
  function notify(owner){
    const detail={owner:typeof owner==='string'&&uuid.test(owner)?owner:null,event:globalThis.crypto?.randomUUID?.()??'logout-'+Date.now().toString(36)+'-'+(++signalSequence)};
    signal('drawsheet-local-sign-out',detail);
    try{globalThis.localStorage?.setItem('adigundrawsheet.account.logout.v1',JSON.stringify(detail));}catch{}
    try{channel?.postMessage(detail);}catch{}
  }

  try {
    storage ??= globalThis.sessionStorage;
    inheritedRemoteUnconfirmed=remoteState().remoteRevocationPending===true;
    const saved = storage?.getItem(sessionKey);
    if (typeof saved === 'string' && sealed.test(saved)){if(isDenied(saved))storage?.removeItem(sessionKey);else{storage?.removeItem(denialPrefix+'probe');session = saved;}}
  } catch {
    // Account actions still work in memory when the browser blocks storage.
  }

  function rememberSession(value) {
    session = value;
    try {
      if (value) storage?.setItem(sessionKey, value);
      else storage?.removeItem(sessionKey);
    } catch {
      // The server remains authoritative even if the storage copy is stale.
    }
  }

  async function request(body, tickets, expected, owner, revocationOnly=false) {
    if (pending) throw new Error('account-busy');
    pending = true;
    const epoch=generation,controller=new AbortController();activeController=controller;activeOwner=owner;
    const timeout=setTimeout(()=>controller.abort(),15000);
    try {
      const response = await fetcher(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        credentials: 'omit',
        redirect: 'error',
        cache: 'no-store',
        keepalive: body.step==='sign-out',
        signal: controller.signal,
        body: JSON.stringify({...body, tickets}),
      });
      const result = await response.json();
      if(epoch!==generation||controller.signal.aborted)throw new Error('account-cancelled');
      if (!response.ok) {
        const code = typeof result?.error === 'string' && /^[a-z-]{1,60}$/.test(result.error)
          ? result.error : 'account-unavailable';
        throw new Error(code);
      }
      if (!expected.includes(result?.step)) throw new Error('account-unavailable');
      const updates = result.ticketUpdates ?? {};
      for (const kind of ['challenge', 'session']) {
        if (Object.hasOwn(updates, kind) && updates[kind] !== null &&
            (typeof updates[kind] !== 'string' || !sealed.test(updates[kind]))) {
          throw new Error('account-unavailable');
        }
      }
      if ((result.step === 'verify' && !updates.challenge) ||
          (body.step === 'verify' && updates.challenge !== null) ||
          (body.step === 'verify' && result.step === 'signed-in' && !updates.session) ||
          (result.step === 'signed-out' && updates.session !== null) ||
          (result.step === 'signed-in' && !Number.isFinite(result.expiresAt))) {
        throw new Error('account-unavailable');
      }
      if(!revocationOnly){
        if(body.step==='verify'&&result.step==='signed-in')clearVerifiedDenial(updates.session);
        if (Object.hasOwn(updates, 'challenge')) challenge = updates.challenge;
        if (Object.hasOwn(updates, 'session')) rememberSession(updates.session);
      }
      if (body.step === 'guest' && result.step === 'guest' && session) rememberSession(null);
      const safe = result.step === 'signed-in'
        ? {step: result.step, expiresAt: result.expiresAt, privateIdentityReady: result.privateIdentityReady === true && typeof result.userId === 'string' && uuid.test(result.userId)}
        : {step: result.step};
      if (safe.privateIdentityReady){safe.userId = result.userId;verifiedUserId=result.userId;}
      else if(!revocationOnly&&(result.step==='guest'||result.step==='signed-out'))verifiedUserId=null;
      if (body.step === 'guest' && body.allowStart === true) safe.remainingMs = result.remainingMs;
      return {...safe,...remoteState()};
    } finally {
      clearTimeout(timeout);
      if(activeController===controller){activeController=null;activeOwner=null;pending=false;}
    }
  }

  function scoped(owner){return {
    fork(){return scoped(Symbol());},
    cancel(){if(activeOwner!==owner)return;generation++;activeController?.abort();activeController=null;activeOwner=null;pending=false;},
    startTrial(installationId) {
      try {
        const saved = storage?.getItem(sessionKey);
        if(saved)storage?.removeItem(denialPrefix+'probe');
        session = typeof saved === 'string' && sealed.test(saved)&&!isDenied(saved) ? saved : null;
      } catch {
        // Keep the in-memory session if browser storage is unavailable.
      }
      return request({step: 'guest', allowStart: true, installationId}, session ? {session} : {}, ['guest', 'signed-in'], owner);
    },
    status() {
      if(session&&isDenied(session))clearActive();
      return session
        ? request({step: 'guest', allowStart: false}, {session}, ['guest', 'signed-in'], owner)
        : Promise.resolve({step: 'guest',...remoteState()});
    },
    async begin(mode, email, password) {
      if (!modes.has(mode)) throw new Error('invalid-request');
      return request({step: 'begin', mode, email, password}, {}, ['verify'], owner);
    },
    async verify(code) {
      if (!challenge) throw new Error('invalid-email-code');
      return request({step: 'verify', code}, {challenge}, ['signed-in', 'registered', 'password-reset'], owner);
    },
    acceptPeerLogout(detail){
      if(!detail||typeof detail.event!=='string'||seenSignals.has(detail.event)||detail.owner&&verifiedUserId&&detail.owner!==verifiedUserId)return false;
      seenSignals.add(detail.event);if(seenSignals.size>64)seenSignals.delete(seenSignals.values().next().value);
      clearActive();return true;
    },
    locallyDenied(){return !!session&&isDenied(session);},
    revocationStatus(){return remoteState();},
    async retryRemoteSignOut(){
      const next=revocations.entries().next().value;
      if(!next)return {step:'signed-out',...remoteState()};
      const [ticket]=next;
      await request({step:'sign-out'},{session:ticket},['signed-out'],owner,true);
      revocations.delete(ticket);
      if(!revocations.size&&!inheritedRemoteUnconfirmed){try{storage?.removeItem(remotePendingKey);}catch{}try{document.cookie=remotePendingCookie+'=; Path=/; Max-Age=0; SameSite=Strict; Secure';}catch{}}
      const remaining=remoteState();
      return {step:'signed-out',...remaining,...(remaining.remoteRevocationPending?{remoteRevocationConfirmed:true}:{})};
    },
    async signOut() {
      const ticket=session,identity=verifiedUserId;
      clearActive();
      if(ticket){revocations.set(ticket,true);try{storage?.setItem(remotePendingKey,'1');}catch{}try{document.cookie=remotePendingCookie+'=1; Path=/; Max-Age=28800; SameSite=Strict; Secure';}catch{}}
      if(ticket)notify(identity);
      try{return await this.retryRemoteSignOut();}catch{return {step:'signed-out',...remoteState()};}
    },
  };}
  return scoped(Symbol());
}

let sharedClient;
export function getDrawSheetAccount(){return sharedClient??=createDrawSheetAccount();}
