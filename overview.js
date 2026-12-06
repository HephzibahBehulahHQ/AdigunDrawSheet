const overview = document.querySelector('#overview');
const studio = document.querySelector('#studio');
const frames = document.querySelector('#frames');
const direct = document.querySelector('#direct');
let activeFrame = null;
let displayedHash = null;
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
  const url = new URL('workspace/?v=f002eb6566f0', location.href);
  if (!Object.hasOwn(presets, key)) return url;
  const preset = presets[key];
  const nodes = preset.labels.map((name, index) => {
    const [x, y] = preset.positions[index];
    const kind = preset.kinds[index];
    const [width, height] = kind === 'Diamond' ? [100, 90] : kind === 'Cylinder' ? [86, 94] : [145, 70];
    return { name, kind, x, y, width, height, fill: '#163a32', nodeId: 'shape-' + (index + 1) };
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
  if (activeFrame?.contentDocument?.querySelector('#save:not([hidden])') &&
      !window.confirm('Leave this diagram and discard unsaved changes? Use Save to keep a copy.')) {
    history.replaceState(null, '', location.pathname + location.search + displayedHash);
    return false;
  }
  activeFrame?.remove();
  activeFrame = null;
  overview.hidden = Boolean(match);
  studio.hidden = !match;
  document.body.classList.toggle('studio-open', Boolean(match));
  displayedHash = match ? '#studio' : '';
  if (!match) return true;
  const key = match[1];
  if (key) history.replaceState(null, '', location.pathname + location.search + displayedHash);
  const frame = document.createElement('iframe');
  frame.title = Object.hasOwn(presets, key) ? presets[key].title + ' diagram' : 'AdigunDrawSheet editor';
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
const traceSteps = [
  'The client sends a request for data.',
  'The API gateway routes the request to the right service.',
  'The service handles the request and asks the database for the records it needs.',
  'The database returns matching records to the service, which can now answer the client.',
];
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

function showTraceStep(announce = false) {
  traceNodeElements.forEach((node, index) => node.classList.toggle('active', index === traceStep));
  traceEdgeElements.forEach((edge, index) => edge.classList.toggle('active', index + 1 === traceStep));
  traceExplanation.textContent = traceSteps[traceStep];
  if (announce) document.querySelector('#trace-announcement').textContent = traceSteps[traceStep];
}

function scheduleTrace() {
  clearInterval(traceTimer);
  tracePlay.textContent = tracePlaying ? 'Pause trace' : 'Play trace';
  if (!tracePlaying || overview.hidden || document.hidden) return;
  traceTimer = setInterval(() => {
    traceStep = (traceStep + 1) % traceSteps.length;
    showTraceStep();
  }, 3600);
}

tracePlay.addEventListener('click', () => {
  tracePlaying = !tracePlaying;
  scheduleTrace();
});
document.querySelector('#trace-next').addEventListener('click', () => {
  tracePlaying = false;
  traceStep = (traceStep + 1) % traceSteps.length;
  showTraceStep(true);
  scheduleTrace();
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) tracePlaying = false;
  scheduleTrace();
});
document.addEventListener('visibilitychange', scheduleTrace);
window.addEventListener('hashchange', scheduleTrace);
showTraceStep();
scheduleTrace();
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
  scheduleTrace();
  document.querySelector('.nav .pill').focus({ preventScroll: true });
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
