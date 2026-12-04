import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";

const baseline = (path) => execFileSync("git", ["show", `d629d3c:${path}`], { encoding: "utf8" }).replace(/\r\n/g, "\n");
const current = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const before = baseline("src/App.tsx");
const after = current("src/App.tsx");
function between(text, start, end) {
  const a = text.indexOf(start), b = text.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a, `Repères absents : ${start}`);
  return text.slice(a, b);
}

test("Le code de recomposition du logo reste identique", () => {
  assert.equal(between(after, "function BrandCubeReveal()", "export default function App()"), between(before, "function BrandCubeReveal()", "export default function App()"));
});
test("Le logo, son ellipse, son trademark et son placement interne restent identiques", () => {
  const start = '<a\n          className="brand brand-hero-signature"';
  const end = '<nav className="nav"';
  assert.equal(between(after, start, end), between(before, start, end));
});
test("Toutes les sections après accueil et le pied de page restent identiques", () => {
  const anchor = '<section className="premium-band';
  assert.equal(after.slice(after.indexOf(anchor)), before.slice(before.indexOf(anchor)));
});
test("La destination API et la gestion du formulaire restent identiques", () => {
  assert.equal(between(after, "function demoRequestEndpoint()", "function revealStyle("), between(before, "function demoRequestEndpoint()", "function revealStyle("));
  assert.equal(between(after, "  const handleContactFormChange", "  const openLegalPanel"), between(before, "  const handleContactFormChange", "  const openLegalPanel"));
});
test("Les métadonnées SEO, styles de référence et dépendances restent identiques", () => {
  for (const path of ["index.html", "src/index.css", "package.json", "package-lock.json", "vite.config.ts", "vercel.json", "PUBLIER_SITE_OFFICIEL.cmd"])
    assert.equal(current(path), baseline(path), path);
});
test("Les ancres des sections sont conservées et les liens de navigation ont une cible", () => {
  const ids = text => [...text.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]);
  assert.deepEqual(ids(after), ids(before));
  for (const match of after.matchAll(/href: "#([^"]+)"/g)) assert.ok(ids(after).includes(match[1]), match[1]);
});
test("La phrase d'appui et les périmètres utiles de l'accueil sont conservés", () => {
  for (const text of ["Des décisions comparables, du terrain à l'arbitrage.", "Volumes et publics comparables période après période", "Postes fluides standards et personnalisés", "Heures et surfaces attribuées quantifiées automatiquement", "Site unique, régie, délégataire ou réseau multisite"])
    assert.ok(after.includes(text), text);
});
test("Les styles de l'essai ne changent pas les éléments internes du logo", () => {
  const css = current("src/localDesign.css");
  assert.ok(css.includes(".local-design-preview"));
  assert.doesNotMatch(css, /\.brand-(?:lockup|control|symbol|wordmark|orbit|trademark|cube-reveal)\b/);
});

test("Le décor reste décoratif et possède des mécanismes explicites de pause", () => {
  const component = current("src/WaterBackdrop.tsx");
  assert.match(component, /aria-hidden="true"/);
  assert.match(component, /data-water-motion-toggle/);
  assert.match(component, /visibilitychange/);
  assert.match(component, /IntersectionObserver/);
  assert.match(component, /observer\?\.disconnect\(\)/);
});

test("La réduction des mouvements et son activation volontaire sont explicites", () => {
  const component = current("src/WaterBackdrop.tsx"), css = current("src/localDesign.css");
  assert.match(component, /prefers-reduced-motion: reduce/);
  assert.match(component, /!reduced \|\| motionRequested/);
  assert.match(component, /!paused/);
  assert.match(css, /animation-play-state: paused !important/);
});
