const overview = document.querySelector('#overview');
const studio = document.querySelector('#studio');
const frames = document.querySelector('#frames');
const direct = document.querySelector('#direct');
const localePreference='adigundrawsheet.locale';
const frameTitles = {
  en: { blank: 'AdigunDrawSheet editor', architecture: 'Request path diagram', workflow: 'Review workflow diagram' },
  de: { blank: 'AdigunDrawSheet-Editor', architecture: 'Diagramm zum Anfrageweg', workflow: 'Diagramm zum Freigabeablauf' },
  yo: { blank: 'Olóòtú AdigunDrawSheet', architecture: 'Àwòrán ipa ọ̀nà ìbéèrè', workflow: 'Àwòrán ìlànà àyẹ̀wò' },
  pcm: { blank: 'AdigunDrawSheet editor', architecture: 'Diagram for request path', workflow: 'Diagram for review workflow' },
};
const navigationLabels = {
  en: ['Diagram Studio', 'Launch Studio', '← Back to Overview', 'Open workspace directly'],
  de: ['Diagrammstudio', 'Studio starten', '← Zurück zur Übersicht', 'Arbeitsbereich direkt öffnen'],
  yo: ['Ilé iṣẹ́ àwòrán', 'Ṣí ilé iṣẹ́', '← Padà sí àkótán', 'Ṣí ààyè iṣẹ́ tààrà'],
  pcm: ['Diagram Studio', 'Open Studio', '← Go back to overview', 'Open workspace direct'],
};

function getOverviewLocale() {
  let locale = 'en';
  try {
    locale = localStorage.getItem(localePreference) || locale;
  } catch {
    // The overview also works when storage is disabled.
  }
  return Object.hasOwn(navigationLabels, locale) ? locale : 'en';
}


const appearancePreference='adigundrawsheet.appearance';
const systemAppearance=matchMedia('(prefers-color-scheme: light)');
function updateStudioAppearance(){
 let choice='Dark';
 try{choice=localStorage.getItem(appearancePreference)??choice;}catch{}
 document.documentElement.classList.toggle('light',choice==='Light'||choice==='Automatic'&&systemAppearance.matches);
}
systemAppearance.addEventListener('change',updateStudioAppearance);
let activeFrame = null;
let displayedHash = null;
function updateNavigation() {
  const locale = getOverviewLocale();
  const [name, launch, returnLabel, directLabel] = navigationLabels[locale];
  document.documentElement.lang = locale;
  document.querySelector('#guide-open').textContent=({en:'Drawing guide',de:'Zeichenhilfe',yo:'Ìtọ́sọ́nà yíya',pcm:'Drawing guide'})[locale];
  document.querySelector('#guide-close').textContent=({en:'Close ×',de:'Schließen ×',yo:'Pa ×',pcm:'Close ×'})[locale];
  studio.setAttribute('aria-label', name);
  const nativeNavigationLabel = document.querySelector('#studio-nav-label');
  if (nativeNavigationLabel) nativeNavigationLabel.textContent = name;
  document.querySelector('#studio-launch-label').textContent = launch;
  document.querySelector('#back').textContent = returnLabel;
  direct.textContent = directLabel;
  if(activeFrame)activeFrame.title=frameTitles[locale][activeFrame.dataset.preset];
}

const presets = {
  architecture: {
    title: 'Request path',
    labels: ['Client', 'API gateway', 'Service', 'Database'],
    kinds: ['Rounded Rectangle', 'Rounded Rectangle', 'Rounded Rectangle', 'Cylinder'],
    positions: [[45, 240], [246, 240], [447, 240], [655, 230]],
    links: [[0, 1], [1, 2], [2, 3]],
  },
  workflow: {
    title: 'Review workflow',
    labels: ['Submit draft', 'Approved?', 'Publish', 'Revise draft'],
    kinds: ['Rounded Rectangle', 'Diamond', 'Rounded Rectangle', 'Rounded Rectangle'],
    positions: [[100, 230], [355, 220], [600, 230], [355, 405]],
    links: [[0, 1], [1, 2], [1, 3], [3, 0]],
  },
};

