import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';

class Element {
  constructor(tagName) {
    this.tagName = tagName; this.children = []; this.dataset = {}; this.style = {};
    this.attributes = {}; this.listeners = {}; this.hidden = false; this.className = '';
  }
  append(...nodes) {
    for (const node of nodes) {
      const previousIndex = node.parent?.children.indexOf(node) ?? -1;
      if (previousIndex >= 0) node.parent.children.splice(previousIndex, 1);
      node.parent = this; this.children.push(node);
    }
  }
  replaceChildren(...nodes) { this.children = []; this.append(...nodes); }
  before(node) {
    node.parent.children.splice(node.parent.children.indexOf(node), 1);
    const index = this.parent.children.indexOf(this);
    node.parent = this.parent; this.parent.children.splice(index, 0, node);
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  matches(selector) {
    if (selector.startsWith('#')) return this.id === selector.slice(1);
    if (selector.startsWith('.')) return this.className.split(' ').includes(selector.slice(1));
    const attr = selector.match(/^\[data-([\w-]+)(?:="([^"]*)")?\]$/);
    if (attr) {
      const key = attr[1].replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      return this.dataset[key] !== undefined && (attr[2] === undefined || String(this.dataset[key]) === attr[2]);
    }
    return this.tagName === selector;
  }
  querySelectorAll(selector) {
    return this.children.flatMap(node => [...(node.matches(selector) ? [node] : []), ...node.querySelectorAll(selector)]);
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  contains(node) { return node === this || this.children.some(child => child.contains(node)); }
  closest(selector) { return this.matches(selector) ? this : this.parent?.closest(selector); }
  addEventListener(name, fn) { (this.listeners[name] ||= []).push(fn); }
  emit(name, event) { for (const fn of this.listeners[name] || []) fn(event); }
  focus() { this.focused = true; }
  get value() { return this._value || ''; }
  set value(value) { this._value = String(value); }
  showModal() { this.open = true; }
  close() { this.open = false; this.emit('close'); }
}

export function createGuideSession({ markup, controller, data, rootId, hash = '', hasGuide = true }) {
  const hashes = new Set(); const pages = [];
  function createRoot() {
    const root = new Element('div'); root.id = rootId;
    root.dataset = { docImages: '/manual/assets/docs_images/', tourImages: '/manual/assets/block-model-export/screenshots/', guideImages: '/manual/assets/alm2-guide/screenshots/' };
    for (const match of markup.matchAll(/<([a-z][a-z0-9]*)\b([^>]*)>/g)) {
      const attributes = match[2];
      const id = attributes.match(/\bid="([^"]+)"/)?.[1];
      const className = attributes.match(/\bclass="([^"]+)"/)?.[1] || '';
      if (id === rootId || !(id || /data-/.test(attributes) || /beg-steps|ag-content/.test(className))) continue;
      const node = new Element(match[1]); node.id = id; node.className = className;
      for (const attr of attributes.matchAll(/data-([\w-]+)="([^"]*)"/g)) {
        const key = attr[1].replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
        node.dataset[key] = attr[2];
      }
      root.append(node);
    }
    return root;
  }
  const document = {
    root: hasGuide ? createRoot() : null,
    getElementById(id) { return this.root?.id === id ? this.root : this.root?.querySelector(`#${id}`) || null; },
    createElement(tag) { return new Element(tag); },
    createTextNode(text) { const node = new Element('#text'); node.textContent = text; return node; }
  };
  const window = {
    location: { hash },
    addEventListener(name, fn) { if (name === 'hashchange') hashes.add(fn); },
    removeEventListener(name, fn) { if (name === 'hashchange') hashes.delete(fn); },
    require(names, fn) { fn({ events: { bind(name, callback) { pages.push(callback); } } }); }
  };
  const script = controller.replace(/^import .*;\r?\n/gm, '').replace(/export function /g, 'function ');
  runInNewContext(script, { ...data, document, window });
  return {
    document, window, hashes, createRoot,
    pageChange() { pages.forEach(fn => fn()); },
    click(selector) {
      const button = document.root.querySelector(selector); assert.ok(button, selector);
      document.root.emit('click', { target: button });
    }
  };
}
