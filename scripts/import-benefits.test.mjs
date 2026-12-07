import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
const app=readFileSync("src/App.tsx","utf8");
const css=readFileSync("src/localDesign.css","utf8");
test("Les imports multi-prestataires et le gain de temps sont présents en tête de page",()=>{
  const top=app.slice(app.indexOf('<section className="hero section"'),app.indexOf('<section className="premium-band'));
  for(const text of ["Vos données viennent de plusieurs outils.","exports de vos différents prestataires", "Moins de ressaisies", "Excel ou CSV compatibles", "correspondances de libellés peuvent être mémorisées", "Choisissez la période à présenter", "en quelques clics", "PDF ou PowerPoint"])
    assert.ok(top.includes(text),text);
  assert.doesNotMatch(top,/quelques secondes|tous les prestataires|connexion automatique|sans configuration/i);
});
test("Le message principal n'est pas réduit à une note et reste lisible sur mobile",()=>{
  assert.match(css,/\.local-design-preview \.hero-benefit\s*\{[^}]*font-size: clamp\(20px, 1.8vw, 23px\)/);
  assert.match(css,/\.local-design-preview \.hero-workflow p\s*\{[^}]*font-size: 20px/);
  assert.match(css,/\.local-design-preview \.hero-workflow p\s*\{ font-size: 18px/);
  assert.match(css,/\.local-design-preview \.hero-text \{ margin-top: 16px; font-size: 18px/);
});
test("Le périmètre et les informations de l'ancien accueil sont conservés",()=>{
  for(const text of ["occupation, activité, fluides", "recettes, ressources humaines, budget et agenda", "fonctionnalités complémentaires adaptées", "pour un établissement comme pour un réseau de sites", "Des décisions comparables, du terrain à l'arbitrage.", "relier les équipes, les usages et les décisions."])
    assert.ok(app.includes(text),text);
});
test("La page garde une seule occurrence des nouveaux messages et un sitemap vitrine uniquement",()=>{
  assert.equal(app.split("Vos données viennent de plusieurs outils.").length-1,1);
  assert.equal(app.split("Un bilan à préparer pour votre direction ?").length-1,1);
  const xml=readFileSync("public/sitemap.xml","utf8");
  assert.match(xml,/<lastmod>2026-12-07<\/lastmod>/);
  assert.doesNotMatch(xml,/app\.aquacorecontrol/);
});