function workspaceUrl(key) {
  const url = new URL('workspace/?v=ba6357a6ccbb1929', location.href);
  if (!Object.hasOwn(presets, key)) return url;
  const preset = presets[key];
  const nodes = preset.labels.map((name, index) => {
    const [x, y] = preset.positions[index];
    const kind = preset.kinds[index];
    const [width, height] = kind === 'Diamond' ? [100, 90] : kind === 'Cylinder' ? [86, 94] : [145, 70];
    return { name, kind, x, y, width, height, fill: '#163a32', text: {'Font Color':'#ffffff'}, nodeId: 'shape-' + (index + 1) };
  });
  const edges = preset.links.map(([from, to]) => ({
    from: nodes[from].nodeId, to: nodes[to].nodeId, type: 'Directional Arrow', routing: 'Orthogonal',
  }));
  const diagram = { title: preset.title, page: 0, pages: [{ name: 'Page-1', nodes, edges, seed: false }] };
  const bytes = new TextEncoder().encode(JSON.stringify({ format: 'AdigunDrawSheet', version: 1, diagram }));
  url.hash = 'diagram=' + btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  return url;
}

function route() {
  const match = /^#studio(?:\/(architecture|workflow))?$/.exec(location.hash);
  const nextHash = match ? location.hash : '';
  if (nextHash === displayedHash) return true;
  const key = match?.[1];
  const replaceFrame = Boolean(match && activeFrame && key && activeFrame.dataset.preset !== key);
  if (replaceFrame && activeFrame.contentDocument?.querySelector('#save:not([hidden])') &&
      !window.confirm('Replace this diagram and discard unsaved changes? Use Save to keep a copy.')) {
    history.replaceState(null, '', location.pathname + location.search + displayedHash);
    return false;
  }
  if (replaceFrame) {
    activeFrame.remove();
    activeFrame = null;
  }
  overview.hidden = Boolean(match);
  studio.hidden = !match;
  document.body.classList.toggle('studio-open', Boolean(match));
  displayedHash = match ? '#studio' : '';
  if (!match) return true;
  if (key) history.replaceState(null, '', location.pathname + location.search + displayedHash);
  // Returning from the landing page resumes the same native diagram and undo stack.
  if (activeFrame) return true;
  const frame = document.createElement('iframe');
  frame.allowFullscreen = true;
  frame.dataset.preset=Object.hasOwn(presets,key)?key:'blank';
  frame.title=frameTitles[getOverviewLocale()][frame.dataset.preset];
  frame.src = workspaceUrl(key).href;
  activeFrame = frame;
  frames.append(frame);
  direct.href = workspaceUrl().href;
  document.querySelector('#back').focus({ preventScroll: true });
  return true;
}

