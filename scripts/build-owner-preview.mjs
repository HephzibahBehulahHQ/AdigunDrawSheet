/* Owner-private transport only. Original editor/account gate stays intact. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {stageSite} from './stage-pages.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.resolve(root,process.argv.includes('--sites')?'dist':'dist-preview');
const marker=path.join(out,'.drawsheet-owner-preview');
if(fs.existsSync(out)){if(!fs.existsSync(marker))throw Error('Refusing to replace unmarked output');fs.rmSync(out,{recursive:true});}
const disk=fs.statfsSync(root),freeMiB=disk.bavail*disk.bsize/1024/1024;
if(freeMiB<152)throw Error('Wait for resource window: staged output must retain120MiB reserve');
stageSite(root,out);
fs.writeFileSync(marker,'Generated owner-private preview only\n');
const html=fs.readFileSync(path.join(out,'index.html'),'utf8');
fs.writeFileSync(path.join(out,'index.html'),html.replace('</head>','<script defer src="owner-preview-entry.js"></script></head>'));
fs.copyFileSync(path.join(root,'scripts/owner-preview-entry.js'),path.join(out,'owner-preview-entry.js'));
fs.writeFileSync(path.join(out,'owner-preview-scope.json'),JSON.stringify({
 product:'AdigunDrawSheet',scope:'Original public request-path trace, examples, guide and preferences; original editor and account gate source retained.',
 productionNativeEntryUnchanged:true,privateOnlyDifference:'Entry links show an explicit same-product canonical Studio handoff using the ORIGINAL workspaceUrl serializer. No copied/rewritten editor model, provider Origin or session.',
 canonical:'https://adigundrawsheet.hephzibahbehulah.com/',accountTrialGateDisabled:false,accountOrTrialSimulated:false,
 limit:'Private public-example evidence is not editable-foreign-origin native/account/privacy certification. Actual canonical trial/edit/save/reopen proof is separate.'
},null,2)+'\n');
console.log('Built owner-private original-public-example preview with explicit canonical gated entry.');
