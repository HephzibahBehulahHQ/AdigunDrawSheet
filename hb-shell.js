/* Local company chrome; native product state and commands remain independent. */
(() => {
  const panelInputs=[...document.querySelectorAll('input[data-workspace-panel="library"],input[data-workspace-panel="inspector"]')];
  if(panelInputs.length){
    const mobile=matchMedia('(max-width:650px)');
    let desktopState;
    function setPanel(input,open){
      if(input.disabled||input.checked===open)return;
      input.checked=open;
      input.dispatchEvent(new Event('change',{bubbles:true}));
    }
    function adapt(){
      if(mobile.matches){
        desktopState??=panelInputs.map(input=>input.checked);
        for(const input of panelInputs)setPanel(input,false);
      }else if(desktopState){
        panelInputs.forEach((input,index)=>setPanel(input,desktopState[index]));
        desktopState=undefined;
      }
    }
    mobile.addEventListener('change',adapt);
    adapt();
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
  const preferences=make('div','hb-preferences');
  const language=document.createElement('select');language.id='hb-language';language.setAttribute('aria-label','Landing language');
  for(const [value,label]of [['en','English'],['de','Deutsch'],['yo','Yorùbá'],['pcm','Nigerian Pidgin']]){const option=new Option(label,value);language.add(option);}
  const appearance=document.createElement('select');appearance.id='hb-appearance';appearance.setAttribute('aria-label','Landing appearance');
  for(const value of ['Dark','Light','Automatic'])appearance.add(new Option(value,value));
  function syncPreferences(){try{language.value=localStorage.getItem('adigundrawsheet.locale')||'en';appearance.value=localStorage.getItem('adigundrawsheet.appearance')||'Dark';}catch{}}
  function changePreference(key,value){try{localStorage.setItem(key,value);}catch{}window.dispatchEvent(new Event('drawsheet-preferences'));route();}
  language.onchange=()=>changePreference('adigundrawsheet.locale',language.value);
  appearance.onchange=()=>changePreference('adigundrawsheet.appearance',appearance.value);
  syncPreferences();window.addEventListener('storage',syncPreferences);
  preferences.append(language,appearance);
  header.append(identity,brandNav(),preferences,enter);
  const footer=make('footer','hb-company-footer');footer.id='hb-company-footer';
  const footerIdentity=make('a','hb-footer-identity','HB · ADIGUNDRAWSHEET');footerIdentity.href=company+'/';footer.append(footerIdentity,brandNav());
  const socials=make('nav','hb-social-links');socials.setAttribute('aria-label','Company contact and social links');
  for(const [label,href,icon]of links){const a=make('a','hb-social-link');a.href=href;a.title=label;a.setAttribute('aria-label',label);const mark=make('span','hb-social-icon',icon);mark.setAttribute('aria-hidden','true');a.append(mark,make('span','hb-social-label',label));socials.append(a);}const contact=make('button','hb-contact-toggle','Contact');contact.title='Company contact and social links';contact.type='button';contact.setAttribute('aria-expanded','false');socials.id='hb-contact-links';socials.hidden=true;contact.setAttribute('aria-controls',socials.id);contact.onclick=()=>{socials.hidden=!socials.hidden;contact.setAttribute('aria-expanded',String(!socials.hidden));};footer.append(contact,socials);
  document.body.prepend(header);document.body.append(footer);
  function route(){const studio=document.body.dataset.hbDirect==='true'||/^#studio(?:\/|$)/.test(location.hash);document.body.classList.toggle('hb-studio-mode',studio);preferences.hidden=studio;let locale='en';try{locale=localStorage.getItem('adigundrawsheet.locale')||'en';}catch{}const labels=({en:['← Product home','Open Studio →'],de:['← Produktstart','Studio öffnen →'],yo:['← Ilé ọjà','Ṣí ilé iṣẹ́ →'],pcm:['← Product home','Open Studio →']})[locale]||['← Product home','Open Studio →'];enter.textContent=labels[studio?0:1];enter.setAttribute('aria-label',studio?'Return to product landing':'Open AdigunDrawSheet Studio');enter.href=studio?(document.body.dataset.hbDirect==='true'?new URL('.',root):'#'):'#studio';}
  const observer=new ResizeObserver(()=>{document.documentElement.style.setProperty('--hb-header-height',header.offsetHeight+'px');document.documentElement.style.setProperty('--hb-footer-height',footer.offsetHeight+'px');});observer.observe(header);observer.observe(footer);window.addEventListener('hashchange',route);window.addEventListener('storage',route);route();
})();
