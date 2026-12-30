import {cinemaAssets} from './cinema-assets.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

const digest = value => createHash('sha256').update(value).digest('hex');
function finalisePublicBrandAndReferences(output) {
  const stamp = (htmlFile, assetReference, assetFile) => {
    const target = path.join(output,htmlFile), asset = path.join(output,assetFile);
    if (!fs.existsSync(target) || !fs.existsSync(asset)) return;
    const value = fs.readFileSync(target,'utf8');
    const escaped = assetReference.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    fs.writeFileSync(target,value.replace(new RegExp(escaped+'(?:\\?v=[a-zA-Z0-9_-]+)?','g'),assetReference+'?v='+digest(fs.readFileSync(asset)).slice(0,16)));
  };
  for (const html of ['index.html','workspace/index.html']) {
    for (const asset of ['hb-shell.css','hb-shell.js']) stamp(html,asset,asset);
  }
  stamp('workspace/index.html','editor.js','workspace/editor.js');
  stamp('workspace/account/drawsheet-account-panel.mjs','./drawsheet-account.mjs','workspace/account/drawsheet-account.mjs');
  stamp('workspace/shared-controls.js','./account/drawsheet-account-panel.mjs','workspace/account/drawsheet-account-panel.mjs');
  for (const asset of ['drawsheet-account.mjs','drawsheet-account-panel.mjs']) stamp('workspace/studio-access.mjs','./account/'+asset,'workspace/account/'+asset);
  stamp('workspace/native-bootstrap.mjs','./account/drawsheet-account.mjs','workspace/account/drawsheet-account.mjs');
  stamp('workspace/native-bootstrap.mjs','./account/drawsheet-account-panel.mjs','workspace/account/drawsheet-account-panel.mjs');
  stamp('workspace/native-bootstrap.mjs','./private-ownership.mjs','workspace/private-ownership.mjs');
  stamp('workspace/native-bootstrap.mjs','./studio-access.mjs','workspace/studio-access.mjs');
  for(const asset of ['editor.js','shared-controls.js','drawing-copilot.js']) stamp('workspace/native-bootstrap.mjs',asset,'workspace/'+asset);
  stamp('workspace/native-bootstrap.mjs','../hb-shell.js','hb-shell.js');
  stamp('workspace/index.html','native-bootstrap.mjs','workspace/native-bootstrap.mjs');
  stamp('workspace/index.html','studio-access.mjs','workspace/studio-access.mjs');
  stamp('workspace/index.html','shared-controls.js','workspace/shared-controls.js');
  stamp('index.html','overview.css','overview.css');
  stamp('overview.js','workspace/','workspace/index.html');
  stamp('index.html','overview.js','overview.js');
  for(const asset of ['cinematic.css','cinematic.js'])stamp('index.html',asset,asset);
}

const product = 'drawsheet';
const extensions = new Set(['.html','.css','.js','.mjs','.json','.png','.jpg','.jpeg','.svg','.webp','.gif','.ico','.woff','.woff2','.ttf','.webmanifest','.txt','.xml']);
const drawRoot = new Set(['index.html','overview.js','overview.css','hb-shell.js','hb-shell.css','hb-official.jpg','manifest.webmanifest','app-icon-192.png','app-icon-512.png','robots.txt','sitemap.xml']);
const multiImages = new Set(['app-icon-192.png','app-icon-512.png','landing-circuit.png']);
const special = new Set(['CNAME','.nojekyll','_headers','.well-known/hb-product.json']);
function allowed(file) {
  if (cinemaAssets.has(file)) return true;
  if (special.has(file)) return true;
  if (file.split('/').some(part => part.startsWith('.'))) return false;
  if (file === 'adigun-bot.config.json') return false;
  const extension = path.extname(file).toLowerCase();
  if (!extensions.has(extension)) return false;
  if (product === 'multieditor' && ['.png','.jpg','.jpeg','.svg','.webp','.gif','.ico'].includes(extension)) return multiImages.has(file);
  if (product === 'multieditor' && extension === '.json') return false;
  if (product === 'multieditor' && extension === '.txt' && !/(?:license|notice)\.txt$/i.test(file)) return false;
  return product === 'drawsheet' ? drawRoot.has(file) || file.startsWith('workspace/') : !file.includes('/');
}
export function stageSite(root, output, files) {
  root = fs.realpathSync(root); output = path.resolve(output);
  if (fs.existsSync(output) || root === output || root.startsWith(output + path.sep)) throw Error('Use a fresh output directory outside source parents');
  const domain = `adigun${product}.hephzibahbehulah.com`;
  const cname = fs.readFileSync(path.join(root,'CNAME'),'utf8').trim();
  if (cname !== domain) throw Error('Existing product domain differs; refusing to publish elsewhere');
  const metadata = JSON.parse(fs.readFileSync(path.join(root,'.well-known/hb-product.json'),'utf8'));
  const fields = new Set(['version','name','description','division','status','url']);
  if (metadata.version !== 1 || metadata.status !== 'published' || metadata.url !== `https://${domain}/` ||
      !metadata.name || !metadata.description || !['Elektroniker','Trading','AI','Evangelist','Politics'].includes(metadata.division) ||
      Object.keys(metadata).some(key => !fields.has(key))) throw Error('Invalid public metadata');
  files ??= execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
  const accountAssets = new Map();
  if (files.includes('workspace/index.html') && fs.readFileSync(path.join(root,'workspace/index.html'),'utf8')
      .includes('<button id="profile" data-account-enabled="true"')) {
    for (const asset of ['drawsheet-account.mjs','drawsheet-account-panel.mjs']) {
      const source = 'supabase/client/'+asset;
      if (!files.includes(source)) throw Error('Missing tracked account browser module');
      accountAssets.set(source,'workspace/account/'+asset);
    }
  }
  const selected = [];
  for (const file of files) {
    if (path.isAbsolute(file) || file.includes('\\') || file.split('/').includes('..')) throw Error('Unsafe source path');
    if (!allowed(file) && !accountAssets.has(file)) continue;
    const source = path.join(root,file), actual = fs.realpathSync(source);
    if (!actual.startsWith(root+path.sep) || !fs.lstatSync(source).isFile()) throw Error('Source must be a regular in-repository file');
    selected.push(file);
  }
  for (const required of ['index.html','CNAME','.well-known/hb-product.json']) if (!selected.includes(required)) throw Error('Missing tracked public entry or metadata');
  fs.mkdirSync(output,{recursive:true});
  for (const file of selected) { const to = path.join(output,accountAssets.get(file) ?? file); fs.mkdirSync(path.dirname(to),{recursive:true}); fs.copyFileSync(path.join(root,file),to); }
  if (product === 'drawsheet') finalisePublicBrandAndReferences(output);
  if (/^[a-f0-9]{40}$/.test(process.env.GITHUB_SHA ?? '')) {
    fs.mkdirSync(path.join(output,'workspace'),{recursive:true});
    fs.writeFileSync(path.join(output,'workspace/release.json'),JSON.stringify({product:'AdigunDrawSheet',sourceCommit:process.env.GITHUB_SHA})+'\n');
  }
  return {domain,files:selected.map(file=>accountAssets.get(file) ?? file).sort()};
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
  if (!process.argv[2]) throw Error('Provide a fresh static-output directory');
  const result = stageSite(root,process.argv[2]);
  console.log(`Staged ${result.files.length} public assets for ${result.domain}; internal notes, tests and review images excluded.`);
}
