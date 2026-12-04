import { images, sourceChoices, getSteps, warningStep, focusFrame } from './guide-data.mjs';

function mountGuide(root) {
const $ = selector => root.querySelector(selector);
const state = { mode: '3d', step: 0, control: 0, source: null, focused: true, zoomWarning: false };
const steps = () => getSteps(state.mode, state.source);
const activeStep = () => steps()[state.step];
const viewerStep = () => state.zoomWarning ? warningStep : activeStep();
const pressed = value => String(Boolean(value));
const helpLibrary = $('#beg-help-library');
const helpSlot = $('#beg-step-help');
const helpTopics = new Map([...root.querySelectorAll('[data-help-topic]')].map(topic => [topic.dataset.helpTopic, topic]));
helpLibrary.hidden = true;

function renderCopy(element, value) {
  const parts = value.split('**');
  if (parts.length === 1 || parts.length % 2 === 0) { element.textContent = value; return; }
  element.replaceChildren(...parts.map((part, index) => {
    if (index % 2 === 0) return document.createTextNode(part);
    const label = document.createElement('strong'); label.textContent = part; return label;
  }));
}

function renderHelp(step) {
  for (const topic of helpTopics.values()) helpLibrary.append(topic);
  for (const key of step.helpTopics || []) {
    const topic = helpTopics.get(key);
    if (topic) helpSlot.append(topic);
  }
  helpSlot.hidden = helpSlot.children.length === 0;
}

function imageUrl(image) {
  return (image.base === 'docs' ? root.dataset.docImages : root.dataset.tourImages) + image.file;
}

function createPreview(imageKey, rect, alt = '') {
  const art = document.createElement('span'); art.className = 'beg-source-art';
  if (!alt) art.setAttribute('aria-hidden', 'true');
  const picture = document.createElement('img');
  const image = images[imageKey];
  const [x, y, width, height] = rect;
  picture.src = imageUrl(image); picture.alt = alt; picture.draggable = false;
  picture.width = image.width; picture.height = image.height;
  Object.assign(picture.style, { width: `${image.width / width * 100}%`, left: `${-x / width * 100}%`, top: `${-y / height * 100}%` });
  art.style.aspectRatio = `${width} / ${height}`;
  art.append(picture);
  return art;
}

function renderExportExample(container, example) {
  container.replaceChildren(); container.hidden = !example;
  if (!example) return;
  const image = images[example.image];
  const heading = document.createElement('h3');
  heading.id = 'beg-export-example-title'; heading.textContent = '3D Block Model Example';
  const figure = document.createElement('figure'); figure.className = 'beg-screen-card';
  const link = document.createElement('a'); link.className = 'beg-result-link';
  link.href = imageUrl(image); link.target = '_blank'; link.rel = 'noopener';
  link.setAttribute('aria-label', 'View the full block model screenshot (opens in a new tab)');
  const enlarge = document.createElement('span'); enlarge.className = 'beg-result-enlarge'; enlarge.textContent = 'View full screenshot ↗';
  link.append(createPreview(example.image, example.rect, image.caption), enlarge);
  const caption = document.createElement('figcaption'); caption.className = 'beg-result-caption'; caption.textContent = example.description;
  figure.append(link, caption); container.append(heading, figure);
}

function renderSourceChoices(container) {
  const heading = document.createElement('h3');
  heading.id = 'beg-source-title'; heading.textContent = 'Choose your starting data';
  const hint = document.createElement('p');
  hint.className = 'beg-source-hint'; hint.textContent = 'Choose the data you have. Each card opens its setup and export instructions.';
  const cards = document.createElement('div'); cards.className = 'beg-source-cards';
  cards.setAttribute('role', 'group'); cards.setAttribute('aria-labelledby', heading.id);
  for (const choice of sourceChoices) {
    const selected = choice.source === state.source;
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'beg-source-card'; button.dataset.source = choice.source;
    button.setAttribute('aria-pressed', pressed(selected));
    const preview = document.createElement('span'); preview.className = 'beg-source-preview';
    const art = createPreview(choice.image, choice.rect);
    const [, , width, height] = choice.rect;
    art.style.width = `${Math.min(100, width / height / (8 / 5) * 100)}%`;
    preview.append(art);
    const body = document.createElement('span'); body.className = 'beg-source-body';
    const title = document.createElement('strong'); title.className = 'beg-source-name'; title.textContent = choice.title;
    const description = document.createElement('span'); description.className = 'beg-source-description'; description.textContent = choice.description;
    const badge = document.createElement('span'); badge.className = 'beg-source-badge'; badge.textContent = selected ? '✓ Selected' : 'Choose workflow →';
    body.append(title, description, badge); button.append(preview, body); cards.append(button);
  }
  container.append(heading, hint, cards);
}

function renderStage(stage, step, imageKey, zoom = false, warning = false, indices = null) {
  const active = zoom ? step.controls[state.control] : null;
  const image = images[imageKey];
  let rect = active?.rect || [0, 0, image.width, image.height];
  if (indices) {
    const rects = indices.map(index => step.controls[index].rect);
    const left = Math.min(...rects.map(rect => rect[0]));
    const top = Math.min(...rects.map(rect => rect[1]));
    rect = [left, top, Math.max(...rects.map(rect => rect[0] + rect[2])) - left,
      Math.max(...rects.map(rect => rect[1] + rect[3])) - top];
  }
  const frame = focusFrame(image, rect, indices !== null || (zoom && state.focused));
  stage.replaceChildren();
  stage.style.aspectRatio = `${frame.width} / ${frame.height}`;
  const picture = document.createElement('img');
  picture.src = imageUrl(image);
  picture.alt = image.caption;
  picture.width = image.width;
  picture.height = image.height;
  picture.draggable = false;
  Object.assign(picture.style, {
    width: `${image.width / frame.width * 100}%`,
    left: `${-frame.x / frame.width * 100}%`,
    top: `${-frame.y / frame.height * 100}%`
  });
  stage.append(picture);
  step.controls.forEach((control, index) => {
    if (indices && !indices.includes(index)) return;
    if (control.image !== imageKey) return;
    const [x, y, width, height] = control.rect;
    if (x + width < frame.x || y + height < frame.y || x > frame.x + frame.width || y > frame.y + frame.height) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'beg-hotspot';
    if (zoom) {
      button.dataset.control = index;
      button.setAttribute('aria-pressed', pressed(index === state.control));
    } else {
      button.dataset.enlarge = index;
      button.dataset.context = warning ? 'warning' : 'step';
    }
    button.setAttribute('aria-label', `Enlarge ${index + 1}. ${control.label}`);
    Object.assign(button.style, {
      left: `${(x - frame.x) / frame.width * 100}%`,
      top: `${(y - frame.y) / frame.height * 100}%`,
      width: `${width / frame.width * 100}%`,
      height: `${height / frame.height * 100}%`
    });
    const marker = document.createElement('span');
    marker.className = 'beg-marker';
    if (control.markerSide) marker.dataset.side = control.markerSide;
    marker.textContent = index + 1;
    marker.setAttribute('aria-hidden', 'true');
    button.append(marker);
    stage.append(button);
  });
}

function renderPairs(container, step, warning = false) {
  container.replaceChildren();
  const groups = [];
  step.controls.forEach((control, index) => {
    const last = groups[groups.length - 1];
    if (last?.image === control.image && last.indices.length < 2) last.indices.push(index);
    else groups.push({ image: control.image, indices: [index] });
  });
  for (const group of groups) {
    const imageKey = group.image;
    const image = images[imageKey];
    const pair = document.createElement('section'); pair.className = 'beg-step-pair';
    const instructions = document.createElement('ol'); instructions.className = 'beg-instruction-list';
    instructions.setAttribute('start', group.indices[0] + 1);
    for (const index of group.indices) {
      const control = step.controls[index];
      const item = document.createElement('li'); item.dataset.instruction = index;
      const title = document.createElement('strong'); title.textContent = control.label;
      const description = document.createElement('p'); renderCopy(description, control.description);
      item.append(title, description); instructions.append(item);
    }
    const figure = document.createElement('figure'); figure.className = 'beg-screen-card';
    const heading = document.createElement('figcaption'); heading.className = 'beg-shot-caption';
    const caption = document.createElement('span'); caption.textContent = image.caption;
    const enlarge = document.createElement('button'); enlarge.type = 'button';
    enlarge.textContent = 'Enlarge ↗'; enlarge.dataset.enlarge = group.indices[0];
    enlarge.dataset.context = warning ? 'warning' : 'step';
    heading.append(caption, enlarge); figure.append(heading);
    if (image.note) {
      const note = document.createElement('p'); note.className = 'beg-capture-note'; note.textContent = image.note; figure.append(note);
    }
    const stage = document.createElement('div'); stage.className = 'beg-stage';
    stage.setAttribute('role', 'group'); stage.setAttribute('aria-label', image.caption);
    renderStage(stage, step, imageKey, false, warning, group.indices);
    figure.append(stage); pair.append(instructions, figure); container.append(pair);
  }
}

function renderViewer() {
  if (!$('#beg-image-dialog').open) return;
  const step = viewerStep();
  const control = step.controls[state.control];
  const image = images[control.image];
  $('#beg-zoom-title').textContent = `${state.control + 1}. ${control.label}`;
  renderCopy($('#beg-zoom-description'), control.description + (image.note ? ' ' + image.note : ''));
  root.querySelectorAll('[data-view]').forEach(button => button.setAttribute('aria-pressed', pressed((button.dataset.view === 'focus') === state.focused)));
  renderStage($('#beg-zoom-stage'), step, control.image, true);
}

function render() {
  root.querySelectorAll('[data-mode]').forEach(button => button.setAttribute('aria-pressed', pressed(button.dataset.mode === state.mode)));
  const sources = $('#beg-source-options');
  sources.hidden = state.mode !== '3d';
  sources.replaceChildren();
  if (state.mode === '3d') renderSourceChoices(sources);
  const content = $('#beg-step-content');
  content.hidden = state.mode === '3d' && !state.source;
  if (content.hidden) { renderHelp({}); return; }
  const list = steps();
  const step = activeStep();
  const navigation = $('.beg-steps');
  navigation.replaceChildren();
  list.forEach((entry, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.step = index;
    if (index === state.step) button.setAttribute('aria-current', 'step');
    const number = document.createElement('span');
    number.className = 'beg-step-number'; number.textContent = index + 1;
    button.append(number, document.createTextNode(entry.label));
    navigation.append(button);
  });
  $('#beg-step-number').textContent = `Step ${state.step + 1} of ${list.length}`;
  $('#beg-step-title').textContent = step.title;
  renderCopy($('#beg-instructions'), step.intro);
  renderPairs($('#beg-step-pairs'), step);
  renderHelp(step);
  $('#beg-check').replaceChildren();
  const checkTitle = document.createElement('strong'); checkTitle.textContent = 'Before continuing: ';
  $('#beg-check').append(checkTitle, document.createTextNode(step.check));
  const warning = $('#beg-warning-details'); warning.hidden = !step.showWarning; warning.open = false;
  if (step.showWarning) {
    renderPairs($('#beg-warning-pairs'), warningStep, true);
  } else {
    $('#beg-warning-pairs').replaceChildren();
  }
  renderExportExample($('#beg-export-example'), step.example);
  $('#beg-back').disabled = state.step === 0;
  $('#beg-next').textContent = state.step === list.length - 1 ? 'Start again ↺' : 'Next step →';
  $('#beg-progress').textContent = `${state.step + 1} / ${list.length}`;
}

function go(index) {
  state.step = index; state.control = 0; state.zoomWarning = false; state.focused = true;
  render(); $('#beg-step-title').focus();
}

let lastZoomTrigger;
root.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || !root.contains(button)) return;
  if (button.dataset.mode) { state.mode = button.dataset.mode; go(0); }
  else if (button.dataset.step !== undefined) go(Number(button.dataset.step));
  else if (button.dataset.source) {
    state.source = button.dataset.source;
    go(0);
  }
  else if (button.dataset.control !== undefined) {
    state.control = Number(button.dataset.control); renderViewer();
    $(`#beg-zoom-stage [data-control="${state.control}"]`)?.focus({ preventScroll: true });
  }
  else if (button.dataset.view) { state.focused = button.dataset.view === 'focus'; renderViewer(); }
  else if (button.id === 'beg-back') go(Math.max(0, state.step - 1));
  else if (button.id === 'beg-next') go((state.step + 1) % steps().length);
  else if (button.dataset.enlarge !== undefined) {
    state.control = Number(button.dataset.enlarge); state.zoomWarning = button.dataset.context === 'warning'; state.focused = true;
    lastZoomTrigger = button;
    $('#beg-image-dialog').showModal();
    renderViewer();
  } else if (button.id === 'beg-close-image') $('#beg-image-dialog').close();
});
$('#beg-image-dialog').addEventListener('close', () => { if (lastZoomTrigger?.isConnected) lastZoomTrigger.focus({ preventScroll: true }); });
function followLegacyAnchor() {
  const destinations = {
    'export-3d-sector-model': ['3d', 0],
    'export-2d-section-grid': ['2d', 0],
    'block-model-sectors': ['3d', 1],
    'block-grid-settings': ['3d', 3],
    'review-the-preview-and-angle-coverage': ['3d', 4],
    'choose-output-files-and-export': ['3d', 5],
    'block-model-grid-reference': ['3d', 3, 'origin-3d'],
    'd-origin-and-ground-model-coordinates': ['3d', 3, 'origin-3d'],
    'd-origin-and-cross-section-coordinates': ['2d', 2, 'origin-2d'],
    'block-model-boundary-drawing': ['3d', 1, 'drawing', 'plan'],
    'block-model-object-types': ['3d', 1, 'object-types'],
    'block-model-section-suitability': ['3d', 2, 'suitability'],
    'beo-sector-title': ['3d', 2, 'suitability'],
    'block-model-sector-boundaries': ['3d', 2, 'boundaries'],
    'block-model-csv-columns-3d': ['3d', 5, 'csv-3d'],
    'block-model-csv-columns-2d': ['2d', 3, 'csv-2d'],
    'block-model-additional-files': ['3d', 5, 'files']
  };
  const id = window.location.hash.slice(1);
  const destination = destinations[id];
  if (!destination) return false;
  [state.mode, state.step] = destination;
  if (destination[3]) state.source = destination[3];
  if (state.mode === '3d' && state.step > 0) state.source ||= 'rocks';
  state.control = 0; state.zoomWarning = false; state.focused = true;
  render();
  const topic = helpTopics.get(destination[2]);
  if (topic) {
    topic.open = true;
    topic.scrollIntoView?.({ block: 'start' });
    topic.querySelector('summary')?.focus({ preventScroll: true });
  } else if (state.step > 0) {
    const anchor = root.querySelector(`#${id}`);
    if (anchor) $('#beg-step-title').before(anchor);
  }
  return true;
}
window.addEventListener('hashchange', followLegacyAnchor);
if (!followLegacyAnchor()) render();
return () => window.removeEventListener('hashchange', followLegacyAnchor);
}

let activeRoot;
let dispose = () => {};
export function initializeBlockExportGuide() {
  const root = document.getElementById('block-export-guide');
  if (root === activeRoot) return;
  dispose(); activeRoot = root;
  dispose = root ? mountGuide(root) : () => {};
}

initializeBlockExportGuide();
if (typeof window.require === 'function') {
  window.require(['gitbook'], function (gitbook) {
    gitbook.events.bind('page.change', initializeBlockExportGuide);
  });
}
