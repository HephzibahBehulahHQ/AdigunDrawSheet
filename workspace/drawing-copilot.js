/* This adapter belongs to DrawSheet and uses its native document/history engine. */
(()=>{
 const content=document.getElementById('bot-content');if(!content)return;
 const form=document.createElement('form'),label=document.createElement('label'),input=document.createElement('input'),send=document.createElement('button'),output=document.createElement('output'),apply=document.createElement('button');
 label.textContent='Diagram request';input.setAttribute('aria-label','DrawSheet copilot request');input.placeholder='Summary · add Rectangle · create flow Start -> Review -> Finish';input.maxLength=1200;label.append(input);send.textContent='Ask';send.type='submit';form.append(label,send);output.setAttribute('aria-live','polite');output.style.whiteSpace='pre-wrap';apply.type='button';apply.textContent='Create reviewed flow';apply.hidden=true;content.append(form,output,apply);let proposal=null;
 function result(message){output.textContent=message;}
 function run(text){
  const query=String(text).trim(),current=pages[page];proposal=null;apply.hidden=true;
  if(/^(?:summary|summarize|explain this diagram)$/i.test(query)){const node=current.nodes[selected];return `${$('title').value} · ${pages.length} pages. ${current.name}: ${current.nodes.length} shapes, ${(current.edges||[]).length} connectors.`+(node?` Selected: ${node.name||node.kind} (${node.kind}).`:' No shape is selected.');}
  if(/^(?:undo|redo)$/i.test(query)){const back=query.toLowerCase()==='undo';if(!(back?past:future).length)return 'There is no '+query.toLowerCase()+' step.';actions[back?'Undo':'Redo']();return 'Restored the native '+query.toLowerCase()+' state.';}
  const add=/^add\s+(.+)$/i.exec(query);
  if(add){const kind=general.find(name=>name.toLowerCase()===add[1].toLowerCase());if(!kind)return 'Choose a shape from the General library, for example Rectangle or Diamond.';const count=current.nodes.length;actions[kind]();return current.nodes.length>count?'Added '+kind+' to '+current.name+'. Undo remains available.':'No shape was added. Check the active layer and editor state.';}
  const rename=/^rename selected\s+(.+)$/i.exec(query);
  if(rename){const node=current.nodes[selected];if(!node)return 'Select a shape first.';if(connectionItemLocked(node,current))return 'The selected shape or its layer is locked.';const name=rename[1].trim();if(name.length>80)return 'Keep the shape label within 80 characters.';editSelection(n=>{n.name=name;});return 'Renamed the selected shape to '+pages[page].nodes[selected].name+'.';}
  const flow=/^create flow\s+(.+)$/i.exec(query);
  if(flow){const labels=flow[1].split(/\s*->\s*/).map(s=>s.trim());if(labels.length<2||labels.length>12||labels.some(s=>!s||s.length>80))return 'Use 2–12 short labels separated by ->.';
   const nodes=labels.map((name,i)=>({name,kind:'Rounded Rectangle',x:50+(i%4)*200,y:80+Math.floor(i/4)*160,width:145,height:70,fill:'#163a32',nodeId:'shape-'+(i+1)}));
   const edges=nodes.slice(1).map((node,i)=>({from:nodes[i].nodeId,to:node.nodeId,type:'Directional Arrow',routing:'Orthogonal'}));
   const next={...snapshot(),pages:[...structuredClone(pages),{name:'Flow '+(pages.length+1),nodes,edges,seed:false}],page:pages.length};
   const state=validateDiagram({format:'AdigunDrawSheet',version:1,diagram:next});proposal={before:JSON.stringify(snapshot()),state};apply.hidden=false;
   return 'Review a new page with '+nodes.length+' shapes and '+edges.length+' connectors: '+labels.join(' → ')+'. Existing pages stay in this document.';
  }
  return 'Try summary, add Rectangle, rename selected Gateway, undo, or create flow Start -> Review -> Finish.';
 }
 form.addEventListener('submit',event=>{event.preventDefault();try{result(run(input.value));}catch(error){result(error.message||'The drawing request could not be completed.');}});
 apply.addEventListener('click',()=>{try{if(!proposal||proposal.before!==JSON.stringify(snapshot()))throw Error('The diagram changed. Prepare the flow again.');checkpoint();restore(proposal.state);result('Created '+pages[page].name+' with '+pages[page].nodes.length+' shapes and '+(pages[page].edges||[]).length+' connectors. Undo remains available.');}catch(error){result(error.message);}finally{proposal=null;apply.hidden=true;}});
 window.AdigunDrawingCopilot={run};
})();
