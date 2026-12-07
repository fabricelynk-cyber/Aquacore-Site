import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  Droplets,
  Gauge,
  Layers3,
  LogIn,
  Mail,
  Menu,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent } from "react";
import aquaCoreSymbol from "./assets/aquacore-symbol-web.png";
import aquaCoreWordmark from "./assets/aquacore-wordmark.png";
import WaterBackdrop from "./WaterBackdrop";
import { useDemoRelay } from "./useDemoRelay";

const highlights = [
  {
    icon: Gauge,
    title: "Lecture budgétaire",
    text: "Reliez activité, charges et ratios pour suivre les écarts quand ils comptent vraiment.",
  },
  {
    icon: Building2,
    title: "Vision territoriale",
    text: "Comparez plusieurs établissements, harmonisez les pratiques et consolidez vos décisions à l'échelle du réseau.",
  },
  {
    icon: ShieldCheck,
    title: "Cadre personnalisable",
    text: "Référentiels, postes de suivi et routines s'adaptent à votre organisation sans perdre la logique métier.",
  },
];

const premiumBand = [
  {
    label: "Agenda d'établissement",
    text: "Gardez les événements, demandes, fermetures et échéances d'exploitation dans le même environnement.",
  },
  {
    label: "Paramétrage métier",
    text: "Adaptez postes de suivi, fluides et référentiels à votre organisation.",
  },
  {
    label: "Échelle adaptée",
    text: "Utilisez le même outil pour un site, une collectivité, une régie, un exploitant privé ou un réseau.",
  },
];

const navigationLinks = [
  { href: "#solution", label: "Solution" },
  { href: "#fonctionnalites", label: "Fonctionnalités" },
  { href: "#modules", label: "Modules" },
  { href: "#mise-en-oeuvre", label: "Mise en œuvre" },
];

const trustPoints = [
  {
    icon: Building2,
    title: "Infrastructure en France",
    text: "Une application web exploitée sur une infrastructure française.",
  },
  {
    icon: ShieldCheck,
    title: "Accès maîtrisés",
    text: "Des profils, droits et périmètres organisés par organisation cliente et établissement.",
  },
  {
    icon: Layers3,
    title: "Données réversibles",
    text: "Imports, exports et sauvegardes pour préserver la continuité de suivi.",
  },
];

const modules = [
  {
    icon: Droplets,
    title: "Fluides & énergies",
    text: "Suivez l'eau, l'électricité, la chaleur et vos propres énergies avec les unités et ratios utiles.",
  },
  {
    icon: Users,
    title: "Ressources humaines",
    text: "Suivez les heures, absences et indicateurs RH. Une estimation indicative de coût peut être activée sur les indicateurs pertinents.",
  },
  {
    icon: BarChart3,
    title: "Fréquentation & recettes",
    text: "Importez, rapprochez et analysez les entrées, produits, tarifs, quantités et tendances d'activité.",
  },
  {
    icon: CalendarRange,
    title: "Planning & occupation",
    text: "Visualisez l'occupation des bassins, les heures attribuées et les équilibres entre surfaces disponibles et usages réels.",
  },
  {
    icon: CalendarDays,
    title: "Agenda d'établissement",
    text: "Planifiez les événements, demandes et fermetures, visualisez les vacances et jours fériés, puis exportez l'agenda dans Excel.",
  },
  {
    icon: ShieldCheck,
    title: "Accès & continuité",
    text: "Organisez les droits par établissement, gardez une trace des actions et sécurisez les échanges, sauvegardes et reprises.",
  },
  {
    icon: Layers3,
    title: "Modules à la carte",
    text: "Activez les modules utiles à chaque organisation et à chaque établissement. Une évolution dédiée peut aussi être conçue après cadrage de votre besoin.",
  },
];

const capabilities = [
  {
    title: "Saisie & historique",
    items: [
      "Saisie organisée, modification possible et historique pour sécuriser le suivi au quotidien.",
      "Sauvegardes serveur chiffrées et sauvegardes portables pour fiabiliser la continuité d'exploitation.",
      "Consultation des historiques et des données de l'établissement pour garder une mémoire complète de son activité.",
    ],
  },
  {
    title: "Import & centralisation",
    items: [
      "Import et export via Excel ou CSV, avec choix du périmètre à échanger.",
      "Reconnaissance assistée des types de fréquentation, rapprochements et fusion des variantes avant import.",
      "Reprise d'informations issues de logiciels tiers et de sauvegardes AquaCore Desktop compatibles.",
    ],
  },
  {
    title: "Dashboards & rapports",
    items: [
      "Dashboards par établissement ou consolidés, filtres, graphiques et aide contextuelle.",
      "Rapport standard avec graphiques et tableaux complets, prêt pour l'impression ou le PDF.",
      "Dossier de données et prompt préparés pour une IA choisie par l'utilisateur, sans transfert automatique.",
    ],
  },
  {
    title: "Plan d'occupation terrain",
    items: [
      "Plan d'occupation ergonomique et adapté aux usages terrain des centres aquatiques.",
      "Quantification automatique des heures et des surfaces attribuées pour objectiver l'occupation réelle.",
    ],
  },
  {
    title: "Agenda opérationnel",
    items: [
      "Vues jour, semaine, mois et historique pour suivre la vie de chaque établissement.",
      "Demandes, validations, fermetures, catégories et couleurs pour rendre les priorités immédiatement visibles.",
      "Vacances scolaires, jours fériés et week-ends comme repères, avec export Excel mis en forme.",
    ],
  },
  {
    title: "Pilotage RH indicatif",
    items: [
      "Heures, absences et indicateurs RH réunis dans le suivi d'exploitation.",
      "Estimation de coût facultative par catégorie, mise à jour annuellement depuis des sources officielles.",
      "Un repère de pilotage clairement distinct du budget, de la paie et du coût employeur réel.",
    ],
  },
];

const benefits = [
  "Préparer plusieurs scénarios avant d'attribuer ou de modifier un créneau.",
  "Documenter les arbitrages tarifaires, budgétaires ou d'occupation.",
  "Suivre les effets d'une décision dans le temps, avec les mêmes repères à chaque revue.",
  "Partager une base de discussion concrète avec les équipes, les services et les élus.",
];

