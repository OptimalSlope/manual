import { images, getSteps, anchorSteps } from './guide-data.mjs';
import { focusFrame } from '../block-model-export/guide-data.mjs';

function mountGuide(root) {
const $ = selector => root.querySelector(selector);
const state = { step: 0, control: 0, focused: true };
const activeStep = () => getSteps()[state.step];
const viewerStep = activeStep;
const pressed = value => String(Boolean(value));
function imageUrl(image) {
  return root.dataset.guideImages + image.file;
}
function renderKey(container, step, imageKey, zoom = false) {
  container.replaceChildren();
  container.hidden = images[imageKey].annotations === false;
  if (container.hidden) return;
  step.controls.forEach((control, index) => {
    if (control.image !== imageKey) return;
    const button = document.createElement('button');
    button.type = 'button';
    if (zoom) {
      button.dataset.control = index;
      button.setAttribute('aria-pressed', pressed(index === state.control));
    } else button.dataset.enlarge = index;
    const number = document.createElement('span');
    number.className = 'cg-key-number'; number.textContent = index + 1;
    button.append(number, document.createTextNode(control.label));
    container.append(button);
  });
}
function renderStage(stage, step, imageKey, zoom = false, warning = false) {
  const active = zoom ? step.controls[state.control] : null;
  const image = images[imageKey];
  const frame = focusFrame(image, active?.rect || [0, 0, image.width, image.height], zoom && state.focused && image.annotations !== false);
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
  if (image.annotations === false) return;
  step.controls.forEach((control, index) => {
    if (control.image !== imageKey) return;
    const [left, top, originalWidth, originalHeight] = control.rect;
    const x = Math.max(0, left - 6), y = Math.max(0, top - 6);
    const width = Math.min(image.width, left + originalWidth + 6) - x;
    const height = Math.min(image.height, top + originalHeight + 6) - y;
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
    button.title = `${index + 1}. ${control.label}`;
    Object.assign(button.style, {
      left: `${(x - frame.x) / frame.width * 100}%`,
      top: `${(y - frame.y) / frame.height * 100}%`,
      width: `${width / frame.width * 100}%`,
      height: `${height / frame.height * 100}%`
    });
    stage.append(button);
  });
}

function renderInstructions(container, step) {
  container.replaceChildren();
  step.controls.forEach(entry => {
    const item = document.createElement('li');
    const title = document.createElement('strong'); title.textContent = entry.label;
    const description = document.createElement('p'); description.textContent = entry.description;
    item.append(title, description); container.append(item);
  });
}

function renderScreenshots(container, step, warning = false) {
  container.replaceChildren();
  for (const imageKey of new Set(step.controls.map(control => control.image))) {
    const image = images[imageKey];
    const figure = document.createElement('figure'); figure.className = 'beg-screen-card';
    const heading = document.createElement('figcaption'); heading.className = 'beg-shot-caption';
    const caption = document.createElement('span'); caption.textContent = image.caption;
    const enlarge = document.createElement('button'); enlarge.type = 'button';
    enlarge.textContent = 'Enlarge ↗'; enlarge.dataset.enlarge = step.controls.findIndex(control => control.image === imageKey);
    enlarge.dataset.context = warning ? 'warning' : 'step';
    heading.append(caption, enlarge); figure.append(heading);
    const key = document.createElement('div'); key.className = 'cg-screenshot-key';
    key.setAttribute('role', 'group'); key.setAttribute('aria-label', 'Screenshot controls');
    renderKey(key, step, imageKey); figure.append(key);
    if (image.note) {
      const note = document.createElement('p'); note.className = 'beg-capture-note'; note.textContent = image.note; figure.append(note);
    }
    const stage = document.createElement('div'); stage.className = 'beg-stage';
    stage.setAttribute('role', 'group'); stage.setAttribute('aria-label', image.caption);
    renderStage(stage, step, imageKey, false, warning);
    figure.append(stage); container.append(figure);
  }
}

function renderViewer() {
  if (!$('#cg-image-dialog').open) return;
  const step = viewerStep();
  const control = step.controls[state.control];
  const image = images[control.image];
  $('#cg-zoom-title').textContent = image.annotations === false ? image.caption : `${state.control + 1}. ${control.label}`;
  $('#cg-zoom-description').textContent = (image.annotations === false ? step.intro : control.description) + (image.note ? ' ' + image.note : '');
  $('#cg-view-tools').hidden = image.annotations === false;
  renderKey($('#cg-zoom-key'), step, control.image, true);
  root.querySelectorAll('[data-view]').forEach(button => button.setAttribute('aria-pressed', pressed((button.dataset.view === 'focus') === state.focused)));
  renderStage($('#cg-zoom-stage'), step, control.image, true);
}

function render() {
  $('.cg-content').hidden = false;
  const steps = getSteps();
  const step = steps[state.step];
  const nav = $('.beg-steps'); nav.replaceChildren();
  steps.forEach((entry, index) => {
    const button = document.createElement('button'); button.type = 'button'; button.dataset.step = index;
    if (index === state.step) button.setAttribute('aria-current', 'step');
    const number = document.createElement('span'); number.className = 'beg-step-number'; number.textContent = index + 1;
    button.append(number, document.createTextNode(entry.label)); nav.append(button);
  });
  $('#cg-step-number').textContent = `Step ${state.step + 1} of ${steps.length}`;
  $('#cg-step-title').textContent = step.title;
  $('#cg-instructions').textContent = step.intro;
  renderInstructions($('#cg-controls'), step);
  renderScreenshots($('#cg-screenshots'), step);
  const checkTitle = document.createElement('strong'); checkTitle.textContent = 'Before continuing: ';
  $('#cg-check').replaceChildren(checkTitle, document.createTextNode(step.check));
  $('#cg-back').disabled = state.step === 0;
  $('#cg-next').textContent = state.step === steps.length - 1 ? 'Start again ↺' : 'Next step →';
  $('#cg-progress').textContent = `${state.step + 1} / ${steps.length}`;
}

function go(step) {
  state.step = step; state.control = 0; state.focused = true;
  render(); $('#cg-step-title').focus();
}

let lastZoomTrigger;
root.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || !root.contains(button)) return;
  if (button.dataset.step !== undefined) go(Number(button.dataset.step));
  else if (button.dataset.control !== undefined) {
    state.control = Number(button.dataset.control); renderViewer();
  } else if (button.dataset.view) {
    state.focused = button.dataset.view === 'focus'; renderViewer();
  } else if (button.id === 'cg-back') go(Math.max(0, state.step - 1));
  else if (button.id === 'cg-next') go((state.step + 1) % getSteps().length);
  else if (button.dataset.enlarge !== undefined) {
    state.control = Number(button.dataset.enlarge); state.focused = true; lastZoomTrigger = button;
    $('#cg-image-dialog').showModal(); renderViewer();
  } else if (button.id === 'cg-close-image') $('#cg-image-dialog').close();
});
$('#cg-image-dialog').addEventListener('close', () => { if (lastZoomTrigger?.isConnected) lastZoomTrigger.focus({ preventScroll: true }); });

function followAnchor() {
  const id = window.location.hash.slice(1);
  const destination = anchorSteps[id];
  if (!destination) return false;
  state.step = destination.step;
  state.control = 0; state.focused = true; render();
  $('#cg-step-title').before(root.querySelector(`#${id}`));
  return true;
}
window.addEventListener('hashchange', followAnchor);
if (!followAnchor()) render();
return () => window.removeEventListener('hashchange', followAnchor);
}

let activeRoot;
let dispose = () => {};
export function initializeCniGuide() {
  const root = document.getElementById('cni-guide');
  if (root === activeRoot) return;
  dispose(); activeRoot = root;
  dispose = root ? mountGuide(root) : () => {};
}
initializeCniGuide();
if (typeof window.require === 'function') {
  window.require(['gitbook'], function (gitbook) {
    gitbook.events.bind('page.change', initializeCniGuide);
  });
}
