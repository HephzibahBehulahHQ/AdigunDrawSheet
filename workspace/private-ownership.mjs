// Native workspace authority. No provider token or persisted guest capability is accepted here.
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const domains=new Set(['documents','recent','libraries','hidden-libraries','scratchpad','recovery']);
export function randomWorkspaceId(random=globalThis.crypto){
 if(typeof random?.randomUUID==='function')return random.randomUUID();
 const bytes=random.getRandomValues(new Uint8Array(16));bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
 const hex=Array.from(bytes,value=>value.toString(16).padStart(2,'0')).join('');return hex.slice(0,8)+'-'+hex.slice(8,12)+'-'+hex.slice(12,16)+'-'+hex.slice(16,20)+'-'+hex.slice(20);
}
export function createWorkspaceOwnership({nonce=()=>randomWorkspaceId()}={}) {
  function newGuest(){const value=String(nonce());if(!uuid.test(value))throw Error('Invalid guest continuity');return value;}
  let guest=newGuest();
  let scope=null,epoch=0,active=false;
  const listeners=new Set();
  function describe(){return Object.freeze({scope:active?scope:null,epoch,active,member:active&&scope?.startsWith('user:')===true});}
  function change(next,isActive){
    if(scope!==next||active!==isActive){scope=next;active=isActive;epoch++;for(const listener of listeners)listener(describe());}
    return describe();
  }
  return Object.freeze({
    state:describe,
    subscribe(listener){listeners.add(listener);return()=>listeners.delete(listener);},
    confirm(result){
      if(result?.step==='signed-in'){
        if(result.privateIdentityReady!==true||typeof result.userId!=='string'||!uuid.test(result.userId))return change(scope,false);
        return change('user:'+result.userId.toLowerCase(),true);
      }
      if(result?.step==='guest'||result?.step==='signed-out'){if(scope?.startsWith('user:'))guest=newGuest();return change('guest:'+guest,true);}
      return change(scope,false);
    },
    lock(){return change(scope,false);},
    capture(){
      if(!active||!scope)throw Error('Workspace ownership is not verified');
      const createdEpoch=epoch,createdScope=scope;
      const assertCurrent=()=>{if(!active||epoch!==createdEpoch||scope!==createdScope)throw Error('Workspace owner changed');};
      return Object.freeze({
        scope:createdScope,epoch:createdEpoch,
        isCurrent(){return active&&epoch===createdEpoch&&scope===createdScope;},
        key(domain){assertCurrent();if(!domains.has(domain))throw Error('Unknown private storage domain');return 'adigundrawsheet.private.v1:'+createdScope+':'+domain;},
        read(storage,domain){const key=this.key(domain);const value=storage.getItem(key);assertCurrent();return value;},
        write(storage,domain,value){const key=this.key(domain);storage.setItem(key,value);assertCurrent();},
        remove(storage,domain){storage.removeItem(this.key(domain));assertCurrent();},
      });
    },
  });
}