const webAdvantages = [
  "Accessible depuis un navigateur, sans installation individuelle sur les postes de votre organisation.",
  "Une version unique et partagée pour les directions, les services concernés et les réseaux multisites.",
  "Des évolutions déployées de façon centralisée, sans intervention technique sur chaque ordinateur.",
  "Une interface pensée pour l'usage quotidien sur ordinateur comme sur tablette.",
];

const audiences = [
  {
    label: "Pour les directions",
    title: "Préparer les revues d'exploitation et porter des propositions étayées.",
    text: "La direction dispose d'un cadre de suivi quotidien pour passer des constats de terrain à des priorités opérationnelles.",
    points: [
      "Repérer les évolutions qui demandent une action.",
      "Préparer les données nécessaires aux échanges avec les parties prenantes de l'organisation.",
      "Suivre les engagements décidés d'une revue à l'autre.",
    ],
  },
  {
    label: "Pour les élus et services",
    title: "Arbitrer avec des repères clairs sur les usages de l'équipement.",
    text: "Les élus et services accèdent à une synthèse lisible pour situer les priorités et apprécier les conséquences d'une orientation.",
    points: [
      "Mettre en perspective activité, service rendu et moyens mobilisés.",
      "Éclairer les choix budgétaires, tarifaires et d'investissement.",
      "Communiquer des éléments cohérents au sein de l'organisation.",
    ],
  },
];

const proofPoints = [
  {
    number: "01",
    title: "Une continuité de suivi",
    text: "Saisie organisée, sauvegardes et historique pour conserver la mémoire de l'équipement.",
  },
  {
    number: "02",
    title: "Des imports maîtrisés",
    text: "Imports et exports Excel, avec reprise possible de données de logiciels tiers comme Elisath ou Horanet.",
  },
  {
    number: "03",
    title: "Planning et agenda complémentaires",
    text: "Le plan d'occupation quantifie les usages ; l'agenda conserve les événements qui rythment la vie de l'établissement.",
  },
];

const rolloutSteps = [
  {
    step: "01",
    title: "Cadrer le pilotage",
    text: "On aligne les indicateurs utiles pour vos sites, vos équipes et votre rythme de suivi.",
  },
  {
    step: "02",
    title: "Reprendre les données utiles",
    text: "Imports, référentiels et habitudes de suivi sont repris dans un cadre plus lisible et plus fiable.",
  },
  {
    step: "03",
    title: "Installer les routines",
    text: "Les tableaux de bord deviennent actionnables pour les revues mensuelles, le budget et l'exploitation.",
  },
];

const faqItems = [
  {
    question: "AquaCore nécessite-t-il une installation sur les postes ?",
    answer:
      "Non. AquaCore est une application web : l'accès se fait depuis un navigateur, avec un environnement partagé et des droits adaptés à chaque utilisateur.",
  },
  {
    question: "L'agenda est-il partagé entre tous les établissements ?",
    answer:
      "Chaque agenda est rattaché à son établissement. Les profils multi-sites peuvent naviguer entre les agendas autorisés ; un profil de site ne voit que son propre périmètre.",
  },
  {
    question: "Peut-on reprendre ou récupérer ses données ?",
    answer:
      "AquaCore propose des imports et exports Excel ou CSV, des sauvegardes portables et une reprise contrôlée des sauvegardes compatibles AquaCore Desktop.",
  },
  {
    question: "Que couvre la démonstration ?",
    answer:
      "La démonstration est préparée à partir de votre contexte : établissement unique ou réseau, occupation des espaces, données de suivi, agenda et besoins de restitution.",
  },
];

function hasContactChannel(form: HTMLFormElement) {
  const formData = new FormData(form);
  const email = String(formData.get("email") ?? "").trim();
  const telephone = String(formData.get("telephone") ?? "").trim();

  return email.length > 0 || telephone.length > 0;
}

function demoRequestEndpoint() {
  const configuredBaseUrl = import.meta.env.VITE_AQUACORE_API_URL?.trim();
  const apiBaseUrl = configuredBaseUrl
    ? configuredBaseUrl
    : import.meta.env.DEV
      ? "http://127.0.0.1:3000"
      : "https://app.aquacorecontrol.fr";
  return new URL("/api/v1/public/demo-requests", apiBaseUrl).toString();
}

async function responseError(response: Response) {
  try {
    const payload = (await response.json()) as { error?: unknown };
    return typeof payload.error === "string" ? payload.error : "L’envoi n’a pas abouti.";
  } catch {
    return "L’envoi n’a pas abouti. Réessayez dans quelques instants.";
  }
}

function revealStyle(order: number) {
  return { "--reveal-order": order } as CSSProperties;
}

function indexedCardStyle(index: number) {
  return { "--card-index": `"${String(index + 1).padStart(2, "0")}"` } as CSSProperties;
}

function setInteractivePointer(event: MouseEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width) * 100;
  const y = ((event.clientY - bounds.top) / bounds.height) * 100;

  event.currentTarget.style.setProperty("--pointer-x", `${x}%`);
  event.currentTarget.style.setProperty("--pointer-y", `${y}%`);
}

function clearInteractivePointer(event: MouseEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--pointer-x");
  event.currentTarget.style.removeProperty("--pointer-y");
}

type BrandCube = {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  size: number;
  color: string;
  drift: number;
};

function BrandCubeReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    let animationFrame = 0;
    let isActive = true;
    const symbolImage = new Image();
    const wordmarkImage = new Image();
    symbolImage.src = aquaCoreSymbol;
    wordmarkImage.src = aquaCoreWordmark;

    const start = () => {
      if (!isActive) {
        return;
      }

      const isCompactViewport = window.matchMedia("(max-width: 720px)").matches;
      const brand = canvas.closest<HTMLElement>(".brand");
      const lockup = brand?.querySelector<HTMLElement>(".brand-lockup");
      const orbit = brand?.querySelector<SVGElement>(".brand-orbit");
      const symbol = brand?.querySelector<HTMLImageElement>(".brand-symbol");
      const wordmark = brand?.querySelector<HTMLImageElement>(".brand-wordmark");
      const control = brand?.querySelector<HTMLElement>(".brand-control");
      const trademark = brand?.querySelector<HTMLElement>(".brand-trademark");
      if (isCompactViewport || !brand || !symbol || !wordmark) {
        brand?.classList.add("is-revealed");
        return;
      }

      brand?.classList.remove("is-revealed");
      brand.classList.add("is-particle-running");
      if (lockup) lockup.style.opacity = "0";
      if (orbit) orbit.style.opacity = "0";
      const brandBounds = brand.getBoundingClientRect();
      const particlePadding = 14;
      const logoWidth = Math.max(1, Math.round(brandBounds.width));
      const logoHeight = Math.max(1, Math.round(brandBounds.height));
      const width = logoWidth + particlePadding * 2;
      const height = logoHeight + particlePadding * 2;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;

      const context = canvas.getContext("2d");
      if (!context) {
        return;
      }

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const drawOrbit = () => {
        context.strokeStyle = "rgba(114, 214, 250, 0.3)";
        context.lineWidth = 1;
        context.beginPath();
        context.ellipse(width / 2, height / 2, logoWidth * 0.525, logoHeight * 0.51, 0, 0, Math.PI * 2);
        context.stroke();
      };
      const source = document.createElement("canvas");
      source.width = width;
      source.height = height;
      const sourceContext = source.getContext("2d", { willReadFrequently: true });
      if (!sourceContext) {
        return;
      }

      const relativeBox = (element: Element) => {
        const box = element.getBoundingClientRect();
        return {
          x: box.left - brandBounds.left + particlePadding,
          y: box.top - brandBounds.top + particlePadding,
          width: box.width,
          height: box.height,
        };
      };

      const drawImageAtElement = (image: HTMLImageElement, element: HTMLImageElement) => {
        const box = relativeBox(element);
        sourceContext.drawImage(image, box.x, box.y, box.width, box.height);
      };

      drawImageAtElement(symbolImage, symbol);
      const wordmarkBox = relativeBox(wordmark);
      const visibleWordmarkWidth = 0.952;
      sourceContext.drawImage(
        wordmarkImage,
        0,
        0,
        wordmarkImage.naturalWidth * visibleWordmarkWidth,
        wordmarkImage.naturalHeight,
        wordmarkBox.x,
        wordmarkBox.y,
        wordmarkBox.width * visibleWordmarkWidth,
        wordmarkBox.height,
      );

      if (control) {
        const box = relativeBox(control);
        const style = window.getComputedStyle(control);
        const label = control.textContent?.trim() ?? "";
        const renderedLabel = style.textTransform === "uppercase" ? label.toLocaleUpperCase("fr-FR") : label;
        const characters = [...renderedLabel];
        const letterSpacing = Number.parseFloat(style.letterSpacing) || 0;
        sourceContext.save();
        sourceContext.fillStyle = style.color;
        sourceContext.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        sourceContext.textBaseline = "middle";
        const glyphs = characters.map((character) => ({
          character,
          width: sourceContext.measureText(character).width,
        }));
        const totalWidth = glyphs.reduce((sum, glyph) => sum + glyph.width, 0) + glyphs.length * letterSpacing;
        let x = box.x + (box.width - totalWidth) / 2;
        glyphs.forEach((glyph) => {
          sourceContext.fillText(glyph.character, x, box.y + box.height / 2);
          x += glyph.width + letterSpacing;
        });
        sourceContext.restore();
      }

      if (trademark) {
        const box = relativeBox(trademark);
        const style = window.getComputedStyle(trademark);
        sourceContext.save();
        sourceContext.strokeStyle = style.borderColor;
        sourceContext.lineWidth = 1;
        sourceContext.beginPath();
        sourceContext.arc(box.x + box.width / 2, box.y + box.height / 2, Math.max(1, box.width / 2 - 0.7), 0, Math.PI * 2);
        sourceContext.stroke();
        sourceContext.fillStyle = style.color;
        sourceContext.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        sourceContext.textAlign = "center";
        sourceContext.textBaseline = "middle";
        sourceContext.fillText("C", box.x + box.width / 2, box.y + box.height / 2 + 0.25);
        sourceContext.restore();
      }

      const data = sourceContext.getImageData(0, 0, width, height).data;
      const candidates: Array<{ x: number; y: number; r: number; g: number; b: number }> = [];
      for (let y = 1; y < height - 1; y += 1) {
        for (let x = 1; x < width - 1; x += 1) {
          const offset = (y * width + x) * 4;
          if (data[offset + 3] > 70) {
            candidates.push({ x, y, r: data[offset], g: data[offset + 1], b: data[offset + 2] });
          }
        }
      }

      const cubes: BrandCube[] = [];
      const count = Math.min(5000, candidates.length);
      for (let index = 0; index < count; index += 1) {
        const candidateIndex = Math.floor(Math.random() * candidates.length);
        const target = candidates.splice(candidateIndex, 1)[0];
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.max(width, height) * (0.045 + Math.random() * 0.105);
        cubes.push({
          targetX: target.x,
          targetY: target.y,
          startX: target.x + Math.cos(angle) * distance,
          startY: target.y + Math.sin(angle) * distance * 0.52,
          size: 0.65 + Math.random() * 0.85,
          color: `rgb(${target.r}, ${target.g}, ${target.b})`,
          drift: (Math.random() - 0.5) * 3.4,
        });
      }

      const delay = 180;
      const duration = 3400;
      const startedAt = performance.now();
      const smoothStep = (from: number, to: number, value: number) => {
        const progress = Math.min(1, Math.max(0, (value - from) / (to - from)));
        return progress * progress * (3 - 2 * progress);
      };

      const draw = (now: number) => {
        const rawProgress = Math.min(1, Math.max(0, (now - startedAt - delay) / duration));
        const progress = 1 - (1 - rawProgress) ** 4;
        const revealOpacity = smoothStep(0.56, 0.92, rawProgress);
        const particleOpacity = 1 - smoothStep(0.6, 0.96, rawProgress);
        if (lockup) lockup.style.opacity = String(revealOpacity);
        if (orbit) orbit.style.opacity = String(revealOpacity);
        context.clearRect(0, 0, width, height);
        context.globalAlpha = 1 - revealOpacity;
        drawOrbit();
        context.globalAlpha = 1;

        if (now - startedAt > delay) {
          context.globalAlpha = particleOpacity;
          cubes.forEach((cube) => {
            const x = cube.startX + (cube.targetX - cube.startX) * progress;
            const y = cube.startY + (cube.targetY - cube.startY) * progress + Math.sin(progress * Math.PI) * cube.drift;
            const particleSize = cube.size * 1.45;
            context.fillStyle = cube.color;
            context.fillRect(x - particleSize / 2, y - particleSize / 2, particleSize, particleSize);
          });
          context.globalAlpha = 1;
        }

        if (rawProgress < 1 && isActive) {
          animationFrame = requestAnimationFrame(draw);
        } else {
          brand.classList.add("is-revealed");
          brand.classList.remove("is-particle-running");
          if (lockup) lockup.style.removeProperty("opacity");
          if (orbit) orbit.style.removeProperty("opacity");
        }
      };

      animationFrame = requestAnimationFrame(draw);
    };

    const startWhenReady = () => {
      const fontReady = document.fonts?.ready ?? Promise.resolve();
      void fontReady.then(() => window.setTimeout(start, 420));
    };

    const pendingImages = [symbolImage, wordmarkImage].filter((image) => !image.complete || image.naturalWidth === 0);
    if (pendingImages.length === 0) {
      startWhenReady();
    } else {
      let loaded = 0;
      const onAssetLoad = () => {
        loaded += 1;
        if (loaded === pendingImages.length) startWhenReady();
      };
      pendingImages.forEach((image) => image.addEventListener("load", onAssetLoad, { once: true }));
    }

    return () => {
      isActive = false;
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas ref={canvasRef} className="brand-cube-reveal" aria-hidden="true" />;
}