window.addEventListener('hashchange', route);
if (performance.getEntriesByType('navigation')[0]?.type === 'reload' && /^#studio\//.test(location.hash))
  history.replaceState(null, '', location.pathname + location.search + '#studio');
route();

const sky = document.querySelector('#starfield');
const context = sky.getContext('2d');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const trace = document.querySelector('#trace');
const tracePlay = document.querySelector('#trace-play');
const traceExplanation = document.querySelector('#trace-explanation');
const englishTraceSteps = [
  'The client sends a request for data.',
  'The API gateway routes the request to the right service.',
  'The service handles the request and asks the database for the records it needs.',
  'The database returns matching records to the service, which can now answer the client.',
];
const copySelectors = [
  '.eyebrow', '.hero h1 span', '.hero h1 em', '.intro',
  'figcaption span:first-child', '.signal', '#trace-next', '.preview > a', '#guide-title',
  '.cards article:nth-child(1) h3', '.cards article:nth-child(1) p', '.cards article:nth-child(1) a',
  '.cards article:nth-child(2) h3', '.cards article:nth-child(2) p', '.cards article:nth-child(2) a',
  '.cards article:nth-child(3) h3', '.cards article:nth-child(3) p', '.cards article:nth-child(3) a',
];
const copyElements = copySelectors.map(selector => document.querySelector(selector));
const overviewCopy = {
  en: {
    page: copyElements.map(element => element.textContent),
    description: document.querySelector('meta[name="description"]').content,
    image: trace.getAttribute('aria-label'),
    controls: ['Pause trace', 'Play trace'],
    steps: englishTraceSteps,
    nodes: presets.architecture.labels,
  },
  de: {
    page: [
      'DIAGRAMMSTUDIO', 'Sieh, wie deine', 'Systeme funktionieren.',
      'Verfolge eine API-Anfrage, entwirre eine Freigabeschleife oder skizziere dein eigenes System. Erstelle und bearbeite das ganze Diagramm im Browser.',
      'Verfolge eine Anfrage', 'Architektur-Sandbox', 'Nächster Schritt →', 'Diese Architektur im Studio öffnen →', 'Von der Skizze zur Systemübersicht',
      'So funktioniert die Wegführung', 'Formen sind Knoten und Verbindungen sind Kanten. Eine rechtwinklige Kante folgt ihren Endpunkten, wenn du einen Knoten verschiebst. Zieh das Gateway nach unten und probier es aus.', 'Den Anfrageweg erkunden →',
      'Verfolge die Entscheidungen', 'Verwende eine Raute für eine Frage und gib jeder Antwort einen eigenen Pfad. Verschiebe einen Zweig und ändere seine Beschriftung.', 'Den Freigabeablauf ausprobieren →',
      'Platz zum Zeichnen', 'Zoome über die Werkzeugleiste, wähle eine Form für die Formatoptionen oder blende die Seitenleiste aus. Speichere eine Kopie im Browser.', 'Mit einer leeren Zeichenfläche beginnen →',
    ],
    description: 'Erstelle Diagramme für Systeme, Abläufe und Entscheidungen in AdigunDrawSheet.',
    image: 'Anfrageweg vom Client über das API-Gateway und den Dienst zur Datenbank',
    controls: ['Ablauf pausieren', 'Ablauf abspielen'],
    steps: ['Der Client fragt Daten an.', 'Das API-Gateway leitet die Anfrage an den zuständigen Dienst weiter.', 'Der Dienst verarbeitet die Anfrage und fragt die nötigen Datensätze ab.', 'Die Datenbank liefert passende Datensätze, sodass der Dienst dem Client antworten kann.'],
    nodes: ['Client', 'API-Gateway', 'Dienst', 'Datenbank'],
  },
  yo: {
    page: [
      'ILÉ IṢẸ́ ÀWÒRÁN', 'Wo bí', 'àwọn ètò rẹ ṣe ń ṣiṣẹ́.',
      'Tẹ̀lé ìbéèrè kan nípasẹ̀ API, ṣàlàyé ìlànà ìfọwọ́sí, tàbí ya àwòrán ètò tirẹ. Ṣẹ̀dá àwòrán náà kí o sì ṣàtúnṣe rẹ nínú aṣàwákiri rẹ.',
      'Tẹ̀lé ìbéèrè kan', 'Ààyè ìdánwò ètò', 'Ìgbésẹ̀ tó kàn →', 'Ṣí àwòrán ètò yìí ní ilé iṣẹ́ →', 'Láti àwòrán àkọ́kọ́ sí àwòrán ètò',
      'Wo bí ìsopọ̀ ṣe ń ṣiṣẹ́', 'Àwọn àpẹrẹ ni àwọn kókó. Àwọn ìlà ló so wọ́n pọ̀. Ìlà onígun ọ̀tún máa ń tẹ̀lé ibi tí ó so mọ́ bí o bá gbé àpẹrẹ kan. Fa ẹnu-ọ̀nà API sí ìsàlẹ̀ láti dán an wò.', 'Ṣàyẹ̀wò ipa ọ̀nà ìbéèrè →',
      'Tẹ̀lé àwọn ìpinnu', 'Lo àpẹrẹ dáyámọ́ńdì fún ìbéèrè kí o sì fún ìdáhùn kọ̀ọ̀kan ní ipa ọ̀nà tirẹ. Gbé ẹ̀ka kan kí o sì yí àkọlé rẹ̀ padà.', 'Dán ìlànà àyẹ̀wò wò →',
      'Ṣe ààyè fún yíya', 'Lo ọ̀pá irinṣẹ́ láti sún mọ́ àwòrán, yan àpẹrẹ fún àṣàyàn ìgúnrégé, tàbí fi àtòjọ ẹ̀gbẹ́ pamọ́. Lo ìfipamọ́ láti pa ẹ̀dà mọ́ nínú aṣàwákiri.', 'Bẹ̀rẹ̀ pẹ̀lú ààyè òfìfo →',
    ],
    description: 'Ya àwòrán àwọn ètò, ìlànà iṣẹ́ àti ìpinnu nínú AdigunDrawSheet.',
    image: 'Ipa ọ̀nà ìbéèrè láti ọ̀dọ̀ oníbàárà, nípasẹ̀ ẹnu-ọ̀nà API àti iṣẹ́, sí ibi ìpamọ́ dátà',
    controls: ['Dá ìtẹ̀lé dúró', 'Tẹ̀síwájú'],
    steps: ['Oníbàárà fi ìbéèrè ránṣẹ́ fún dátà.', 'Ẹnu-ọ̀nà API fi ìbéèrè ránṣẹ́ sí iṣẹ́ tó yẹ.', 'Iṣẹ́ náà ṣe ìbéèrè náà ó sì béèrè fún àkọsílẹ̀ tó nílò.', 'Ibi ìpamọ́ dátà dá àwọn àkọsílẹ̀ tó bá mu padà kí iṣẹ́ náà lè dá oníbàárà lóhùn.'],
    nodes: ['Oníbàárà', 'Ẹnu-ọ̀nà API', 'Iṣẹ́', 'Ìpamọ́ dátà'],
  },
  pcm: {
    page: [
      'DIAGRAM STUDIO', 'See how', 'your systems dey work.',
      'Follow one request through API, see where approval dey loop, or sketch your own system. You fit build and edit the whole diagram for your browser.',
      'Follow one request', 'Place to try architecture', 'Next step →', 'Open this architecture for Studio →', 'From rough sketch to system map',
      'See how connections dey move', 'Shapes na nodes and the lines wey join dem na edges. One right-angle edge go follow the shapes wey e join when you move one. Drag the gateway go down try am.', 'Follow the request path →',
      'Follow the decisions', 'Use diamond for question and give each answer im own path. Move one branch and change wetin you write for am to see wetin happen.', 'Try the review workflow →',
      'Make space to draw', 'Use the toolbar take zoom, select shape to see Format controls, or hide the sidebar to get more space. Use Save to keep one copy for your browser.', 'Start with blank canvas →',
    ],
    description: 'Draw maps for systems, workflows and decisions inside AdigunDrawSheet.',
    image: 'Request path from client through API gateway and service reach database',
    controls: ['Pause the trace', 'Play the trace'],
    steps: ['The client send request for data.', 'The API gateway send the request go the correct service.', 'The service handle the request and ask the database for the records wey e need.', 'The database return records wey match so the service fit answer the client.'],
    nodes: ['Client', 'API gateway', 'Service', 'Database'],
  },
};
const traceNodes = presets.architecture.labels.map((label, index) => {
  const x = 74 + index * 137;
  const outline = index === 3
    ? '<path d="M-54 9v49c0 17 108 17 108 0V9Z"/><ellipse cy="9" rx="54" ry="9"/>'
    : '<rect x="-54" width="108" height="67" rx="9"/>';
  return '<g class="trace-node" transform="translate(' + x + ' 78)">' + outline +
    '<text y="41">' + label + '</text></g>';
});
const traceEdges = presets.architecture.links.map(([from, to]) =>
  '<path class="trace-edge" d="M' + (133 + from * 137) + ' 112H' +
  (13 + to * 137) + 'l-5 -4m5 4l-5 4"/>');
trace.innerHTML = traceEdges.join('') + traceNodes.join('');
const traceNodeElements = trace.querySelectorAll('.trace-node');
const traceEdgeElements = trace.querySelectorAll('.trace-edge');
let traceStep = 0;
let tracePlaying = !reducedMotion.matches;
let traceTimer;

let currentCopy;

function updateOverviewCopy() {
  const locale = getOverviewLocale();
  currentCopy = overviewCopy[locale];
  document.title = 'AdigunDrawSheet · ' + navigationLabels[locale][0];
  document.querySelector('meta[name="description"]').content = currentCopy.description;
  copyElements.forEach((element, index) => { element.textContent = currentCopy.page[index]; });
  trace.setAttribute('aria-label', currentCopy.image);
  traceNodeElements.forEach((node, index) => { node.querySelector('text').textContent = currentCopy.nodes[index]; });
  document.querySelector('#trace-announcement').textContent = '';
  showTraceStep();
  scheduleTrace();
}

function showTraceStep(announce = false) {
  traceNodeElements.forEach((node, index) => node.classList.toggle('active', index === traceStep));
  traceEdgeElements.forEach((edge, index) => edge.classList.toggle('active', index + 1 === traceStep));
  traceExplanation.textContent = currentCopy.steps[traceStep];
  if (announce) document.querySelector('#trace-announcement').textContent = currentCopy.steps[traceStep];
}

function scheduleTrace() {
  clearInterval(traceTimer);
  tracePlay.textContent = currentCopy.controls[tracePlaying ? 0 : 1];
  if (!tracePlaying || overview.hidden || document.hidden) return;
  traceTimer = setInterval(() => {
    traceStep = (traceStep + 1) % currentCopy.steps.length;
    showTraceStep();
  }, 3600);
}

tracePlay.addEventListener('click', () => {
  tracePlaying = !tracePlaying;
  scheduleTrace();
});
document.querySelector('#trace-next').addEventListener('click', () => {
  tracePlaying = false;
  traceStep = (traceStep + 1) % currentCopy.steps.length;
  showTraceStep(true);
  scheduleTrace();
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) tracePlaying = false;
  scheduleTrace();
});
document.addEventListener('visibilitychange', scheduleTrace);
window.addEventListener('hashchange', scheduleTrace);
updateNavigation();
updateOverviewCopy();
updateStudioAppearance();
window.addEventListener('storage',event=>{
 if(event.storageArea!==localStorage)return;
 if(event.key===localePreference||event.key===null){updateNavigation();updateOverviewCopy();}
 if(event.key===appearancePreference||event.key===null)updateStudioAppearance();
});
if (context) {
  const stars = Array.from({ length: 100 }, () => [Math.random(), Math.random(), Math.random()]);
  function paint(time) {
    if (!overview.hidden) {
      const width = overview.clientWidth;
      const height = overview.clientHeight;
      if (sky.width !== width || sky.height !== height) { sky.width = width; sky.height = height; }
      context.clearRect(0, 0, width, height);
      for (const [x, y, intensity] of stars) {
        const opacity = reducedMotion.matches ? .35 : .26 + Math.sin(time / 1400 + intensity * 18) * .18;
        context.fillStyle = 'rgba(173,218,255,' + opacity + ')';
        context.fillRect(x * width, y * height, intensity > .85 ? 2 : 1, intensity > .85 ? 2 : 1);
      }
    }
    if (!reducedMotion.matches) requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);
  reducedMotion.addEventListener('change', () => requestAnimationFrame(paint));
  window.addEventListener('resize', () => { if (reducedMotion.matches) paint(0); });
}

document.querySelector('#back').addEventListener('click', event => {
  event.preventDefault();
  history.pushState(null, '', location.pathname + location.search);
  if (!route()) return;
  window.dispatchEvent(new HashChangeEvent('hashchange'));
  scheduleTrace();
  document.querySelector('#hb-company-header .hb-studio-link')?.focus({ preventScroll: true });
});

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('reveal-pending');
      observer.unobserve(entry.target);
    }
  }, { threshold: .16 });
  for (const card of document.querySelectorAll('.guide article')) {
    if (card.getBoundingClientRect().top < innerHeight) continue;
    card.classList.add('reveal-pending');
    card.addEventListener('focusin', () => card.classList.remove('reveal-pending'), { once: true });
    observer.observe(card);
  }
}

window.addEventListener('drawsheet-preferences',()=>{updateNavigation();updateOverviewCopy();updateStudioAppearance();});
document.querySelector('#guide-open').onclick=()=>document.querySelector('#drawing-guide').showModal();
document.querySelector('#guide-close').onclick=()=>document.querySelector('#drawing-guide').close();
document.querySelector('#drawing-guide').addEventListener('click',e=>{if(e.target.closest('a'))document.querySelector('#drawing-guide').close();});
