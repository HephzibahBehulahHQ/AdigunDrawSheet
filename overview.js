const overview = document.querySelector('#overview');
const studio = document.querySelector('#studio');
const frames = document.querySelector('#frames');
const direct = document.querySelector('#direct');
const openFrames = new Map();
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
  const url = new URL('workspace/', location.href);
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
  overview.hidden = Boolean(match);
  studio.hidden = !match;
  document.body.classList.toggle('studio-open', Boolean(match));
  if (!match) return;
  const key = match[1] || 'blank';
  const url = workspaceUrl(key);
  if (!openFrames.has(key)) {
    const frame = document.createElement('iframe');
    frame.title = Object.hasOwn(presets, key) ? presets[key].title + ' diagram' : 'AdigunDrawSheet editor';
    frame.src = url.href;
    openFrames.set(key, frame);
    frames.append(frame);
  }
  for (const [id, frame] of openFrames) frame.hidden = id !== key;
  direct.href = url.href;
  document.querySelector('#back').focus({ preventScroll: true });
}

window.addEventListener('hashchange', route);
route();

const sky = document.querySelector('#starfield');
const context = sky.getContext('2d');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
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
  route();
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
