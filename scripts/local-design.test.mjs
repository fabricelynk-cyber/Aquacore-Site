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
test("L'accueil précise l'évolutivité sans dévoiler ni modifier le catalogue public", () => {
  assert.match(after, /Son périmètre peut s'étendre grâce à des fonctionnalités complémentaires adaptées/);
  assert.equal(between(after, "const modules =", "const capabilities ="), between(before, "const modules =", "const capabilities ="));
  for (const text of ["occupation, activité, fluides,", "recettes, ressources humaines, budget et agenda", "pour un établissement comme pour un réseau de sites."])
    assert.ok(after.includes(text), text);
});

test("Le périmètre de la carte partage la taille d'icône et la typographie des rubriques", () => {
  const css = current("src/localDesign.css");
  assert.match(after, /className="overview-scope"><Building2 size=\{24\}/);
  assert.match(css, /:is\(\.overview-item, \.overview-scope\) > svg/);
  assert.match(css, /:is\(\.overview-item h3, \.overview-scope\) \{[^}]*font-size: 16px;[^}]*font-weight: 600;/);
  assert.match(css, /\.overview-scope \{[^}]*gap: 16px;/);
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

test("La commande du décor est iconique, nommée et conserve une cible tactile confortable", () => {
  const component = current("src/WaterBackdrop.tsx"), css = current("src/localDesign.css");
  assert.match(component, /aria-label=\{enabled \? "Mettre le décor en pause" : "Animer le décor"\}/);
  const button = component.slice(component.indexOf("<button"), component.indexOf("</button>"));
  assert.doesNotMatch(button, /\{enabled \? "Mettre le décor en pause" : "Animer le décor"\}\s*$/);
  assert.match(button, /<Pause size=\{16\} aria-hidden="true"/);
  assert.match(button, /<Play size=\{16\} aria-hidden="true"/);
  assert.match(css, /\.water-motion-toggle \{[^}]*width: 44px;[^}]*height: 44px;/);
  assert.match(css, /\.water-motion-toggle:focus-visible/);
});

test("Les introductions se répartissent sans changer les textes ni le DOM des sections", () => {
  const css = current("src/localDesign.css");
  assert.match(css, /grid-template-columns: minmax\(0, 1\.14fr\) minmax\(0, \.86fr\)/);
  assert.match(css, /@media \(max-width: 900px\)/);
  assert.match(css, /grid-row: auto/);
});

test("Les mouvements des sections sont finis et réservés au survol sans préférence réduite", () => {
  const css = current("src/localDesign.css");
  const sectionStyles = css.slice(css.indexOf("/* Proposition 3"));
  assert.match(sectionStyles, /@media \(hover: hover\) and \(prefers-reduced-motion: no-preference\)/);
  assert.match(sectionStyles, /transition-duration: 1800ms/);
  assert.doesNotMatch(sectionStyles, /infinite|will-change|animation:/);
});
