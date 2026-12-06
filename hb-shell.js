/* Local company chrome; native product state and commands remain independent. */
(() => {
  const panelInputs=[...document.querySelectorAll('input[data-workspace-panel]')];
  if(panelInputs.length){
    const mobile=matchMedia('(max-width:650px)');
    const dock=document.createElement('nav');dock.className='hb-native-drawers';dock.setAttribute('aria-label','Diagram panels');
    let desktopState;let adapting=false;
    function syncButtons(){buttons.forEach((button,index)=>button.setAttribute('aria-expanded',String(mobile.matches&&document.body.dataset.hbDrawer===panelInputs[index].dataset.workspacePanel)));}
    function setPanel(input,open){if(!input.disabled&&input.checked!==open){input.checked=open;input.dispatchEvent(new Event('change',{bubbles:true}));}}
    const buttons=panelInputs.map(input=>{const panel=document.getElementById(input.dataset.workspacePanel);const button=document.createElement('button');button.type='button';button.textContent=panel.id==='library'?'Shapes':'Format';button.setAttribute('aria-controls',panel.id);panel.setAttribute('aria-label',button.textContent+' panel');button.onclick=()=>{const open=document.body.dataset.hbDrawer!==panel.id;if(open){document.body.dataset.hbDrawer=panel.id;setPanel(input,true);panel.querySelector('input,button')?.focus({preventScroll:true});}else{delete document.body.dataset.hbDrawer;setPanel(input,false);}syncButtons();};input.addEventListener('change',()=>{if(mobile.matches&&!adapting){if(input.checked)document.body.dataset.hbDrawer=panel.id;else if(document.body.dataset.hbDrawer===panel.id)delete document.body.dataset.hbDrawer;syncButtons();}});dock.append(button);return button;});
    function adapt(){adapting=true;dock.hidden=!mobile.matches;delete document.body.dataset.hbDrawer;if(mobile.matches){desktopState??=panelInputs.map(input=>input.checked);for(const input of panelInputs)setPanel(input,false);}else if(desktopState){panelInputs.forEach((input,index)=>setPanel(input,desktopState[index]));desktopState=undefined;}adapting=false;syncButtons();}
    document.body.append(dock);mobile.addEventListener('change',adapt);adapt();
    document.addEventListener('pointerup',event=>{if(mobile.matches&&event.target.closest?.('#drawing .node')){document.body.dataset.hbDrawer='inspector';setPanel(panelInputs.find(input=>input.dataset.workspacePanel==='inspector'),true);syncButtons();}});
  }
  if (window.parent !== window || document.getElementById('hb-company-header')) return;
  const script = document.currentScript;
  const root = new URL('.', script.src);
  const company = 'https://hephzibahbehulah.com';
  const brands = [['⚡','Elektroniker'],['📈','Trading'],['🤖','AI'],['✝️','Evangelist'],['🏛️','Politics']];
  const links = [['About', company+'/about','ⓘ'],['GitHub','https://github.com/HephzibahBehulah','GH'],['Contact',company+'/contact','✉'],['Website',company+'/','↗'],['Facebook','https://www.facebook.com/Hephzibahbehulah/','f'],['X','https://x.com/HephzibaBehulah','𝕏'],['Instagram','https://www.instagram.com/hephzibahbehulah/','IG'],['TikTok','https://www.tiktok.com/@hephzibahbhehulah','♪'],['LinkedIn','https://www.linkedin.com/in/isaacoluwoleadigun/','in']];
  const make = (tag, cls, text) => {const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e;};
  function brandNav() {
    const nav=make('nav','hb-brand-links');nav.setAttribute('aria-label','Hephzibah Behulah brands');
    for(const [icon,name]of brands){const a=make('a','hb-brand-link');a.href=company+'/products?brand='+name;a.title=name;a.setAttribute('aria-label',name);const mark=make('span','hb-brand-icon',icon);mark.setAttribute('aria-hidden','true');a.append(mark,make('span','hb-brand-label',name));nav.append(a);}return nav;
  }
  const header=make(document.body.dataset.hbDirect==='true'?'div':'header','hb-company-bar');header.id='hb-company-header';header.setAttribute('role','banner');
  const identity=make('a','hb-company-identity');identity.href=company+'/';identity.title='Hephzibah Behulah home';identity.setAttribute('aria-label','Hephzibah Behulah home');
  const logo=document.createElement('img');logo.src=new URL('hb-official.jpg',root);logo.alt='Hephzibah Behulah';logo.width=68;logo.height=40;identity.append(logo,make('span','hb-company-name','HEPHZIBAH BEHULAH'));
  const enter=make('a','hb-studio-link','Open Studio →');enter.href=new URL('#studio',root);enter.setAttribute('aria-label','Open AdigunDrawSheet Studio');
  header.append(identity,brandNav(),enter);
  const footer=make('footer','hb-company-footer');footer.id='hb-company-footer';
  const footerIdentity=make('a','hb-footer-identity','HB · ADIGUNDRAWSHEET');footerIdentity.href=company+'/';footer.append(footerIdentity,brandNav());
  const socials=make('nav','hb-social-links');socials.setAttribute('aria-label','Company contact and social links');
  for(const [label,href,icon]of links){const a=make('a','hb-social-link');a.href=href;a.title=label;a.setAttribute('aria-label',label);const mark=make('span','hb-social-icon',icon);mark.setAttribute('aria-hidden','true');a.append(mark,make('span','hb-social-label',label));socials.append(a);}footer.append(socials);
  document.body.prepend(header);document.body.append(footer);
  function route(){const studio=document.body.dataset.hbDirect==='true'||/^#studio(?:\/|$)/.test(location.hash);document.body.classList.toggle('hb-studio-mode',studio);enter.textContent=studio?'← Product home':'Open Studio →';enter.setAttribute('aria-label',studio?'Return to product landing':'Open AdigunDrawSheet Studio');enter.href=studio?(document.body.dataset.hbDirect==='true'?new URL('.',root):'#'):'#studio';}
  const observer=new ResizeObserver(()=>{document.documentElement.style.setProperty('--hb-header-height',header.offsetHeight+'px');document.documentElement.style.setProperty('--hb-footer-height',footer.offsetHeight+'px');});observer.observe(header);observer.observe(footer);window.addEventListener('hashchange',route);route();
})();
