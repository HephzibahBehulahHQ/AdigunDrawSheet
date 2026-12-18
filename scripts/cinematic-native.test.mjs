import test from 'node:test';import assert from 'node:assert/strict';import{readFileSync}from'node:fs';import{createHash}from'node:crypto';
const blob=file=>{const b=readFileSync(file);return createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');};
test('original native engine, Studio entry and account/trial implementations are unchanged',()=>{
 const expected={'workspace/editor.js':'2cf99c565e7e10f2bd8ddb134b32335dac08fdf7','workspace/index.html':'02a2ba1905149831c56583f0b7f0f2c8405d5bc2','workspace/studio-access.mjs':'8ef92455890a5378fb617777ea527269502b7420','workspace/shared-controls.js':'0223c4d54329ec4c4fda5f101c89d54eb0e79d2d','supabase/client/drawsheet-account.mjs':'e30ca1afe31b1431e6222aeab1eec708be8b42ce','overview.js':'d014f33d8543409d852a20e573d62d7a47111032','hb-shell.js':'abb7307e262fb2131467018bcfc0c641d81e0195'};
 for(const[file,oid]of Object.entries(expected))assert.equal(blob(file),oid,file);
 assert.match(readFileSync('workspace/index.html','utf8'),/id="profile" data-account-enabled="true"/);
});
