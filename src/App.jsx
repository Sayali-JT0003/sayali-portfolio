import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import {
  FaGithub, FaLinkedinIn, FaEnvelope, FaLocationDot, FaArrowRight, FaArrowUpRightFromSquare,
  FaXmark, FaChevronLeft, FaChevronRight, FaRegCopy, FaCheck, FaBriefcase, FaGraduationCap,
} from "react-icons/fa6";
import {
  SiLaravel, SiPhp, SiMysql, SiTailwindcss, SiAlpinedotjs, SiRedis, SiBootstrap, SiJquery,
  SiJavascript, SiHtml5, SiGit, SiGithub, SiWhatsapp, SiPwa, SiNpm, SiClaude,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import {
  LuHouse, LuPanelsTopLeft, LuLayoutDashboard, LuBoxes, LuContact, LuCodeXml, LuArrowRight, LuRocket,
  LuMessageCircle, LuActivity, LuLayers, LuHeart, LuFolder, LuChevronLeft, LuRotateCw, LuCircleX,
  LuTriangleAlert, LuSmile,
} from "react-icons/lu";
import { profile, projects, experience, education, skills } from "./data";
import "./App.css";

const NAV = [
  { id: "home", label: "Home", Icon: LuHouse },
  { id: "projects", label: "Projects", Icon: LuPanelsTopLeft },
  { id: "experience", label: "Experience", Icon: LuLayoutDashboard },
  { id: "skills", label: "Skills", Icon: LuBoxes },
  { id: "contact", label: "Contact", Icon: LuContact },
];

const STACK = [
  { Icon: SiLaravel, name: "Laravel", color: "#ff2d20" },
  { Icon: SiPhp, name: "PHP 8", color: "#8892bf" },
  { Icon: SiMysql, name: "MySQL", color: "#4f9cc4" },
  { Icon: SiTailwindcss, name: "Tailwind CSS", color: "#38bdf8" },
  { Icon: SiAlpinedotjs, name: "Alpine.js", color: "#77c1d2" },
  { Icon: SiRedis, name: "Redis", color: "#ff4438" },
  { Icon: FaAws, name: "AWS S3", color: "#ff9900" },
  { Icon: SiBootstrap, name: "Bootstrap", color: "#a970ff" },
  { Icon: SiJavascript, name: "JavaScript", color: "#f7df1e" },
  { Icon: SiJquery, name: "jQuery", color: "#4ea9e6" },
  { Icon: SiHtml5, name: "HTML5", color: "#e34f26" },
  { Icon: SiWhatsapp, name: "WhatsApp API", color: "#25d366" },
  { Icon: SiPwa, name: "PWA", color: "#a78bfa" },
  { Icon: SiGit, name: "Git", color: "#f05032" },
  { Icon: SiGithub, name: "GitHub", color: "#e6edf3" },
  { Icon: SiNpm, name: "npm", color: "#cb3837" },
  { Icon: SiClaude, name: "Claude Code", color: "#d97757" },
];

const FILTERS = [
  { id: "all", label: "All work" },
  { id: "app", label: "Web apps" },
  { id: "web", label: "Websites" },
];

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ── HOOKS ─────────────────────────────────────────────────────────────────────

/** Blocks copy / right-click / drag (kept from the original site). */
function useDisableInteractions() {
  useEffect(() => {
    const prevent = (e) => e.preventDefault();
    const events = ["contextmenu", "copy", "cut", "paste", "selectstart", "dragstart"];
    events.forEach((ev) => document.addEventListener(ev, prevent));
    return () => events.forEach((ev) => document.removeEventListener(ev, prevent));
  }, []);
}

/** True once the element has entered the viewport (observes only once). */
function useInView(options) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setInView(true); return; }
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px", ...options });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// ── NAVBAR ────────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const barRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 860 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "nav--solid" : ""} ${open ? "nav--open" : ""}`}>
      <div className="nav__inner">
        <div className="nav__left">
          <span className="dots nav__dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="nav__code" aria-hidden="true"><LuCodeXml /></span>
          <a href="#home" className="nav__brand" aria-label="Sayali Thombare, back to top">
            <span className="nav__logo" aria-hidden="true">{"{ }"}</span>
            <span className="nav__name">&lt;Sayali /&gt;</span>
          </a>
        </div>

        <nav aria-label="Primary">
          <ul className="nav__links" id="nav-menu">
            {NAV.map((n, i) => (
              <li key={n.id} style={{ "--i": i }}>
                <a
                  href={`#${n.id}`}
                  className={active === n.id ? "is-active" : ""}
                  aria-current={active === n.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <n.Icon aria-hidden="true" /> {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__right">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile"><FaGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile"><FaLinkedinIn /></a>
          <a href="#contact" className="btn btn--sm nav__hire">Hire me <LuArrowRight aria-hidden="true" /></a>
          <button
            className="nav__burger"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="nav-menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
      <div className="nav__progress" ref={barRef} aria-hidden="true" />
    </header>
  );
}

// ── HERO ──────────────────────────────────────────────────────────────────────

const HERO_STATS = [
  { Icon: LuRocket, tone: "cyan", value: 2, suffix: "+", label: "Years Experience" },
  { Icon: LuLayers, tone: "indigo", value: 8, suffix: "+", label: "Projects Delivered" },
  { Icon: LuCodeXml, tone: "blue", text: "Laravel | PHP | MySQL", label: "Tech I Love" },
  { Icon: LuHeart, tone: "rose", value: 100, suffix: "%", label: "Dedication" },
];

// PHP snippet shown in the hero editor: [className, text] tokens per line.
const CODE = [
  [["c-tag", "<?php"]],
  [],
  [["c-kw", "namespace "], ["c-cls", "App\\Http\\Controllers"], ["c-pn", ";"]],
  [],
  [["c-kw", "class "], ["c-cls", "DeveloperController "], ["c-kw", "extends "], ["c-cls", "Controller"]],
  [["c-pn", "{"]],
  [["", "    "], ["c-kw", "public function "], ["c-fn", "createAmazing"], ["c-pn", "()"]],
  [["", "    "], ["c-pn", "{"]],
  [["", "        "], ["c-kw", "return "], ["c-fn", "response"], ["c-pn", "()->"], ["c-fn", "json"], ["c-pn", "(["]],
  [["", "            "], ["c-key", "'message'"], ["c-pn", " => "], ["c-str", "'Let\u2019s Build Together!'"], ["caret", ""]],
  [["", "        "], ["c-pn", "]);"]],
  [["", "    "], ["c-pn", "}"]],
  [["c-pn", "}"]],
];

function CountUp({ value, decimals = 0, prefix = "", suffix = "" }) {
  const [ref, inView] = useInView();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reducedMotion()) { setN(value); return; }
    let raf; const start = performance.now(); const dur = 1300;
    const step = (t) => {
      const p = Math.min(1, (t - start) / dur);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <span ref={ref}>{prefix}{n.toFixed(decimals)}{suffix}</span>;
}

function CodeEditor() {
  return (
    <div className="editor" role="img" aria-label="Code editor showing a Laravel DeveloperController that returns 'Let's Build Together!'">
      <div className="editor__bar" aria-hidden="true">
        <span className="dots"><i /><i /><i /></span>
      </div>
      <div className="editor__tools" aria-hidden="true">
        <LuChevronLeft /><LuRotateCw />
        <span className="editor__path"><LuFolder /> app/Http/Controllers</span>
      </div>
      <pre className="editor__code" aria-hidden="true">
        {CODE.map((line, i) => (
          <span className="editor__line" key={i} style={{ "--i": i }}>
            <span className="editor__ln">{i + 1}</span>
            <code>
              {line.map(([cls, txt], j) =>
                cls === "caret" ? <span key={j} className="caret" /> : <span key={j} className={cls}>{txt}</span>
              )}
            </code>
          </span>
        ))}
      </pre>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__arc" aria-hidden="true" />
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="badge anim" style={{ "--d": "0ms" }}>
            <span className="badge__dot" /> Available for Opportunities
            <LuActivity className="badge__pulse" aria-hidden="true" />
          </p>
          <h1 id="hero-title" className="hero__title anim" style={{ "--d": "60ms" }}>
            Hi, I'm <span className="grad">Sayali</span><span className="title-caret" aria-hidden="true" />
            <span className="hero__title-sub">
              I turn ideas into <span className="hl">powerful</span> web applications.
            </span>
          </h1>
          <p className="hero__lead anim" style={{ "--d": "140ms" }}>
            Full stack developer with 2+ years of experience in PHP, Laravel (9–12), and MySQL.
            I build scalable solutions like CRM, booking portals, and healthcare systems.
          </p>
          <div className="hero__cta anim" style={{ "--d": "220ms" }}>
            <a href="#projects" className="btn btn--lg">
              <LuRocket aria-hidden="true" /> View My Work <LuArrowRight aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--ghost btn--lg">
              <LuMessageCircle aria-hidden="true" /> Let's Talk
            </a>
            <div className="hero__social">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><FaLinkedinIn /></a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><FaGithub /></a>
              <a href={`mailto:${profile.email}`} aria-label="Send an email"><FaEnvelope /></a>
            </div>
          </div>
        </div>

        <div className="hero__visual anim" style={{ "--d": "120ms" }}>
          <span className="deco deco--1" aria-hidden="true" />
          <span className="deco deco--2" aria-hidden="true" />
          <div className="editor-wrap">
            <CodeEditor />
            <div className="editor-tag" aria-hidden="true">
              <LuCodeXml /> Full Stack Developer <span className="editor-tag__dot" />
            </div>
          </div>
        </div>
      </div>

      <ul className="stats" aria-label="Highlights">
        {HERO_STATS.map((s, i) => (
          <Reveal as="li" key={s.label} className={`stat stat--${s.tone}`} delay={i * 80}>
            <span className="stat__icon" aria-hidden="true"><s.Icon /></span>
            <span className="stat__txt">
              <span className="stat__label">{s.label}</span>
              <strong className={`stat__value ${s.text ? "stat__text" : ""}`}>{s.text || <CountUp {...s} />}</strong>
            </span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function StackMarquee() {
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {STACK.map(({ Icon, name, color }) => (
        <li key={name}><Icon style={{ color }} aria-hidden="true" />{name}</li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee__track">{row(false)}{row(true)}</div>
    </div>
  );
}

// ── PROJECTS ──────────────────────────────────────────────────────────────────

const imgSrc = (slug) => ({
  src: `/projects/${slug}-sm.webp`,
  srcSet: `/projects/${slug}-sm.webp 640w, /projects/${slug}.webp 1200w`,
});

function StatusPill({ status }) {
  return status === "ongoing" ? (
    <span className="status status--ongoing"><span className="status__dot" />In progress</span>
  ) : (
    <span className="status status--live"><span className="status__dot" />Live</span>
  );
}

function Browser({ p, sizes, eager }) {
  return (
    <div className="browser">
      <div className="browser__bar" aria-hidden="true">
        <i /><i /><i /><span>{p.domain}</span>
      </div>
      <div className="browser__view">
        <img
          {...imgSrc(p.slug)}
          sizes={sizes}
          alt={`Screenshot of ${p.title} (${p.domain})`}
          width="1200"
          height="568"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    </div>
  );
}

// Each tile gets a different structure so the grid never feels repetitive.
const TILE_VARIANTS = ["top", "rise", "tilt"];

function ProjectTile({ project: p, index, onOpen, variant: forced }) {
  const variant = forced || TILE_VARIANTS[index % TILE_VARIANTS.length];
  return (
    <article className={`tile tile--${variant}`} style={{ "--accent": p.accent, "--i": index }}>
      <div className="tile__bg" aria-hidden="true" />
      <div className="tile__head">
        <div className="pcard__meta">
          <span className="pcard__tag">{p.tag}</span>
          <StatusPill status={p.status} />
        </div>
        <span className="tile__arrow" aria-hidden="true"><FaArrowRight /></span>
      </div>
      <div className="tile__shot">
        <Browser p={p} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 380px" />
      </div>
      <div className="tile__text">
        <h3 className="tile__title">
          <button type="button" className="pcard__open" onClick={() => onOpen(p.slug)}>
            {p.title}
          </button>
        </h3>
        <p className="tile__sub">{p.subtitle}</p>
        {variant === "side" && (
          <ul className="chips tile__chips" aria-label="Tech stack">
            {p.tech.slice(0, 3).map((t) => <li key={t}>{t}</li>)}
            {p.tech.length > 3 && <li className="chips__more">+{p.tech.length - 3}</li>}
          </ul>
        )}
        <div className="tile__foot">
          <span className="tile__period">{p.period}</span>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="pcard__live"
            aria-label={`Open ${p.title} live site in a new tab`}
          >
            Live site <FaArrowUpRightFromSquare aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

function TileGrid({ list, onOpen, variant }) {
  const [ref, inView] = useInView({ threshold: 0.05 });
  return (
    <div ref={ref} className={`tiles ${variant ? `tiles--${variant}` : ""} ${inView ? "is-in" : ""}`}>
      {list.map((p, i) => <ProjectTile key={p.slug} project={p} index={i} onOpen={onOpen} variant={variant} />)}
    </div>
  );
}

function ProjectModal({ list, slug, onClose, onNav }) {
  const idx = list.findIndex((p) => p.slug === slug);
  const p = list[idx];
  const closeRef = useRef(null);
  const [closing, setClosing] = useState(false);

  const close = useCallback(() => {
    if (reducedMotion()) return onClose();
    setClosing(true);
    setTimeout(onClose, 220);
  }, [onClose]);

  useEffect(() => {
    const prevFocus = document.activeElement;
    document.body.classList.add("no-scroll");
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.classList.remove("no-scroll");
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
      if (e.key === "Tab") {
        const nodes = document.querySelectorAll(".modal a, .modal button");
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, onNav]);

  if (!p) return null;

  return createPortal(
    <div className={`modal-wrap ${closing ? "is-closing" : ""}`} onClick={close}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        style={{ "--accent": p.accent }}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="modal__close" onClick={close} aria-label="Close project details">
          <FaXmark />
        </button>

        <div className="modal__shot" key={p.slug}>
          <div className="modal__chrome" aria-hidden="true">
            <i /><i /><i /><span>{p.domain}</span>
          </div>
          <img
            src={`/projects/${p.slug}.webp`}
            alt={`Screenshot of ${p.title} (${p.domain})`}
            width="1200"
            height="568"
            decoding="async"
          />
        </div>

        <div className="modal__body" key={`b-${p.slug}`}>
          <div className="pcard__meta">
            <span className="pcard__tag">{p.tag}</span>
            <StatusPill status={p.status} />
            <span className="pcard__period">{p.period}</span>
          </div>
          <h3 id="modal-title" className="modal__title">{p.title}</h3>
          <p className="modal__sub">{p.subtitle}</p>
          <p className="modal__summary">{p.summary}</p>
          <h4 className="modal__h">What I built</h4>
          <ul className="modal__list">
            {p.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <h4 className="modal__h">Tech stack</h4>
          <ul className="chips chips--lg">
            {p.tech.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="modal__foot">
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn--accent">
              Visit {p.domain} <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
            <div className="modal__nav">
              <button onClick={() => onNav(-1)} aria-label="Previous project"><FaChevronLeft /></button>
              <span>{idx + 1} / {list.length}</span>
              <button onClick={() => onNav(1)} aria-label="Next project"><FaChevronRight /></button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

function Projects() {
  const [filter, setFilter] = useState("all");
  const [openSlug, setOpenSlug] = useState(null);

  const list = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );
  const featured = list.filter((p) => p.featured);
  const rest = list.filter((p) => !p.featured);
  const count = (id) => (id === "all" ? projects.length : projects.filter((p) => p.category === id).length);

  const onNav = useCallback(
    (dir) =>
      setOpenSlug((cur) => {
        const i = list.findIndex((p) => p.slug === cur);
        return list[(i + dir + list.length) % list.length].slug;
      }),
    [list]
  );

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <Reveal className="section__head section__head--row">
        <div>
          <p className="eyebrow">selected work · 2024 – 2026</p>
          <h2 id="projects-title" className="section__title">
            Projects that are <em className="grad">live in production</em>
          </h2>
        </div>
        <div className="filters" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`filter ${filter === f.id ? "is-active" : ""}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}<sup>{count(f.id)}</sup>
            </button>
          ))}
        </div>
      </Reveal>

      <div key={filter}>
        {featured.length > 0 && <TileGrid list={featured} onOpen={setOpenSlug} variant="side" />}
        {featured.length > 0 && rest.length > 0 && <p className="more-label">More projects</p>}
        <TileGrid list={rest} onOpen={setOpenSlug} />
      </div>

      {openSlug && (
        <ProjectModal list={list} slug={openSlug} onClose={() => setOpenSlug(null)} onNav={onNav} />
      )}
    </section>
  );
}

// ── EXPERIENCE & EDUCATION ────────────────────────────────────────────────────

function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="exp-title">
      <Reveal className="section__head">
        <p className="eyebrow">career &amp; education</p>
        <h2 id="exp-title" className="section__title">
          Where I've <em className="grad">worked &amp; learned</em>
        </h2>
      </Reveal>

      <div className="journey">
        <Reveal as="article" className="card exp">
          <div className="exp__head">
            <span className="icon-chip"><FaBriefcase aria-hidden="true" /></span>
            <div>
              <h3>{experience.title}</h3>
              <p className="exp__company">{experience.company} · {experience.place}</p>
            </div>
            <span className="exp__period"><span className="status__dot" />{experience.period}</span>
          </div>
          <ul className="exp__list">
            {experience.points.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
        </Reveal>

        <div className="edu">
          {education.map((e, i) => (
            <Reveal as="article" key={e.degree} className="card edu__item" delay={120 + i * 100}>
              <span className="icon-chip icon-chip--violet"><FaGraduationCap aria-hidden="true" /></span>
              <div>
                <p className="edu__date">{e.date}</p>
                <h3>{e.degree}</h3>
                <p className="edu__school">{e.school}</p>
              </div>
              <span className="edu__score">{e.score}</span>
            </Reveal>
          ))}
          <Reveal as="aside" className="card quote" delay={340}>
            <p>
              /** Clear communicator &amp; quick learner.<br />
              &nbsp;* Takes ownership of tasks until they're live. */
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ── SKILLS ────────────────────────────────────────────────────────────────────

function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <Reveal className="section__head">
        <p className="eyebrow">toolbox</p>
        <h2 id="skills-title" className="section__title">
          Skills &amp; <em className="grad">technologies</em>
        </h2>
      </Reveal>
      <div className="skills">
        {skills.map((s, i) => (
          <Reveal as="article" key={s.group} className="card skill" delay={(i % 3) * 80}>
            <div className="skill__tab" aria-hidden="true">
              <span className="skill__dot" style={{ background: s.color }} />
              {s.file}
              <span className="skill__x">×</span>
            </div>
            <h3 className="skill__title">
              <span className="skill__num">0{i + 1}</span>
              {s.group}
            </h3>
            <ul className="chips chips--code">
              {s.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ── CONTACT ───────────────────────────────────────────────────────────────────

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const el = document.createElement("textarea");
      el.value = profile.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <Reveal className="cta">
        <div className="cta__glow" aria-hidden="true" />
        <div className="cta__me">
          <div className="me">
            <div className="me__ring" aria-hidden="true" />
            <img
              src="/profile-sm.webp"
              srcSet="/profile-sm.webp 320w, /profile.webp 520w"
              sizes="(max-width: 860px) 200px, 260px"
              alt="Illustrated portrait of Sayali Thombare"
              width="320"
              height="426"
              loading="lazy"
              decoding="async"
            />
            <span className="me__status"><span className="status__dot" /> Available</span>
            <span className="me__chip me__chip--1" aria-hidden="true"><LuCodeXml /> PHP</span>
            <span className="me__chip me__chip--2" aria-hidden="true"><LuRocket /> Laravel</span>
          </div>
        </div>
        <div className="cta__body">
        <p className="cta__cmd" aria-hidden="true">
          <span className="tk-type">sayali@portfolio</span>:<span className="tk-var">~</span>$ <span className="tk-fn">./hire</span> <span className="tk-str">--role "full-stack"</span>
        </p>
        <h2 id="contact-title" className="cta__title">
          Have a role or project in mind?<br />
          <em className="grad">Let's build it.</em>
        </h2>
        <p className="cta__text">
          I'm open to full stack PHP / Laravel roles and freelance web projects. The quickest way to reach me is email.
        </p>
        <div className="cta__actions">
          <a href={`mailto:${profile.email}`} className="btn">
            <FaEnvelope aria-hidden="true" /> Email me
          </a>
          <button type="button" className="btn btn--ghost" onClick={copy} aria-live="polite">
            {copied ? <><FaCheck aria-hidden="true" /> Copied!</> : <><FaRegCopy aria-hidden="true" /> {profile.email}</>}
          </button>
        </div>
        <ul className="cta__links">
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn aria-hidden="true" /> {profile.linkedinHandle}
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> {profile.githubHandle}
            </a>
          </li>
          <li><span><FaLocationDot aria-hidden="true" /> {profile.location}</span></li>
        </ul>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Designed &amp; built by <strong>{profile.name}</strong></p>
      <a href="#home" className="footer__top">Back to top ↑</a>
    </footer>
  );
}

/** VS Code-style status bar pinned to the bottom of the viewport. */
function StatusBar() {
  return (
    <div className="statusbar" aria-hidden="true">
      <div className="statusbar__group">
        <span className="sb-item"><i className="sb-dot" /> main</span>
        <span className="sb-item"><LuCircleX /> 0 <LuTriangleAlert /> 0</span>
        <span className="sb-item sb-term">&gt; Ready to build something great...<span className="caret" /></span>
      </div>
      <div className="statusbar__group">
        <span className="sb-item sb-hide">UTF-8</span>
        <span className="sb-item sb-hide">LF</span>
        <span className="sb-item">PHP</span>
        <span className="sb-item">Laravel</span>
        <span className="sb-item"><LuSmile /></span>
      </div>
    </div>
  );
}

// ── VS CODE CURSOR ────────────────────────────────────────────────────────────

const TEXT_SEL = "p, h1, h2, h3, h4, li, pre, code, blockquote";
const LINK_SEL = "a, button, [role='tab'], label, input, textarea, select";

/** Editor-style cursor: caret + trailing ring. Mouse devices only, no React re-renders. */
function CodeCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || reducedMotion()) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    let mx = -100, my = -100, rx = -100, ry = -100, raf = 0, mode = "";

    const loop = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(mx - rx) + Math.abs(my - ry) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      const t = e.target;
      const next = t.closest?.(LINK_SEL) ? "link" : t.closest?.(TEXT_SEL) ? "text" : "";
      if (next !== mode) { mode = next; root.dataset.cursor = mode; }
      root.classList.add("cursor-on");
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => root.classList.remove("cursor-on");
    const onDown = () => root.classList.add("cursor-down");
    const onUp = () => root.classList.remove("cursor-down");

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor", "cursor-on", "cursor-down");
      delete root.dataset.cursor;
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);
  return (
    <>
      <div ref={ringRef} className="cur-ring" aria-hidden="true" />
      <div ref={dotRef} className="cur-dot" aria-hidden="true" />
    </>
  );
}

// ── APP ROOT ──────────────────────────────────────────────────────────────────

export default function App() {
  useDisableInteractions();
  return (
    <>
      <div className="bg" aria-hidden="true">
        <div className="bg__grid" />
        <div className="bg__orb bg__orb--1" />
        <div className="bg__orb bg__orb--2" />
        <div className="bg__orb bg__orb--3" />
      </div>
      <a href="#projects" className="skip">Skip to projects</a>
      <Navbar />
      <main>
        <Hero />
        <StackMarquee />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <StatusBar />
      <CodeCursor />
    </>
  );
}
