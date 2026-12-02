"use client";

import Link from "next/link";

import { useState, useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/*  DONNÉES                                                            */
/* ------------------------------------------------------------------ */

const ME = {
  prenom: "Zola-Zéric",
  nom: "WENDEOU",
  handle: "zwendeou",
  role: "Ingénieur en architecture des SI",
  sousRole: "AMOA · Audit du parc IT · Cybersécurité",
  ville: "Cotonou, Bénin",
  email: "wendeouz@gmail.com",
  emailEcole: "zola-eric.wendeou@epitech.eu",
  tel: "+229 01 62 56 59 42",
  telRaw: "+2290162565942",
  linkedin: "https://www.linkedin.com/in/zola-z%C3%A9ric-wendeou-79bb55253/",
  github: "https://github.com/Medellin20",
};

const DOMAINES = ["Tout", "Front", "Back", "Données", "Infra & Cloud", "Sécurité", "Outils"];

const PARC = [
  { n: "React JS", d: "Front", lvl: 3 },
  { n: "Next JS", d: "Front", lvl: 2 },
  { n: "JavaScript", d: "Front", lvl: 3 },
  { n: "HTML / CSS", d: "Front", lvl: 3 },
  { n: "jQuery", d: "Front", lvl: 2 },
  { n: "Node JS", d: "Back", lvl: 3 },
  { n: "Express JS", d: "Back", lvl: 3 },
  { n: "Symfony", d: "Back", lvl: 2 },
  { n: "MySQL", d: "Données", lvl: 3 },
  { n: "MongoDB", d: "Données", lvl: 3 },
  { n: "Microsoft Access", d: "Données", lvl: 2 },
  { n: "Supabase", d: "Données", lvl: 2 },
  { n: "Docker", d: "Infra & Cloud", lvl: 2 },
  { n: "Azure", d: "Infra & Cloud", lvl: 2 },
  { n: "Réseaux CISCO", d: "Infra & Cloud", lvl: 3 },
  { n: "Maintenance de parc", d: "Infra & Cloud", lvl: 3 },
  { n: "Audit du parc IT", d: "Sécurité", lvl: 3 },
  { n: "AMOA", d: "Sécurité", lvl: 3 },
  { n: "Pentest", d: "Sécurité", lvl: 2 },
  { n: "Keycloak", d: "Sécurité", lvl: 3 },
  { n: "Git / GitHub", d: "Outils", lvl: 3 },
  { n: "GitLab", d: "Outils", lvl: 3 },
  { n: "Figma", d: "Outils", lvl: 3 },
  { n: "Canva", d: "Outils", lvl: 3 },
  { n: "Documentation", d: "Outils", lvl: 3 },
  { n: "Outils IA", d: "Outils", lvl: 2 },
];

const BOOT = [
  "$ ./init --profile zwendeou",
  "[ ok ] chargement du profil ................ OK",
  "[ ok ] habilitations MSc Cybersécurité ..... OK",
  "[ ok ] certification RNCP niv.7 (AMOA) ..... OK",
  `[scan] audit du parc ....................... ${PARC.length} modules`,
  "[ ok ] session sécurisée ................... établie",
];

const STATS = [
  { k: "Années d'expérience", v: 5, suf: "+" },
  { k: "Modules maîtrisés", v: PARC.length, suf: "" },
  { k: "Missions d'audit / AMOA", v: 3, suf: "" },
  { k: "Projets réalisés", v: 6, suf: "+" },
];

const PARCOURS = [
  {
    periode: "Janv. 2026 — Avr. 2026",
    poste: "Développeur web",
    org: "Application éducative MALAM",
    lieu: "Cotonou",
    tag: "PRODUIT",
    points: [
      "Intégration et mise en ligne des contenus pédagogiques de la plateforme.",
      "Développement des fonctionnalités de gestion et d'affichage des cours.",
      "Contrôle qualité, accessibilité et bon fonctionnement des contenus publiés.",
    ],
  },
  {
    periode: "Avr. 2025 — Nov. 2025",
    poste: "Audit du parc IT — AMOA",
    org: "2SND Technologies",
    lieu: "Cotonou",
    tag: "AUDIT",
    points: [
      "Missions d'audit du parc informatique chez des entreprises clientes.",
      "Assistance à maîtrise d'ouvrage sur un projet de développement d'application web.",
    ],
  },
  {
    periode: "Nov. 2024 — Janv. 2025",
    poste: "Développeur & designer Figma",
    org: "Technoserve",
    lieu: "Cotonou",
    tag: "PRODUIT",
    points: [
      "Solution numérique pour le secteur vert : rassembler les acteurs d'un écosystème, partager leur travail avec les citoyens et valoriser la filière verte au Bénin.",
    ],
  },
  {
    periode: "Févr. 2024 — Avr. 2024",
    poste: "Développeur web front",
    org: "Service Sécurité-Surveillance",
    lieu: "Cotonou",
    tag: "PRODUIT",
    points: [
      "Application de suivi de la progression des cours par trimestre et semestre, pour un rapport fiable en fin d'année.",
    ],
  },
  {
    periode: "Mai 2023 — Juil. 2023",
    poste: "Assistant développeur web",
    org: "NSIA Banque",
    lieu: "Cotonou",
    tag: "BANQUE",
    points: [
      "Refonte de la page d'accueil d'un webmail en React pour améliorer l'expérience utilisateur.",
      "Mise en place de l'identification et de l'authentification via Keycloak.",
    ],
  },
  {
    periode: "Janv. 2023 — Avr. 2023",
    poste: "Développeur web front",
    org: "Service Sécurité-Surveillance",
    lieu: "Cotonou",
    tag: "PRODUIT",
    points: [
      "Mise à jour d'un site web développé en React et Symfony.",
      "Création et maintenance des pages web de l'entreprise.",
    ],
  },
  {
    periode: "Août 2021 — Juil. 2022",
    poste: "Maintenance des infrastructures",
    org: "DGTCP",
    lieu: "Cotonou",
    tag: "INFRA",
    points: [
      "Gestion des incidents matériels et résolution de pannes sur l'ensemble du parc.",
      "Mise à jour des équipements et des logiciels.",
    ],
  },
];

const WEB_STACK = ["Next.js", "React.js", "Supabase", "Tailwind CSS"];

const REALISATIONS = [
  {
    id: "WEB-01",
    titre: "Sip & Read — Saison 2",
    url: "https://sipandread.space/",
    resume: "Plateforme événementielle dédiée à Sip & Read, une expérience culturelle immersive mêlant littérature, rencontres et divertissement. Le site propose un compte à rebours interactif, le programme détaillé, une présentation des partenaires et une bibliothèque numérique privée accessible par code.",
    stack: ["Événement culturel", "Bibliothèque privée", ...WEB_STACK],
  },
  {
    id: "WEB-02",
    titre: "NL Real Estate B.V.",
    url: "https://nlrealestate.agency/",
    resume: "Plateforme immobilière en néerlandais pour rechercher et louer un logement aux Pays-Bas. Le catalogue dynamique se filtre par ville, budget, nombre de chambres et type de logement. Les utilisateurs peuvent envoyer des demandes de visite et de réservation depuis le site.",
    stack: ["Immobilier", "Recherche multicritère", ...WEB_STACK],
  },
  {
    id: "WEB-03",
    titre: "Vastgoed Beheer B.V.",
    url: "https://vastgoedbeheernl.agency/",
    resume: "Plateforme immobilière pour une agence basée à Rotterdam. Elle présente des logements dans plusieurs villes néerlandaises, avec des fiches descriptives, des filtres avancés et des demandes de visite ou de réservation intégrées au parcours de recherche.",
    stack: ["Immobilier", "Catalogue de logements", ...WEB_STACK],
  },
  {
    id: "WEB-04",
    titre: "Locavia — Plateforme de location",
    url: "https://locavia.agency/",
    resume: "Plateforme de location en France qui présente des chalets, villas, appartements meublés et mobil-homes. Les visiteurs explorent les propriétés par catégorie et destination, affinent leur recherche et envoient une demande de visite ou de réservation.",
    stack: ["Location", "Navigation par destination", ...WEB_STACK],
  },
  {
    id: "WEB-05",
    titre: "Marius Abadahoué — Patati Patata",
    url: "https://marius-abadahoue-showcase.netlify.app/",
    resume: "Site vitrine de Marius Abadahoué, surnommé « Patati Patata », figure du bodybuilding béninois et champion du monde WFF 2026. Il présente son parcours sportif et ses accomplissements au public, aux partenaires et aux passionnés de fitness.",
    stack: ["Site vitrine", "Parcours sportif", ...WEB_STACK],
  },
  {
    id: "APP-01",
    titre: "Plateforme collaborative — appels d'offres",
    resume:
      "Suivi et gestion en temps réel des dossiers d'appel d'offres : automatisation des étapes, tableaux de bord interactifs et accès sécurisé, déployée en interne.",
    stack: ["React", "Node JS", "MongoDB", "Keycloak"],
  },
  {
    id: "APP-02",
    titre: "Gestion de présence des employés",
    resume:
      "Application de pointage et de suivi des présences : saisie quotidienne, historique par employé et restitution pour les équipes RH.",
    stack: ["React", "Express", "MySQL"],
  },
];

const FORMATION = [
  { d: "2023 — 2025", t: "Master of Science Pro — Cybersécurité", e: "Epitech Bénin, Cotonou" },
  { d: "2022 — 2023", t: "Année préparatoire au Master", e: "Epitech Bénin, Cotonou" },
  { d: "2019 — 2022", t: "Licence Réseaux et Génie Logiciel", e: "Pigier Bénin, Cotonou" },
  { d: "2018", t: "Baccalauréat série D", e: "CS La Merveilleuse, Porto-Novo" },
];

const CERTIFS = [
  {
    d: "Juin 2025",
    t: "Certification professionnelle RNCP niveau 7",
    p: "Gestion et suivi de projets en AMOA dans le secteur IT. Audit des infrastructures pour garantir la conformité et la sécurité des SI.",
  },
  { d: "2025", t: "Certificat MSc Sécurité", p: "Epitech Bénin." },
];

const QUALITES = ["Créativité", "Ponctualité", "Régularité", "Esprit d'équipe", "Capacité d'écoute", "Ouverture d'esprit", "Esprit critique"];
const HOBBIES = ["Jeux vidéo (COD, Genshin Impact)", "Basketball", "Musique", "Lecture"];

/* ------------------------------------------------------------------ */
/*  HOOKS / UTILITAIRES                                                */
/* ------------------------------------------------------------------ */

function useReduced() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const h = (e) => setR(e.matches);
    m.addEventListener?.("change", h);
    return () => m.removeEventListener?.("change", h);
  }, []);
  return r;
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [vu, setVu] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setVu(true)),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`rv ${vu ? "rv-on" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* Décrypte un texte : glyphes aléatoires -> texte final */
function Decrypt({ text, className = "", speed = 26 }) {
  const reduced = useReduced();
  const [out, setOut] = useState(reduced ? text : "");
  const done = useRef(false);
  useEffect(() => {
    if (reduced) { setOut(text); return; }
    if (done.current) return;
    done.current = true;
    const glyph = "!<>-_\\/[]{}=+*^?#01ABCDEF";
    let frame = 0;
    const total = text.length;
    let timer;
    const step = () => {
      frame++;
      const revealed = Math.floor(frame / 2);
      let s = "";
      for (let i = 0; i < total; i++) {
        if (text[i] === " ") { s += " "; continue; }
        s += i < revealed ? text[i] : glyph[Math.floor(Math.random() * glyph.length)];
      }
      setOut(s);
      if (revealed <= total) timer = setTimeout(() => requestAnimationFrame(step), speed);
      else setOut(text);
    };
    step();
    return () => clearTimeout(timer);
  }, [text, reduced, speed]);
  return <span className={className}>{out}</span>;
}

/* Compteur animé au scroll */
function Count({ to, suffix = "" }) {
  const reduced = useReduced();
  const ref = useRef(null);
  const [n, setN] = useState(reduced ? to : 0);
  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let started = false;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting && !started) {
          started = true;
          const t0 = performance.now();
          const tick = (t) => {
            const p = Math.min(1, (t - t0) / 1100);
            setN(Math.round((1 - Math.pow(1 - p, 3)) * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, reduced]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* Canvas pluie de code (Matrix) discret en fond de hero */
function CodeRain() {
  const ref = useRef(null);
  const reduced = useReduced();
  useEffect(() => {
    if (reduced) return;
    const cvs = ref.current;
    if (!cvs) return;
    const ctx = cvs.getContext("2d");
    let w, h, cols, drops, raf, last = 0;
    const glyphs = "01<>[]{}#$/\\=+*ABCDEF01".split("");
    const font = 14;
    const resize = () => {
      const p = cvs.parentElement;
      w = cvs.width = p.offsetWidth;
      h = cvs.height = p.offsetHeight;
      cols = Math.max(1, Math.floor(w / font));
      drops = Array(cols).fill(0).map(() => Math.random() * -(h / font));
    };
    resize();
    window.addEventListener("resize", resize);
    const draw = (t) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 55) return;
      last = t;
      ctx.fillStyle = "rgba(4,10,14,0.14)";
      ctx.fillRect(0, 0, w, h);
      ctx.font = `${font}px 'JetBrains Mono', monospace`;
      for (let i = 0; i < cols; i++) {
        const txt = glyphs[Math.floor(Math.random() * glyphs.length)];
        const x = i * font;
        const y = drops[i] * font;
        ctx.fillStyle = Math.random() > 0.96 ? "rgba(80,255,190,0.9)" : "rgba(0,224,168,0.32)";
        ctx.fillText(txt, x, y);
        if (y > h && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.5;
      }
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [reduced]);
  return <canvas ref={ref} className="rain" aria-hidden="true" />;
}

function Eyebrow({ children, num }) {
  return (
    <div className="eyebrow mono">
      <span className="eyebrow-num">{num}</span>
      <span className="eyebrow-caret">&gt;</span>
      <span>{children}</span>
      <span className="eyebrow-rule" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function Portfolio({ page = "accueil", photo = null }) {
  const reduced = useReduced();
  const [filtre, setFiltre] = useState("Tout");
  const [typeProjet, setTypeProjet] = useState("Tous");
  const [recherche, setRecherche] = useState("");
  const [scan, setScan] = useState(0);
  const [bootN, setBootN] = useState(0);

  useEffect(() => {
    if (page !== "accueil") return;
    if (reduced) { setBootN(BOOT.length); return; }
    let i = 0;
    const id = setInterval(() => {
      i++; setBootN(i);
      if (i >= BOOT.length) clearInterval(id);
    }, 420);
    return () => clearInterval(id);
  }, [page, reduced]);

  useEffect(() => {
    if (page !== "parc") return;
    if (reduced) { setScan(100); return; }
    let raf; const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1600);
      setScan(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [page, reduced]);

  const liste = filtre === "Tout" ? PARC : PARC.filter((s) => s.d === filtre);
  const query = recherche.trim().toLocaleLowerCase("fr");
  const projets = REALISATIONS.filter((projet) => {
    const type = projet.url ? "Sites web" : "Applications internes";
    const texte = [projet.titre, projet.resume, ...projet.stack].join(" ").toLocaleLowerCase("fr");
    return (typeProjet === "Tous" || typeProjet === type) && texte.includes(query);
  });
  const nbDomaines = new Set(PARC.map((s) => s.d)).size;

  return (
    <div className="pf">
      <header className="status">
        <div className="wrap bar">
          <div className="flex min-w-0 items-center gap-2">
            <span className="dot shrink-0" />
            <Link className="brand" href="/" aria-current={page === "accueil" ? "page" : undefined}>{ME.handle}@secure</Link>
            <span className="hidden md:inline" style={{ color: "var(--muted)" }}>· session chiffrée</span>
          </div>
          <nav aria-label="Navigation principale" className="flex shrink-0 items-center gap-3 md:gap-5">
            <Link className="navlink" href="/parc" aria-current={page === "parc" ? "page" : undefined}>Parc</Link>
            <Link className="navlink" href="/parcours" aria-current={page === "parcours" ? "page" : undefined}>Parcours</Link>
            <Link className="navlink nav-projects" href="/projets" aria-current={page === "projets" ? "page" : undefined}>Projets</Link>
            <Link className="navlink" href="/contact" aria-current={page === "contact" ? "page" : undefined}>Contact</Link>
          </nav>
        </div>
      </header>

      <main>
      {page === "accueil" && <>
      <section className="hero">
        <CodeRain />
        <div className="wrap hero-grid">
          <div>
            <div className="role-line mono">
              <span className="on">[SEC]</span> {ME.role} · {ME.ville}
            </div>
            <h1 className="display name">
              <span className="l1"><Decrypt text={ME.prenom} speed={40} /></span>
              <span className="l2"><Decrypt text={ME.nom} speed={30} /></span>
            </h1>
            <p className="thesis">
              J'<b>audite les parcs informatiques</b>, je cadre les projets en <b>AMOA</b>,
              puis je construis l'application sécurisée qui va avec.
            </p>
            <div className="btns">
              <Link className="btn btn-solid" href="/projets">&gt; Voir les projets</Link>
              <Link className="btn btn-ghost" href="/contact">Me contacter</Link>
            </div>
          </div>

          <div className="terminal">
            <div className="term-bar">
              <span className="term-dot" style={{ background: "#FF5C7A" }} />
              <span className="term-dot" style={{ background: "#FFC24B" }} />
              <span className="term-dot" style={{ background: "#00E0A8" }} />
              <span style={{ marginLeft: 8 }}>~/profil/{ME.handle}</span>
            </div>
            <div className="portrait">
              {photo ? (
                <img src={photo} alt={`${ME.prenom} ${ME.nom}`} />
              ) : (
                <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
                  <rect width="200" height="200" fill="#0A1319" />
                  <circle cx="100" cy="78" r="32" fill="#00E0A8" opacity=".25" />
                  <path d="M36 200c0-38 28-62 64-62s64 24 64 62z" fill="#00E0A8" opacity=".25" />
                  <text x="100" y="186" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" letterSpacing="3" fill="#00E0A8">ZW</text>
                </svg>
              )}
              {!reduced && <div className="scanline" />}
              <span className="id-badge mono">ID · {ME.handle}</span>
            </div>
            <div className="term-body">
              {BOOT.slice(0, bootN).map((l, i) => (
                <div className="term-line" key={i}>
                  {l.startsWith("[ ok ]") ? (
                    <><span className="ok">[ ok ]</span>{l.slice(6)}</>
                  ) : l.startsWith("[scan]") ? (
                    <><span className="scn">[scan]</span>{l.slice(6)}</>
                  ) : (
                    <span className="lbl">{l}</span>
                  )}
                </div>
              ))}
              {bootN >= BOOT.length && (
                <div className="term-line"><span className="ok">$</span><span className="cursor" /></div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 92 }}>
        <Reveal>
          <div className="stats">
            {STATS.map((s) => (
              <div className="stat" key={s.k}>
                <div className="stat-v"><Count to={s.v} suffix={s.suf} /></div>
                <div className="stat-k">{s.k}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      </>}

      {page === "parc" &&
      <section className="wrap inner-page">
        <h1 className="page-title">Compétences</h1>
        <Reveal>
          <Eyebrow num="01">Scan du parc — compétences</Eyebrow>
          <div className="inv">
            <div className="inv-head">
              <span>relevé_technique :: {ME.handle}</span>
              <span className="st">{scan < 100 ? `analyse ${scan}%` : `${PARC.length} modules vérifiés`}</span>
            </div>
            <div className="scanbar"><i style={{ width: `${scan}%` }} /></div>
            <div className="chips">
              {DOMAINES.map((d) => (
                <button key={d} className={`chip ${filtre === d ? "chip-on" : ""}`} aria-pressed={filtre === d} onClick={() => setFiltre(d)}>
                  {d}
                </button>
              ))}
            </div>
            <div>
              {liste.map((s, i) => (
                <div className="row" key={s.n} style={{ animationDelay: `${i * 30}ms` }}>
                  <span className="row-i">{String(i + 1).padStart(2, "0")}</span>
                  <span className="row-n">{s.n}</span>
                  <span className="row-d">{s.d}</span>
                  <span className="gauge" aria-label={`niveau ${s.lvl} sur 3`}>
                    {[1, 2, 3].map((k) => <span key={k} className={k <= s.lvl ? "on" : ""} />)}
                  </span>
                </div>
              ))}
            </div>
            <div className="inv-foot">
              <span>{liste.length} / {PARC.length} modules · {nbDomaines} domaines</span>
              <span>jauge : notions · solide · courant</span>
            </div>
          </div>
        </Reveal>
      </section>

      }

      {page === "parcours" && <>
      <section className="wrap inner-page">
        <h1 className="page-title">Parcours professionnel</h1>
        <Reveal><Eyebrow num="02">Journal — parcours professionnel</Eyebrow></Reveal>
        {PARCOURS.map((j) => (
          <Reveal key={j.periode + j.poste}>
            <article className="job">
              <div>
                <div className="job-date">{j.periode}</div>
                <span className="tag">{j.tag}</span>
              </div>
              <div>
                <h3 className="job-title">{j.poste}</h3>
                <div className="job-org">{j.org} — {j.lieu}</div>
                <ul className="job-pts">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="wrap" style={{ paddingBottom: 92 }}>
        <div className="grid md:grid-cols-2 gap-12">
          <Reveal>
            <Eyebrow num="04">Habilitations — formation</Eyebrow>
            {FORMATION.map((f) => (
              <div className="li" key={f.t}>
                <div className="li-d">{f.d}</div>
                <div className="li-t">{f.t}</div>
                <div className="li-e">{f.e}</div>
              </div>
            ))}
          </Reveal>
          <Reveal>
            <Eyebrow num="05">Certifications</Eyebrow>
            {CERTIFS.map((c) => (
              <div className="li" key={c.t}>
                <div className="li-d">{c.d}</div>
                <div className="li-t">{c.t}</div>
                <p style={{ color: "var(--muted)", fontSize: "14px", margin: "6px 0 0" }}>{c.p}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 20 }}>
        <Reveal>
          <Eyebrow num="06">Signature — hors écran</Eyebrow>
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <div className="k" style={{ marginBottom: 12 }}>Manière de travailler</div>
              <div className="flex flex-wrap gap-2">{QUALITES.map((q) => <span className="pill" key={q}>{q}</span>)}</div>
            </div>
            <div>
              <div className="k" style={{ marginBottom: 12 }}>Centres d'intérêt</div>
              <div className="flex flex-wrap gap-2">{HOBBIES.map((h) => <span className="pill" key={h}>{h}</span>)}</div>
            </div>
          </div>
        </Reveal>
      </section>

      </>}

      {page === "projets" &&
      <section className="wrap inner-page">
        <h1 className="page-title">Projets</h1>
        <div className="project-controls">
          <label>
            Rechercher un projet
            <input type="search" value={recherche} placeholder="Ex. immobilier" onChange={(event) => setRecherche(event.target.value)} />
          </label>
          <div className="chips" role="group" aria-label="Type de projet">
            {["Tous", "Sites web", "Applications internes"].map((type) => (
              <button type="button" key={type} className={`chip ${typeProjet === type ? "chip-on" : ""}`} aria-pressed={typeProjet === type} onClick={() => setTypeProjet(type)}>
                {type}
              </button>
            ))}
          </div>
        </div>
        <p className="project-result" role="status">{projets.length === 0 ? "Aucun projet trouvé." : `${projets.length} projet${projets.length > 1 ? "s" : ""}`}</p>
        <div className="project-grid grid md:grid-cols-2">
          {projets.map((p) => (
            <Reveal key={p.id}>
              <article className="proj">
                <div className="proj-id mono">// {p.id}</div>
                <h3>{p.titre}</h3>
                <p style={{ color: "var(--muted)", fontSize: "14.5px", margin: 0 }}>{p.resume}</p>
                <div className="stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                {p.url && (
                  <div className="project-action">
                    <a
                      className="project-link"
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visiter le site de ${p.titre} (nouvel onglet)`}
                    >
                      Visiter le site <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      }

      {page === "contact" &&
      <section className="wrap inner-page">
          <h1 className="page-title">Contact</h1>
          <a className="big" href={`mailto:${ME.email}`}>{ME.email}</a>
          <div className="grid md:grid-cols-2 gap-8" style={{ marginTop: 52 }}>
            <div>
              <div className="k">Téléphone</div>
              <a href={`tel:${ME.telRaw}`} style={{ fontSize: 15, color: "var(--txt)" }}>{ME.tel}</a>
            </div>
            <div>
              <div className="k">Email école</div>
              <a href={`mailto:${ME.emailEcole}`} style={{ fontSize: 15, color: "var(--txt)", wordBreak: "break-all" }}>{ME.emailEcole}</a>
            </div>
            <div>
              <div className="k">LinkedIn</div>
              <a href={ME.linkedin} target="_blank" rel="noopener noreferrer" style={{ fontSize: 15, color: "var(--txt)", wordBreak: "break-all" }}>linkedin.com/in/zola-zéric-wendeou-79bb55253/</a>
            </div>
            <div>
              <div className="k">GitHub</div>
              <a href={ME.github} target="_blank" rel="noopener noreferrer" style={{ fontSize: 15, color: "var(--txt)" }}>github.com/Medellin20</a>
            </div>
          </div>
      </section>
      }
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-content">
            <div>
              <p className="footer-name">{ME.prenom} {ME.nom}</p>
              <p className="footer-role">{ME.role}</p>
            </div>
            <nav className="footer-links" aria-label="Liens professionnels">
              <a className="footer-email" href={`mailto:${ME.email}`}>{ME.email}</a>
              {[
                { name: "LinkedIn", url: ME.linkedin },
                { name: "GitHub", url: ME.github },
              ].map(({ name, url }) => (
                <a
                  key={name}
                  className="footer-profile mono"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} (nouvel onglet)`}
                >
                  {name} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </div>
          <p className="footer-copyright mono">© {new Date().getFullYear()} {ME.prenom} {ME.nom}</p>
        </div>
      </footer>
    </div>
  );
}