export default function App() {
  const [contactError, setContactError] = useState("");
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [legalPanel, setLegalPanel] = useState<"mentions" | "privacy" | null>(null);
  const legalDialogRef = useRef<HTMLDivElement | null>(null);
  const mobileNavRef = useRef<HTMLDetailsElement | null>(null);
  const heroDemoRef = useRef<HTMLAnchorElement | null>(null);
  const topbarRef = useRef<HTMLElement | null>(null);
  const [headerDemoFocused, setHeaderDemoFocused] = useState(false);
  const headerDemoNeeded = useDemoRelay(heroDemoRef, topbarRef);
  const headerDemoVisible = headerDemoNeeded || headerDemoFocused;
  const previousFocusedElementRef = useRef<HTMLElement | null>(null);
  const contactFieldDescription = contactError
    ? "contact-channel-hint contact-channel-error"
    : "contact-channel-hint";

  const handleContactFormChange = (event: FormEvent<HTMLFormElement>) => {
    if (contactSuccess) setContactSuccess(false);
    if (!contactError) {
      return;
    }

    if (hasContactChannel(event.currentTarget)) {
      setContactError("");
    }
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!hasContactChannel(form)) {
      setContactError("Renseignez au moins une adresse email ou un numéro de téléphone.");
      return;
    }

    setContactError("");
    setContactSuccess(false);
    setContactSubmitting(true);
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    try {
      const response = await fetch(demoRequestEndpoint(), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "omit",
      });
      if (!response.ok) {
        setContactError(await responseError(response));
        return;
      }
      form.reset();
      setContactSuccess(true);
    } catch {
      setContactError("Le formulaire est momentanément indisponible. Réessayez dans quelques instants.");
    } finally {
      setContactSubmitting(false);
    }
  };

  const openLegalPanel = (panel: "mentions" | "privacy") => {
    previousFocusedElementRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setLegalPanel(panel);
  };

  const closeLegalPanel = () => {
    setLegalPanel(null);
  };

  useEffect(() => {
    if (!legalPanel || typeof document === "undefined") {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const focusTimer = window.setTimeout(() => legalDialogRef.current?.focus(), 0);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLegalPanel();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusedElementRef.current?.focus();
    };
  }, [legalPanel]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="site-shell local-design-preview">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="topbar" ref={topbarRef}>
        <svg className="header-waterline" viewBox="0 0 1600 140" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M-100 120 C240 -90 460 180 840 88 S1370 -70 1700 68" />
          <path d="M-100 138 C240 -72 460 198 840 106 S1370 -52 1700 86" />
          <path d="M-100 156 C240 -54 460 216 840 124 S1370 -34 1700 104" />
        </svg>
        <a
          className="brand brand-hero-signature"
          href="#hero"
          aria-label="AquaCoreControl"
          onMouseMove={setInteractivePointer}
          onMouseLeave={clearInteractivePointer}
        >
          <svg className="brand-orbit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="50" cy="50" rx="48" ry="42" />
          </svg>
          <div className="brand-lockup" aria-hidden="true">
            <img className="brand-symbol" src={aquaCoreSymbol} alt="" />
            <div className="brand-wordmark-stack">
              <div className="brand-wordmark-wrap">
                <img className="brand-wordmark" src={aquaCoreWordmark} alt="" />
                <span className="brand-trademark">C</span>
              </div>
              <span className="brand-control">Control</span>
            </div>
          </div>
          <BrandCubeReveal />
        </a>

        <nav className="nav" aria-label="Navigation principale">
          {navigationLinks.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <details
          className="mobile-nav"
          ref={mobileNavRef}
          onKeyDown={(event) => {
            if (event.key === "Escape" && mobileNavRef.current?.open) {
              mobileNavRef.current.open = false;
              mobileNavRef.current.querySelector("summary")?.focus();
            }
          }}
        >
          <summary>
            <Menu size={17} />
            Menu
          </summary>
          <nav aria-label="Navigation mobile">
            {navigationLinks.map((link) => (
              <a
                href={link.href}
                key={link.href}
                onClick={() => {
                  if (mobileNavRef.current) mobileNavRef.current.open = false;
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </details>

        <div className="topbar-actions">
          <a
            className="button preview-demo demo-relay"
            href="#contact"
            aria-label="Demander une démonstration"
            data-demo-visible={headerDemoVisible}
            aria-hidden={!headerDemoVisible || undefined}
            tabIndex={headerDemoVisible ? 0 : -1}
            onFocus={() => setHeaderDemoFocused(true)}
            onBlur={() => setHeaderDemoFocused(false)}
          >
            <span className="demo-label-wide">Demander une démo</span>
            <span className="demo-label-compact">Une démo</span>
          </a>
          <a className="button preview-account" href="https://app.aquacorecontrol.fr">
            <LogIn size={17} />
            Mon compte
          </a>
        </div>
      </header>

      <main>
        <section className="hero section" id="hero">
          <div className="hero-copy">
            <h1>
              Pilotez l'exploitation de vos équipements aquatiques.
            </h1>

            <p className="hero-lead">Des décisions comparables, du terrain à l'arbitrage.</p>

            <p className="hero-text">
              AquaCoreControl est le logiciel de pilotage qui réunit occupation, activité, fluides,
              recettes, ressources humaines, budget et agenda dans un même environnement.
              Son périmètre peut s'étendre grâce à des fonctionnalités complémentaires adaptées
              à votre organisation, pour un établissement comme pour un réseau de sites.
            </p>

            <div className="hero-actions">
              <a className="button preview-demo" href="#contact" ref={heroDemoRef}>
                Demander une démonstration
                <ArrowRight size={18} />
              </a>
              <a className="preview-discover" href="#pour-vous">
                Découvrir les usages
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="hero-signature">
              <span className="hero-signature-label">Un outil de direction</span>
              <p>
                Un cockpit métier pour relier les équipes, les usages et les décisions.
              </p>
            </div>
          </div>

          <aside className="hero-overview" aria-label="Une lecture commune des données de votre établissement">
            <h2>Un suivi global,<br />lisible au fil des mois.</h2>
            <p className="overview-intro">Bassins, publics, charges et activité réunis dans le même environnement.</p>
            <div className="overview-list">
              <div className="overview-item">
                <Users size={24} aria-hidden="true" />
                <div>
                  <h3>Fréquentation</h3>
                  <p>Volumes et publics comparables période après période</p>
                </div>
              </div>
              <div className="overview-item">
                <Droplets size={24} aria-hidden="true" />
                <div>
                  <h3>Fluides</h3>
                  <p>Postes fluides standards et personnalisés</p>
                </div>
              </div>
              <div className="overview-item">
                <CalendarRange size={24} aria-hidden="true" />
                <div>
                  <h3>Planning</h3>
                  <p>Heures et surfaces attribuées quantifiées automatiquement</p>
                </div>
              </div>
            </div>
            <p className="overview-scope"><Building2 size={24} aria-hidden="true" />Site unique, régie, délégataire ou réseau multisite</p>
          </aside>
          <WaterBackdrop />
        </section>

        <section className="section hero-workflow" aria-label="Importer vos données et préparer vos bilans">
          <div className="workflow-intro">
            <h2>Vos données viennent de plusieurs outils. Votre pilotage reste simple.</h2>
            <p>
              Saisissez vos données ou importez les exports de vos différents prestataires :
              AquaCoreControl les organise et les transforme en indicateurs clairs,
              directement exploitables.
            </p>
          </div>
          <div>
            <h3>Conservez vos outils.</h3>
            <p>
              À partir de fichiers <strong>Excel ou CSV compatibles</strong>, réunissez vos
              informations dans un même environnement, sans remplacer les logiciels qui les produisent.
            </p>
            <p>
              Pour la fréquentation, <strong>les correspondances de libellés peuvent être mémorisées</strong>{" "}
              afin de faciliter les imports suivants et de limiter les traitements répétitifs.
            </p>
            <p>
              Vos indicateurs sont actualisés à partir des données enregistrées, pour suivre
              votre établissement ou disposer d'une vision consolidée de plusieurs sites.
            </p>
          </div>
          <div>
            <h3>Un bilan à préparer pour votre direction ?</h3>
            <p>
              Choisissez la période à présenter et préparez, <strong>en quelques clics, un
              rapport d'activité structuré en PDF ou PowerPoint</strong>, réunissant vos résultats
              et vos graphiques.
            </p>
            <p>
              Vous gagnez du temps sur les regroupements et la mise en forme, sans repartir
              d'un document vide à chaque présentation.
            </p>
          </div>
          <p className="workflow-benefit">
            Moins de ressaisies, moins de tableaux à reconstruire, moins de calculs à refaire.
          </p>
          <p className="workflow-conclusion">
            Simplifiez l'exploitation de vos données. Consacrez davantage de temps au pilotage
            de vos équipements aquatiques.
          </p>
        </section>

        <section className="premium-band section-reveal" data-reveal style={revealStyle(1)}>
          {premiumBand.map((item, index) => (
            <article
              className="premium-band-card interactive-surface"
              key={item.label}
              style={indexedCardStyle(index)}
              onMouseMove={setInteractivePointer}
              onMouseLeave={clearInteractivePointer}
            >
              <span className="premium-band-label">{item.label}</span>
              <p>{item.text}</p>
            </article>
          ))}
        </section>

        <section className="trust-strip section-reveal" data-reveal style={revealStyle(2)} aria-label="Repères de confiance">
          {trustPoints.map(({ icon: Icon, title, text }) => (
            <article className="trust-point" key={title}>
              <Icon size={20} aria-hidden="true" />
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            </article>
          ))}
        </section>

        <section className="section section-frame section-reveal" id="solution" data-reveal style={revealStyle(2)}>
          <div className="section-heading">
            <span className="section-kicker">Pourquoi AquaCore</span>
            <h2>Quantifier l'usage réel pour mieux piloter l'équipement public.</h2>
            <p>
              AquaCore rapproche l'activité des moyens mobilisés : espaces, créneaux, publics,
              charges, recettes, ressources humaines et budget.
            </p>
          </div>

          <div className="origin-panel">
            <div className="origin-panel-copy">
              <p className="metric-label">Une origine métier</p>
              <strong>Un outil conçu par et pour les directions de centres aquatiques.</strong>
              <p>
                Conçu à partir de problématiques de terrain, AquaCoreControl réunit les informations
                éparpillées entre l'exploitation, les services supports et les outils tiers. Chaque
                donnée reste rattachée à sa période, à son espace et à son usage afin que les écarts
                puissent être relus et compris lors des revues d'exploitation.
              </p>
            </div>

            <div className="origin-panel-points">
              <div
                className="origin-point interactive-surface"
                onMouseMove={setInteractivePointer}
                onMouseLeave={clearInteractivePointer}
              >
                <CheckCircle2 size={18} />
                <span>Une lecture par bassin, espace, créneau et catégorie d'utilisateur.</span>
              </div>
              <div
                className="origin-point interactive-surface"
                onMouseMove={setInteractivePointer}
                onMouseLeave={clearInteractivePointer}
              >
                <CheckCircle2 size={18} />
                <span>Un cadre personnalisable selon les pratiques de chaque organisation.</span>
              </div>
              <div
                className="origin-point interactive-surface"
                onMouseMove={setInteractivePointer}
                onMouseLeave={clearInteractivePointer}
              >
                <CheckCircle2 size={18} />
                <span>Un dialogue facilité entre terrain, direction et décision publique.</span>
              </div>
            </div>
          </div>

          <div className="cards-grid three-cols">
            {highlights.map(({ icon: Icon, title, text }, index) => (
              <article
                className="feature-card interactive-surface"
                key={title}
                style={indexedCardStyle(index)}
                onMouseMove={setInteractivePointer}
                onMouseLeave={clearInteractivePointer}
              >
                <div className="feature-icon">
                  <Icon size={22} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-frame section-reveal" id="pour-vous" data-reveal style={revealStyle(3)}>
          <div className="section-heading">
            <span className="section-kicker">Pour vous</span>
            <h2>Des informations adaptées à chaque niveau de décision.</h2>
            <p>
              Les mêmes informations servent des usages différents : organiser l'exploitation,
              préparer les revues et éclairer les choix de votre organisation.
            </p>
          </div>

          <div className="audience-grid">
            {audiences.map((audience, index) => (
              <article
                className="audience-card interactive-surface"
                key={audience.label}
                style={indexedCardStyle(index)}
                onMouseMove={setInteractivePointer}
                onMouseLeave={clearInteractivePointer}
              >
                <span className="audience-label">{audience.label}</span>
                <h3>{audience.title}</h3>
                <p>{audience.text}</p>
                <ul className="capability-list audience-list">
                  {audience.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-frame section-reveal" id="modules" data-reveal style={revealStyle(4)}>
          <div className="section-heading">
            <span className="section-kicker">Modules</span>
            <h2>Un socle métier complété par les modules adaptés à votre organisation.</h2>
            <p>
              Chaque module répond à un usage d'exploitation concret. Les fonctions sont activées
              selon votre périmètre ; une extension spécifique peut être étudiée lorsqu'un besoin
              métier ne relève pas du socle existant.
            </p>
          </div>

          <div className="cards-grid two-cols">
            {modules.map(({ icon: Icon, title, text }, index) => (
              <article
                className="module-card interactive-surface"
                key={title}
                style={indexedCardStyle(index)}
                onMouseMove={setInteractivePointer}
                onMouseLeave={clearInteractivePointer}
              >
                <div className="module-head">
                  <div className="feature-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{title}</h3>
                </div>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-frame agenda-showcase section-reveal" id="agenda" data-reveal style={revealStyle(5)}>
          <div className="agenda-showcase-copy">
            <span className="section-kicker">Agenda d'établissement</span>
            <h2>La vie du site visible au même endroit que les indicateurs.</h2>
            <p>
              Événements, demandes, validations et fermetures ne restent plus à côté du pilotage :
              ils deviennent un repère opérationnel partagé par l'établissement.
            </p>
            <ul className="agenda-benefits">
              <li><CheckCircle2 size={18} />Une lecture par jour, semaine, mois ou historique.</li>
              <li><CheckCircle2 size={18} />Des demandes à valider et des fermetures immédiatement identifiables.</li>
              <li><CheckCircle2 size={18} />Vacances, jours fériés et export Excel mis en forme.</li>
            </ul>
            <a className="button button-secondary button-shimmer" href="#contact">
              Découvrir l'agenda en démonstration
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="agenda-concept" aria-label="Illustration fonctionnelle de l'agenda AquaCore">
            <div className="agenda-concept-topline">
              <div>
                <span className="metric-label">Repère opérationnel</span>
                <strong>Agenda de l'établissement</strong>
              </div>
              <span className="agenda-concept-period">Une semaine type</span>
            </div>
            <div className="agenda-concept-grid" aria-hidden="true">
              <div className="agenda-concept-day agenda-concept-day-muted"><span>Lun</span><i /></div>
              <div className="agenda-concept-day"><span>Mar</span><i className="agenda-event agenda-event-request" /></div>
              <div className="agenda-concept-day"><span>Mer</span><i className="agenda-event agenda-event-confirmed" /></div>
              <div className="agenda-concept-day"><span>Jeu</span><i /></div>
              <div className="agenda-concept-day"><span>Ven</span><i className="agenda-event agenda-event-closure" /></div>
              <div className="agenda-concept-day agenda-concept-day-muted"><span>Sam</span><i /></div>
              <div className="agenda-concept-day agenda-concept-day-muted"><span>Dim</span><i /></div>
            </div>
            <div className="agenda-concept-legend">
              <span><i className="agenda-event agenda-event-request" />Demande reçue</span>
              <span><i className="agenda-event agenda-event-confirmed" />Événement validé</span>
              <span><i className="agenda-event agenda-event-closure" />Fermeture</span>
            </div>
            <p>Illustration fonctionnelle — aucune donnée client ni capture de l'application n'est affichée sur le site public.</p>
          </div>
        </section>

        <section className="section section-frame section-reveal" id="fonctionnalites" data-reveal style={revealStyle(5)}>
          <div className="section-heading">
            <span className="section-kicker">Fonctionnalités Clés</span>
            <h2>Des fonctions qui simplifient le suivi au quotidien.</h2>
            <p>
              De la saisie au partage des rapports, l'application sécurise les routines de suivi
              et évite les ressaisies inutiles.
            </p>
          </div>

          <div className="cards-grid two-cols">
            {capabilities.map((capability, index) => (
              <article
                className="capability-card interactive-surface"
                key={capability.title}
                style={indexedCardStyle(index)}
                onMouseMove={setInteractivePointer}
                onMouseLeave={clearInteractivePointer}
              >
                <h3>{capability.title}</h3>
                <ul className="capability-list">
                  {capability.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-frame split-section section-reveal" id="application-web" data-reveal style={revealStyle(6)}>
          <div className="section-heading compact">
            <span className="section-kicker">Application web</span>
            <h2>Un outil métier simple à déployer, facile à partager.</h2>
            <p>
              AquaCore fonctionne dans le navigateur : votre organisation dispose d'un environnement
              commun, disponible sans alourdir les postes de travail ni multiplier les versions.
            </p>
          </div>

          <div className="web-app-panel">
            <p className="metric-label">Les avantages du web</p>
            <strong>Un environnement commun, disponible sans installation sur chaque poste.</strong>
            <div className="impact-list">
              {webAdvantages.map((item) => (
                <div
                  className="impact-item interactive-surface"
                  key={item}
                  onMouseMove={setInteractivePointer}
                  onMouseLeave={clearInteractivePointer}
                >
                  <CheckCircle2 size={18} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-frame section-reveal" id="preuves" data-reveal style={revealStyle(7)}>
          <div className="section-heading">
            <span className="section-kicker">Repères concrets</span>
            <h2>Ce qui rend le suivi fiable au fil du temps.</h2>
            <p>
              Les fonctions suivantes assurent la continuité, la reprise et la comparabilité des
              informations utilisées par l'équipement.
            </p>
          </div>

          <div className="proof-grid">
            {proofPoints.map((proof) => (
              <article
                className="proof-card interactive-surface"
                key={proof.number}
                onMouseMove={setInteractivePointer}
                onMouseLeave={clearInteractivePointer}
              >
                <span className="proof-number">{proof.number}</span>
                <h3>{proof.title}</h3>
                <p>{proof.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-frame split-section section-reveal" id="impact" data-reveal style={revealStyle(8)}>
          <div className="section-heading compact">
            <span className="section-kicker">Impact</span>
            <h2>Passer du constat à l'action, dans les instances comme sur le terrain.</h2>
            <p>
              AquaCore aide à structurer les échanges avant une décision, puis à en suivre les
              effets dans la durée.
            </p>
          </div>

          <div className="impact-panel">
            <div className="impact-list">
              {benefits.map((item) => (
                <div
                  className="impact-item interactive-surface"
                  key={item}
                  onMouseMove={setInteractivePointer}
                  onMouseLeave={clearInteractivePointer}
                >
                  <CheckCircle2 size={18} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div
              className="quote-card interactive-surface"
              onMouseMove={setInteractivePointer}
              onMouseLeave={clearInteractivePointer}
            >
              <Layers3 size={30} />
              <p>
                Une décision mieux préparée est aussi plus simple à partager et à suivre.
              </p>
            </div>
          </div>
        </section>

        <section className="section section-frame section-reveal" id="mise-en-oeuvre" data-reveal style={revealStyle(9)}>
          <div className="section-heading">
            <span className="section-kicker">Mise en oeuvre</span>
            <h2>Une mise en oeuvre progressive, centrée sur les usages terrain.</h2>
            <p>
              AquaCore s'installe comme un cadre de pilotage partagé : on structure les
              indicateurs, on reprend les données utiles et on met les équipes au même niveau de
              lecture.
            </p>
          </div>

          <div className="rollout-grid">
            {rolloutSteps.map((item) => (
              <article
                className="rollout-card interactive-surface"
                key={item.step}
                onMouseMove={setInteractivePointer}
                onMouseLeave={clearInteractivePointer}
              >
                <span className="rollout-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div
            className="deploy-banner interactive-surface"
            onMouseMove={setInteractivePointer}
            onMouseLeave={clearInteractivePointer}
          >
            <div>
              <p className="metric-label">Cap sur l'exploitation</p>
              <strong>Un cadre de pilotage prêt à s'installer dans vos routines mensuelles</strong>
            </div>
            <a className="button button-primary button-shimmer" href="#contact">
              Demander une démonstration
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        <section className="section section-frame faq-section section-reveal" id="questions" data-reveal style={revealStyle(10)}>
          <div className="section-heading">
            <span className="section-kicker">Questions fréquentes</span>
            <h2>Les repères utiles avant une première démonstration.</h2>
            <p>Les réponses essentielles pour évaluer simplement l'adéquation d'AquaCore à votre organisation.</p>
          </div>
          <div className="faq-list">
            {faqItems.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section section-frame section-reveal" id="contact" data-reveal style={revealStyle(10)}>
          <div className="section-heading">
            <span className="section-kicker">Démonstration AquaCore</span>
            <h2>Une démonstration préparée pour votre contexte.</h2>
            <p>
              Présentez vos sites et vos enjeux. La démonstration se concentre sur les usages qui
              comptent pour vous : exploitation, occupation, pilotage, agenda ou restitution.
            </p>
          </div>

          <div className="contact-grid">
            <aside
              className="contact-card contact-card-info interactive-surface"
              onMouseMove={setInteractivePointer}
              onMouseLeave={clearInteractivePointer}
            >
              <p className="metric-label">AquaCoreControl</p>
              <p className="contact-representative">Votre interlocuteur : Fabrice Binther</p>
              <strong>Un premier échange utile, sans parcours commercial inutile.</strong>
              <p>
                Indiquez votre contexte. Nous préparons un parcours de démonstration cohérent avec
                votre organisation, vos établissements et les priorités que vous souhaitez explorer.
              </p>
              <div className="contact-links" aria-label="Coordonnées AquaCoreControl">
                <a className="contact-email" href="mailto:contact@aquacorecontrol.fr">
                  <Mail size={18} />
                  contact@aquacorecontrol.fr
                </a>
              </div>
              <div className="contact-note">
                <CheckCircle2 size={18} />
                <span>
                  Vos informations servent uniquement à traiter votre demande de démonstration.
                  Les détails de confidentialité sont accessibles depuis le pied de page.
                </span>
              </div>
            </aside>

            <div
              className="contact-card interactive-surface"
              onMouseMove={setInteractivePointer}
              onMouseLeave={clearInteractivePointer}
            >
              {contactSuccess ? (
                <div className="contact-success" role="status">
                  <CheckCircle2 size={18} />
                  <span>Merci, votre message a bien été envoyé.</span>
                </div>
              ) : null}

              <form
                className="contact-form"
                onInput={handleContactFormChange}
                onSubmit={handleContactSubmit}
              >
                <input type="text" name="website" className="contact-honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                <div className="contact-form-grid">
                  <label className="contact-field">
                    <span>Nom</span>
                    <input type="text" name="name" placeholder="Votre nom" required maxLength={120} />
                  </label>

                  <label className="contact-field">
                    <span>Structure</span>
                    <input type="text" name="organisation" placeholder="Collectivité, régie, exploitant, association..." maxLength={160} />
                  </label>

                  <label className="contact-field">
                    <span>Email</span>
                    <input
                      type="email"
                      name="email"
                      placeholder="vous@exemple.fr"
                      aria-describedby={contactFieldDescription}
                      aria-invalid={contactError ? "true" : undefined}
                      className={contactError ? "contact-input-error" : undefined}
                    />
                  </label>

                  <label className="contact-field">
                    <span>Téléphone</span>
                    <input
                      type="tel"
                      name="telephone"
                      placeholder="Optionnel"
                      aria-describedby={contactFieldDescription}
                      aria-invalid={contactError ? "true" : undefined}
                      className={contactError ? "contact-input-error" : undefined}
                    />
                  </label>
                </div>

                <p className="contact-hint" id="contact-channel-hint">
                  Au moins un moyen de contact est requis : email ou téléphone.
                </p>

                {contactError ? (
                  <p className="contact-error" id="contact-channel-error" role="alert">
                    {contactError}
                  </p>
                ) : null}

                <label className="contact-field">
                  <span>Objet</span>
                  <input type="text" name="subject" placeholder="Demande de démonstration AquaCore" required maxLength={160} />
                </label>

                <label className="contact-field">
                  <span>Message</span>
                  <textarea
                    name="message"
                    placeholder="Décrivez votre contexte, vos sites ou votre besoin."
                    rows={6}
                    required
                    maxLength={4000}
                  />
                </label>

                <button className="button button-primary contact-submit" type="submit" disabled={contactSubmitting}>
                  {contactSubmitting ? "Envoi en cours…" : "Envoyer le message"}
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>

      <footer className="footer">
        <p>AquaCoreControl, application métier de pilotage pour équipements aquatiques.</p>
        <div className="footer-links">
          <a
            className="footer-linkedin"
            href="https://www.linkedin.com/company/aquacorecontrol/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Suivre AquaCoreControl sur LinkedIn (nouvel onglet)"
          >
            Suivre AquaCoreControl sur LinkedIn
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <button className="footer-legal-trigger" type="button" onClick={() => openLegalPanel("mentions")}>
            Mentions légales
          </button>
          <button className="footer-legal-trigger" type="button" onClick={() => openLegalPanel("privacy")}>
            Confidentialité
          </button>
          <a href="mailto:contact@aquacorecontrol.fr">Contact</a>
        </div>
      </footer>

      {legalPanel ? (
        <div
          className="legal-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeLegalPanel();
          }}
        >
          <section
            ref={legalDialogRef}
            className="legal-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            tabIndex={-1}
          >
            <header className="legal-modal-header">
              <div>
                <span className="section-kicker">Informations officielles</span>
                <h2 id="legal-modal-title">
                  {legalPanel === "mentions" ? "Mentions légales" : "Politique de confidentialité"}
                </h2>
              </div>
              <button className="legal-modal-close" type="button" onClick={closeLegalPanel} aria-label="Fermer">
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            {legalPanel === "mentions" ? (
              <article className="legal-card">
                <h3>Éditeur du site</h3>
                <dl className="legal-list">
                  <div>
                    <dt>Nom commercial</dt>
                    <dd>AquaCoreControl</dd>
                  </div>
                  <div>
                    <dt>Éditeur</dt>
                    <dd>Fabrice Binther, entrepreneur individuel</dd>
                  </div>
                  <div>
                    <dt>SIREN / SIRET</dt>
                    <dd>SIREN 131507378 · SIRET 13150737800019</dd>
                  </div>
                  <div>
                    <dt>Adresse</dt>
                    <dd>47 rue Vivienne, 75002 Paris, France</dd>
                  </div>
                  <div>
                    <dt>Contact</dt>
                    <dd>
                      <a href="mailto:contact@aquacorecontrol.fr">contact@aquacorecontrol.fr</a>
                      <br />
                      <a href="tel:+33629613613">06 29 61 36 13</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Directeur de la publication</dt>
                    <dd>Fabrice Binther</dd>
                  </div>
                  <div>
                    <dt>TVA</dt>
                    <dd>Franchise en base de TVA - TVA non applicable, art. 293 B du CGI</dd>
                  </div>
                  <div>
                    <dt>Hébergement</dt>
                    <dd>
                      OVH SAS, 2 rue Kellermann, 59100 Roubaix, France — RCS Lille Métropole
                      424 761 419 — telephone 1007 depuis la France.
                    </dd>
                  </div>
                </dl>
              </article>
            ) : (
              <article className="legal-card" aria-labelledby="privacy-title">
                <h3 id="privacy-title">Politique de confidentialité</h3>
                <div className="legal-copy">
                  <p>
                    Le responsable du traitement est Fabrice Binther. Les données que vous transmettez
                    directement dans le formulaire — nom, organisation, adresse e-mail ou téléphone, objet et
                    message — sont utilisées pour répondre à votre demande de démonstration et préparer les
                    échanges précontractuels qui peuvent en résulter. Le fondement est votre demande de mesures
                    précontractuelles ; la protection du formulaire contre les envois automatisés relève de la
                    sécurité légitime du service.
                  </p>
                  <p>
                    Les destinataires sont AquaCoreControl, OVHcloud pour l'hébergement et la boîte
                    professionnelle Zimbra, ainsi que Mailjet pour la transmission et le suivi de la remise des
                    e-mails. Le contenu de la demande n'est pas conservé dans la base métier AquaCore.
                  </p>
                  <p>
                    Les échanges sont conservés pendant trois ans à compter de leur collecte ou du dernier
                    contact émanant de votre part. À l'échéance, ils sont examinés puis supprimés manuellement,
                    sauf obligation légale ou nécessité particulière de preuve.
                  </p>
                  <p>
                    Pour limiter les envois automatisés, une empreinte HMAC pseudonymisée de la connexion est
                    utilisée sur une fenêtre d'une heure. Elle ne contient ni le message ni l'adresse IP et est
                    retirée lors du nettoyage périodique normal ; ce mécanisme ne garantit pas une suppression
                    exactement à soixante minutes.
                  </p>
                  <p>
                    Vous pouvez demander l'accès, la rectification, l'effacement, la limitation, l'opposition ou,
                    lorsque les conditions sont réunies, la portabilité de vos données en écrivant à
                    <a href="mailto:contact@aquacorecontrol.fr"> contact@aquacorecontrol.fr</a>. Vous pouvez
                    également introduire une réclamation auprès de la
                    <a href="https://www.cnil.fr/" target="_blank" rel="noreferrer"> CNIL</a>.
                  </p>
                  <p>
                    Les informations signalées comme obligatoires sont nécessaires pour traiter votre demande ;
                    leur absence peut empêcher une réponse utile. La vitrine n'utilise pas de cookie publicitaire
                    ni d'outil de mesure d'audience et ne prend aucune décision automatisée ayant un effet
                    juridique. Les seuls mécanismes techniques nécessaires à la sécurité et à l'authentification
                    ne servent pas à vous suivre à des fins commerciales. Mise à jour le 26 octobre 2026.
                  </p>
                </div>
              </article>
            )}
          </section>
        </div>
      ) : null}
    </div>
  );
}
