import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

const source = readFileSync("src/useDemoRelay.ts", "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;

function harness({ supported = true } = {}) {
  const effects = [], states = [], observers = [], resizes = [], listeners = new Map();
  const header = { getBoundingClientRect: () => ({ height: 102 }) };
  const hero = {};
  const window = {
    getComputedStyle: () => ({ top: "12px" }),
    addEventListener: (name, fn) => listeners.set(name, fn),
    removeEventListener: (name, fn) => { if (listeners.get(name) === fn) listeners.delete(name); },
    ResizeObserver: class {
      constructor(callback) { this.callback = callback; resizes.push(this); }
      observe(target) { this.target = target; }
      disconnect() { this.disconnected = true; }
    },
  };
  if (supported) window.IntersectionObserver = class {
    constructor(callback, options) { this.callback = callback; this.options = options; observers.push(this); }
    observe(target) { this.target = target; }
    disconnect() { this.disconnected = true; }
  };
  const exports = {};
  vm.runInNewContext(compiled, { exports, window, require: () => ({
    useState: initial => { states.push(initial); return [initial, next => states.push(next)]; },
    useEffect: effect => effects.push(effect),
  }) });
  exports.useDemoRelay({ current: hero }, { current: header });
  const cleanup = effects[0]();
  return { states, observers, resizes, listeners, cleanup, hero, header };
}

test("Le relais réserve sa place mais n'est pas affiché avant la mesure initiale", () => {
  const h = harness();
  assert.equal(h.states[0], false);
  assert.equal(h.observers[0].target, h.hero);
  assert.equal(h.observers[0].options.rootMargin, "-114px 0px 0px 0px");
  assert.deepEqual([...h.observers[0].options.threshold], [0, .5, 1]);
  h.cleanup();
});

test("Le relais apparaît hors écran ou sous le bandeau et disparaît au retour du bouton principal", () => {
  const h = harness(), emit = entry => h.observers.at(-1).callback([entry]);
  emit({ isIntersecting: true, intersectionRatio: 1 });
  assert.equal(h.states.at(-1), false);
  emit({ isIntersecting: false, intersectionRatio: 0 });
  assert.equal(h.states.at(-1), true);
  emit({ isIntersecting: true, intersectionRatio: .49 });
  assert.equal(h.states.at(-1), true);
  emit({ isIntersecting: true, intersectionRatio: .5 });
  assert.equal(h.states.at(-1), false);
  h.cleanup();
});

test("Le changement de taille recrée la mesure ; le démontage libère tous les observateurs", () => {
  const h = harness(), first = h.observers[0];
  h.listeners.get("resize")();
  assert.equal(first.disconnected, true);
  assert.equal(h.observers.length, 2);
  h.cleanup();
  assert.equal(h.observers.at(-1).disconnected, true);
  assert.equal(h.resizes[0].disconnected, true);
  assert.equal(h.listeners.size, 0);
  const length = h.states.length;
  h.observers.at(-1).callback([{ isIntersecting: false }]);
  assert.equal(h.states.length, length);
});

test("Sans IntersectionObserver, le lien reste disponible plutôt que disparaître", () => {
  const h = harness({ supported: false });
  assert.equal(h.states.at(-1), true);
  assert.equal(h.observers.length, 0);
});

test("Le relais masqué est ignoré au clavier ; le focus maintient son affichage", () => {
  const app = readFileSync("src/App.tsx", "utf8"), css = readFileSync("src/localDesign.css", "utf8");
  assert.match(app, /headerDemoNeeded \|\| headerDemoFocused/);
  assert.match(app, /tabIndex=\{headerDemoVisible \? 0 : -1\}/);
  assert.match(app, /aria-hidden=\{!headerDemoVisible \|\| undefined\}/);
  assert.match(css, /\.demo-relay\[data-demo-visible="false"\]/);
  assert.match(css, /pointer-events: none/);
});

test("Le fondu est progressif et conserve une variante réduite sans mouvement spatial", () => {
  const css = readFileSync("src/localDesign.css", "utf8");
  const relayCss = css.slice(css.indexOf("/* Proposition 4"));
  assert.match(relayCss, /opacity 650ms cubic-bezier/);
  assert.match(relayCss, /opacity 400ms ease-in-out/);
  assert.match(relayCss, /prefers-reduced-motion: reduce/);
  assert.match(relayCss, /opacity 350ms ease-in-out, visibility 0s !important/);
  assert.match(relayCss, /opacity 250ms ease-in-out, visibility 0s 250ms !important/);
  assert.doesNotMatch(relayCss, /transform:|filter:|animation:/);
});
