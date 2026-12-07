import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";
import test from "node:test";
const app=readFileSync("src/App.tsx","utf8");
const css=readFileSync("src/localDesign.css","utf8");
test("Les imports multi-prestataires et le gain de temps sont ajoutés sous l'accueil",()=>{
  const top=app.slice(app.indexOf('<section className="section hero-workflow"'),app.indexOf('<section className="premium-band'));
  for(const text of ["Vos données viennent de plusieurs outils.","exports de vos différents prestataires", "Moins de ressaisies", "Excel ou CSV compatibles", "correspondances de libellés peuvent être mémorisées", "Choisissez la période à présenter", "en quelques clics", "PDF ou PowerPoint"])
    assert.ok(top.includes(text),text);
  assert.doesNotMatch(top,/quelques secondes|tous les prestataires|connexion automatique|sans configuration/i);
});
test("Le nouveau texte partage la taille des paragraphes existants, sans agrandissement isolé",()=>{
  assert.match(css,/\.local-design-preview \.hero-workflow p\s*\{[^}]*font-size: 16px/);
  for(const name of ['workflow-benefit','workflow-conclusion']) {
    const block=css.match(new RegExp(`\\.local-design-preview \\.hero-workflow \\.${name}\\s*\\{([^}]*)\\}`));
    assert.ok(block,name);
    assert.doesNotMatch(block[1],/font-size:/);
  }
  assert.match(css,/\.local-design-preview \.hero-text\s*\{[^}]*font-size: 16px/);
});
test("Hors section ajoutée, tout le contenu et tous les styles existants restent strictement identiques",()=>{
  const baseline=path=>execFileSync('git',['show',`99f52b2:${path}`],{encoding:'utf8'}).replace(/\r\n/g,'\n');
  const normalized=app.replace(/\r\n/g,'\n');
  const start=normalized.indexOf('        <section className="section hero-workflow"');
  const end=normalized.indexOf('        <section className="premium-band',start);
  assert.ok(start>normalized.indexOf('<WaterBackdrop />'));
  assert.equal(normalized.slice(0,start)+normalized.slice(end),baseline('src/App.tsx'));
  const styles=css.replace(/\r\n/g,'\n');
  const cssStart=styles.indexOf('/* Complément éditorial : uniquement sous l\'accueil existant. */');
  const cssEnd=styles.indexOf('.local-design-preview .topbar .demo-relay {',cssStart);
  assert.ok(cssStart>0&&cssEnd>cssStart);
  assert.equal(styles.slice(0,cssStart)+styles.slice(cssEnd),baseline('src/localDesign.css'));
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
