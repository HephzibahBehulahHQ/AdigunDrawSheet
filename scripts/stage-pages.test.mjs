import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {stageSite} from './stage-pages.mjs';
import {createHash} from 'node:crypto';

const product = 'drawsheet';
function fixture(t) {
  const base = fs.mkdtempSync(path.join(os.tmpdir(),'public-pages-'));
  t.after(()=>fs.rmSync(base,{recursive:true,force:true}));
  const root = path.join(base,'source'), out = path.join(base,'site'); fs.mkdirSync(root);
  const domain = `adigun${product}.hephzibahbehulah.com`;
  const metadata = {version:1,name:'Public product',description:'Use the existing editor.',division:'AI',status:'published',url:`https://${domain}/`};
  const data = {'index.html':'<h1>Existing interface</h1>','CNAME':domain+'\n','.well-known/hb-product.json':JSON.stringify(metadata),'hb-shell.js':'const companyChrome = true;','hb-shell.css':'.company{display:flex}','hb-official.jpg':'approved corporate asset','overview.js':'const unchanged = true;','editor.mjs':'export const unchanged = true;','workspace/editor.js':'const workspace = true;','README.md':'Internal notes','.env':'PRIVATE=not-public','scripts/private.js':'do not publish','review.png':'private screenshot','adigun-bot.config.json':'internal capability configuration'};
  for (const [file,body] of Object.entries(data)) {const p=path.join(root,file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,body);}
  return {base,root,out,files:Object.keys(data),metadata};
}
test('stage actual public assets and exclude internal source/review material',t=>{
  const f=fixture(t), result=stageSite(f.root,f.out,f.files);
  assert.equal(fs.readFileSync(path.join(f.out,'index.html'),'utf8'),'<h1>Existing interface</h1>');
  assert.deepEqual(fs.readFileSync(path.join(f.out,'.well-known/hb-product.json')),fs.readFileSync(path.join(f.root,'.well-known/hb-product.json')));
  for(const name of ['README.md','.env','scripts/private.js','adigun-bot.config.json','review.png'])assert.equal(fs.existsSync(path.join(f.out,name)),false,name);
  if(product==='drawsheet'){assert.equal(fs.existsSync(path.join(f.out,'review.png')),false);assert.ok(result.files.includes('workspace/editor.js'));for(const file of ['hb-shell.js','hb-shell.css','hb-official.jpg'])assert.ok(result.files.includes(file));}
  else assert.ok(result.files.includes('editor.mjs'));
});
test('real Pages TAR retains the hidden metadata exactly',t=>{
  const f=fixture(t);stageSite(f.root,f.out,f.files);const tar=path.join(f.base,'artifact.tar');
  execFileSync('tar',['-C',f.out,'-cf',tar,'.']);
  assert.deepEqual(execFileSync('tar',['-xOf',tar,'./.well-known/hb-product.json']),fs.readFileSync(path.join(f.root,'.well-known/hb-product.json')));
});
test('reject a changed or unexpected product domain',t=>{const f=fixture(t);fs.writeFileSync(path.join(f.root,'CNAME'),'other.example');assert.throws(()=>stageSite(f.root,f.out,f.files),/domain differs/);});
test('reject private extra metadata fields',t=>{const f=fixture(t);fs.writeFileSync(path.join(f.root,'.well-known/hb-product.json'),JSON.stringify({...f.metadata,privateNote:'not public'}));assert.throws(()=>stageSite(f.root,f.out,f.files),/metadata/);});
test('reject symlinked public assets',t=>{const f=fixture(t);const name=product==='drawsheet'?'overview.js':'editor.mjs';fs.unlinkSync(path.join(f.root,name));fs.symlinkSync(path.join(f.root,'README.md'),path.join(f.root,name));assert.throws(()=>stageSite(f.root,f.out,f.files),/regular/);});
test('reject traversal paths and preexisting output',t=>{const f=fixture(t);assert.throws(()=>stageSite(f.root,f.out,[...f.files,'../private.js']),/Unsafe/);fs.mkdirSync(f.out);assert.throws(()=>stageSite(f.root,f.out,f.files),/fresh/);});
test('public staging preserves native Trading identity and fingerprints the real dependency graph',t=>{
  const f=fixture(t), original=fs.readFileSync(new URL('../workspace/editor.js',import.meta.url),'utf8');
  const sha=value=>createHash('sha256').update(value).digest('hex').slice(0,16);
  fs.writeFileSync(path.join(f.root,'workspace/editor.js'),original);
  fs.writeFileSync(path.join(f.root,'workspace/index.html'),'<script src="editor.js?v=old"></script><link href="../hb-shell.css?v=old">');
  fs.writeFileSync(path.join(f.root,'overview.js'),"new URL('workspace/?v=old',location.href)");
  fs.writeFileSync(path.join(f.root,'index.html'),'<script src="overview.js?v=old"></script><link href="hb-shell.css?v=old">');
  f.files.push('workspace/index.html');
  stageSite(f.root,f.out,f.files);
  const read=name=>fs.readFileSync(path.join(f.out,name),'utf8');
  assert.equal(fs.readFileSync(path.join(f.root,'workspace/editor.js'),'utf8'),original);
  assert.equal(read('workspace/editor.js'),original);
  assert.ok(original.includes('AdigunDrawSheet · HB Trading'));
  assert.ok(read('workspace/index.html').includes('editor.js?v='+sha(read('workspace/editor.js'))));
  assert.ok(read('overview.js').includes('workspace/?v='+sha(read('workspace/index.html'))));
  assert.ok(read('index.html').includes('overview.js?v='+sha(read('overview.js'))));
  assert.ok(read('index.html').includes('hb-shell.css?v='+sha(read('hb-shell.css'))));
});

