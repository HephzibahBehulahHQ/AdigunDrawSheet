import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createWorkspaceOwnership,randomWorkspaceId} from '../workspace/private-ownership.mjs';
const A='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',B='bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
const verified=userId=>({step:'signed-in',privateIdentityReady:true,userId});
function memory(){const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k),m};}
test('same-browser users cannot read each other; old A handles never revive A→B→A',()=>{
 const store=memory(),o=createWorkspaceOwnership();assert.throws(()=>o.capture());o.confirm(verified(A));const a=o.capture();a.write(store,'documents','A actual native data');o.confirm(verified(B));const b=o.capture();assert.equal(b.read(store,'documents'),null);assert.throws(()=>a.read(store,'documents'));b.write(store,'documents','B native data');o.confirm(verified(A));assert.throws(()=>a.write(store,'documents','late callback'));assert.throws(()=>b.read(store,'documents'));assert.equal(o.capture().read(store,'documents'),'A actual native data');
});
test('outage locks retain bytes but invalidate every outstanding callback even after recovery',()=>{
 const store=memory(),o=createWorkspaceOwnership();o.confirm(verified(A));const a=o.capture();a.write(store,'recovery','unsaved recovery');o.lock();assert.throws(()=>a.read(store,'recovery'));assert.throws(()=>o.capture());o.confirm(verified(A));assert.equal(o.capture().read(store,'recovery'),'unsaved recovery');assert.equal(a.isCurrent(),false);
});
test('fresh document guest nonce cannot adopt old or cloned persisted capability',()=>{
 const store=memory();store.setItem('adigundrawsheet.documents.v1','unknown legacy');const one=createWorkspaceOwnership(),two=createWorkspaceOwnership();one.confirm({step:'guest'});two.confirm({step:'guest'});one.capture().write(store,'documents','one guest');assert.equal(two.capture().read(store,'documents'),null);two.confirm(verified(B));assert.equal(two.capture().read(store,'documents'),null);one.confirm(verified(A));assert.equal(one.capture().read(store,'documents'),null);assert.equal(store.getItem('adigundrawsheet.documents.v1'),'unknown legacy');
});
test('malformed or auth-only identities lock and never create a private user namespace',()=>{
 const o=createWorkspaceOwnership();o.confirm({step:'signed-in',userId:A});assert.throws(()=>o.capture());o.confirm(verified(A));o.confirm(verified('not-a-user'));assert.throws(()=>o.capture());
});
test('logout rotates guest continuity; no subsequent person inherits a pre-login guest draft',()=>{
 const store=memory(),o=createWorkspaceOwnership();o.confirm({step:'guest'});const guest=o.capture();guest.write(store,'documents','original visitor draft');o.confirm(verified(A));o.confirm({step:'signed-out'});assert.equal(o.capture().read(store,'documents'),null);assert.equal(guest.isCurrent(),false);
});

test("legacy browsers use secure getRandomValues UUID fallback",()=>{assert.equal(randomWorkspaceId({getRandomValues:bytes=>bytes.fill(0)}),"00000000-0000-4000-8000-000000000000");});