test('native engine bytes are preserved without a product-brand rewrite',t=>{const f=fixture(t);const source='const title="AdigunDrawSheet · HB Trading"; /* independently owned native engine */';fs.writeFileSync(path.join(f.root,'workspace/editor.js'),source);stageSite(f.root,f.out,f.files);assert.equal(fs.readFileSync(path.join(f.out,'workspace/editor.js'),'utf8'),source);});

test('stage only the two fingerprinted browser modules when the account UI is enabled',t=>{
  const {root,out,files,base}=fixture(t);
  const write=(file,body)=>{
    const target=path.join(root,file);
    fs.mkdirSync(path.dirname(target),{recursive:true});
    fs.writeFileSync(target,body);
    if(!files.includes(file))files.push(file);
  };
  const html=enabled=>`<button id="profile" data-account-enabled="${enabled}">Account</button><script src="shared-controls.js"></script>`;
  write('workspace/index.html',html(false));
  write('workspace/shared-controls.js',"import('./account/drawsheet-account-panel.mjs')");
  write('supabase/client/drawsheet-account-panel.mjs',"import './drawsheet-account.mjs'");
  write('supabase/client/drawsheet-account.mjs','export const account = true;');
  write('supabase/functions/private.mjs','private backend source');
  stageSite(root,out,files);
  assert.equal(fs.existsSync(path.join(out,'workspace/account')),false);
  write('workspace/index.html',html(true));
  const enabled=path.join(base,'enabled');
  const result=stageSite(root,enabled,files);
  const read=file=>fs.readFileSync(path.join(enabled,file),'utf8');
  assert.ok(result.files.includes('workspace/account/drawsheet-account-panel.mjs'));
  assert.match(read('workspace/shared-controls.js'),/drawsheet-account-panel\.mjs\?v=[a-f0-9]{16}/);
  assert.match(read('workspace/account/drawsheet-account-panel.mjs'),/drawsheet-account\.mjs\?v=[a-f0-9]{16}/);
  assert.equal(fs.existsSync(path.join(enabled,'supabase')),false);
});
