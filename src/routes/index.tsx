import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, Download, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { profile, projects, t, type Lang } from "@/content/site";
import logotype from "@/assets/faris-logotype.webp";

const ORBS = [
  { s: 220, x: "8%", y: "18%", d: 26, o: 0.18 },
  { s: 120, x: "72%", y: "10%", d: 32, o: 0.22 },
  { s: 300, x: "60%", y: "62%", d: 38, o: 0.12 },
  { s: 70, x: "30%", y: "75%", d: 22, o: 0.3 },
  { s: 40, x: "88%", y: "40%", d: 18, o: 0.4 },
  { s: 90, x: "45%", y: "30%", d: 28, o: 0.15 },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Faris Abdusalam — Front-End Developer Portfolio" },
      { name: "description", content: "Portfolio of Faris Abdusalam, a Front-End Developer skilled in Webflow, HTML5, CSS3 and JavaScript. Available in English and Arabic." },
      { property: "og:title", content: "Faris Abdusalam — Front-End Developer" },
      { property: "og:description", content: "Projects, CV and contact details of Front-End Developer Faris Abdusalam." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SECTIONS = ["home", "projects", "contact"] as const;
const DESC = {
  en: "Portfolio of Faris Abdusalam, a Front-End Developer skilled in Webflow, HTML5, CSS3 and JavaScript.",
  ar: "معرض أعمال فارس عبدالسلام، مطوّر واجهات أمامية يتقن Webflow و HTML5 و CSS3 و JavaScript.",
};

function Index() {
  const [lang, setLang] = useState<Lang>("en");
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const c = t[lang];

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "ar" || saved === "en") setLang(saved);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t[lang].metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", DESC[lang]);
  }, [lang]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const rv = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); rv.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => rv.observe(el));
    return () => { io.disconnect(); rv.disconnect(); };
  }, []);

  const switchLang = () => {
    const sec = document.getElementById(active);
    const offset = sec ? sec.getBoundingClientRect().top : 0;
    const next: Lang = lang === "en" ? "ar" : "en";
    setLang(next);
    localStorage.setItem("lang", next);
    requestAnimationFrame(() => {
      const s = document.getElementById(active);
      if (s) window.scrollTo({ top: window.scrollY + s.getBoundingClientRect().top - offset, behavior: "instant" as ScrollBehavior });
    });
  };

  const Toggle = ({ className = "" }: { className?: string }) => (
    <button
      type="button"
      onClick={switchLang}
      aria-label={c.toggleAria}
      lang={lang === "en" ? "ar" : "en"}
      className={`min-w-24 rounded-full border border-input px-4 py-2 text-sm text-foreground transition-colors hover:border-primary hover:text-primary ${lang === "en" ? "font-[IBM_Plex_Sans_Arabic]" : "font-[Manrope]"} ${className}`}
    >
      {c.toggle}
    </button>
  );

  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        {lang === "en" ? "Skip to content" : "تخطَّ إلى المحتوى"}
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <nav aria-label={lang === "en" ? "Main" : "الرئيسية"} className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <a href="#home" className="font-display text-xl tracking-wide text-foreground">
            {profile.name[lang]}
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${active === id ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {c.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Toggle />
            <button
              type="button"
              className="rounded-full border border-input p-2 text-foreground md:hidden"
              aria-label={open ? c.close : c.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
        {open && (
          <ul id="mobile-menu" className="border-t border-border px-5 py-4 md:hidden">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? "true" : undefined}
                  className={`flex items-center justify-between border-b border-border py-4 font-display text-2xl ${active === id ? "text-primary" : "text-foreground"}`}
                >
                  {c.nav[id]}
                  <ArrowRight className="size-5 flip-rtl text-muted-foreground" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main id="main">
        {/* HOME */}
        <section id="home" className="relative overflow-hidden">
          <div className="glow-bg pointer-events-none absolute inset-0" aria-hidden />
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            {ORBS.map((b, i) => (
              <span key={i} className="orb" style={{ width: b.s, height: b.s, insetInlineStart: b.x, top: b.y, opacity: b.o, animationDuration: `${b.d}s`, animationDelay: `-${i * 4}s` }} />
            ))}
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-24 pt-16 md:px-8 md:pt-24 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-20 lg:pb-32">
            <div className="reveal">
              <p className="mb-6 text-xs uppercase tracking-[0.3em] text-primary rtl:tracking-normal rtl:text-sm">{c.eyebrow}</p>
              <h1 className="font-display text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl rtl:leading-[1.35] rtl:text-4xl rtl:sm:text-5xl rtl:lg:text-6xl">
                {c.headline}
              </h1>
              <p className="mt-8 text-lg text-foreground">
                <span className="font-medium">{profile.name[lang]}</span>
                <span className="mx-3 text-muted-foreground">/</span>
                <span className="text-muted-foreground">{c.title}</span>
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground rtl:leading-loose">{c.intro}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">
                  {c.viewProjects}
                  <ArrowRight className="size-4 flip-rtl" aria-hidden />
                </a>
                <CvButton lang={lang} />
              </div>
            </div>
            <HeroArt lang={lang} />
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 lg:py-32">
            <SectionHead eyebrow={c.projectsEyebrow} title={c.projectsTitle} lead={c.projectsLead} />
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {projects.map((p, i) => (
                <article key={i} className="reveal group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40">
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                    {p.image ? (
                      <img src={p.image} alt={p.title[lang]} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    ) : (
                      <div role="img" aria-label={c.imagePlaceholder} className="flex size-full items-center justify-center border-b border-dashed border-input">
                        <span className="font-display text-6xl text-muted-foreground/40 ltr-text">0{i + 1}</span>
                      </div>
                    )}
                    {p.placeholder && (
                      <span className="absolute top-3 start-3 rounded-full border border-primary/40 bg-background/80 px-3 py-1 text-xs text-primary">{c.placeholder}</span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl text-foreground">{p.title[lang]}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description[lang]}</p>
                    <h4 className="mt-6 text-xs uppercase tracking-[0.2em] text-primary rtl:tracking-normal">{c.features}</h4>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      {p.features[lang].map((f, j) => (
                        <li key={j} className="flex gap-2"><span className="text-primary" aria-hidden>—</span>{f}</li>
                      ))}
                    </ul>
                    <h4 className="sr-only">{c.tech}</h4>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={c.tech}>
                      {p.tech.map((tk) => (
                        <li key={tk} className="ltr-text rounded-full border border-border px-3 py-1 text-xs text-foreground/80">{tk}</li>
                      ))}
                    </ul>
                    {(p.liveUrl || p.codeUrl) && (
                      <div className="mt-auto flex flex-wrap gap-2 pt-6">
                        {p.liveUrl && <ExtLink href={p.liveUrl} label={c.viewSite} primary />}
                        {p.codeUrl && <ExtLink href={p.codeUrl} label={c.viewCode} />}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:px-8 lg:grid-cols-2 lg:py-32">
            <div className="reveal">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary rtl:tracking-normal rtl:text-sm">{c.contactEyebrow}</p>
              <h2 className="font-display text-4xl leading-tight text-foreground md:text-5xl rtl:leading-snug">{c.contactTitle}</h2>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">{c.contactLead}</p>
              <div className="mt-8"><CvButton lang={lang} /></div>
            </div>
            <ul className="reveal divide-y divide-border self-end border-y border-border">
              <ContactRow icon={<Mail className="size-5" />} label={c.email} value={profile.email} href={profile.email ? `mailto:${profile.email}` : ""} pending={c.linkPending} />
              <ContactRow icon={<Linkedin className="size-5" />} label="LinkedIn" value={profile.linkedin.replace(/^https?:\/\/(www\.)?/, "")} href={profile.linkedin} pending={c.linkPending} external />
              <ContactRow icon={<Github className="size-5" />} label="GitHub" value={profile.github.replace(/^https?:\/\/(www\.)?/, "")} href={profile.github} pending={c.linkPending} external />
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground md:px-8">
          <p>© <span className="ltr-text">2026</span> {c.footer} {c.rights}</p>
          <a href="#home" className="hover:text-foreground">{c.backTop} ↑</a>
        </div>
      </footer>
    </div>
  );
}

function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <div className="reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary rtl:tracking-normal rtl:text-sm">{eyebrow}</p>
        <h2 className="font-display text-4xl text-foreground md:text-5xl">{title}</h2>
      </div>
      <p className="max-w-sm text-muted-foreground">{lead}</p>
    </div>
  );
}

function CvButton({ lang }: { lang: Lang }) {
  const c = t[lang];
  const cls = "inline-flex items-center gap-2 rounded-full border border-input px-6 py-3.5 text-sm font-medium transition-colors";
  if (!profile.cvPath) {
    return (
      <span className="inline-flex flex-col gap-1">
        <button type="button" disabled className={`${cls} cursor-not-allowed text-muted-foreground`} title={c.cvMissingNote}>
          <Download className="size-4" aria-hidden />{c.cvMissing}
        </button>
        <span className="ps-2 text-xs text-muted-foreground/70">{c.cvMissingNote}</span>
      </span>
    );
  }
  return (
    <a href={profile.cvPath} download={profile.cvDownloadName} className={`${cls} text-foreground hover:border-primary hover:text-primary`}>
      <Download className="size-4" aria-hidden />{c.cv}
    </a>
  );
}

function ExtLink({ href, label, primary }: { href: string; label: string; primary?: boolean }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-colors ${primary ? "bg-primary text-primary-foreground" : "border border-input text-foreground hover:border-primary"}`}>
      {label}<ArrowUpRight className="size-4 flip-rtl" aria-hidden />
    </a>
  );
}

function ContactRow({ icon, label, value, href, pending, external }: { icon: React.ReactNode; label: string; value: string; href: string; pending: string; external?: boolean }) {
  const inner = (
    <>
      <span className="text-primary" aria-hidden>{icon}</span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className={`truncate text-lg ${href ? "ltr-text text-foreground" : "text-muted-foreground/70"}`}>{href ? value : pending}</span>
      </span>
      {href && <ArrowUpRight className="size-5 flip-rtl text-muted-foreground transition-colors group-hover:text-primary" aria-hidden />}
    </>
  );
  return (
    <li>
      {href ? (
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 py-6">{inner}</a>
      ) : (
        <div className="flex items-center gap-4 py-6">{inner}</div>
      )}
    </li>
  );
}

function HeroArt({ lang }: { lang: Lang }) {
  return (
    <div className="reveal relative mx-auto aspect-square w-full max-w-sm lg:max-w-none" aria-hidden>
      <div className="hero-halo absolute inset-[8%] rounded-full" />
      <div className="absolute inset-0 rounded-full border border-border" />
      <div className="absolute inset-[12%] rounded-full border border-border" />
      <div className="orbit absolute inset-[12%] rounded-full"><span className="absolute -top-1 start-1/2 size-2 rounded-full bg-primary" /></div>
      <div className="absolute inset-[26%] rounded-full border border-primary/30" />
      <div className="absolute inset-[26%] rounded-full bg-surface/60" />
      <div className="absolute inset-0 flex items-center justify-center">
        <img src={logotype} alt="" width={1100} height={461} decoding="async" className="float-y w-[78%] drop-shadow-[0_20px_40px_var(--background)]" />
      </div>
      <div className="absolute top-[10%] end-[2%] rounded-lg border border-border bg-card/90 px-4 py-3 text-xs backdrop-blur">
        <span className="ltr-text block font-mono text-primary">&lt;html lang="{lang}"&gt;</span>
      </div>
      <div className="absolute bottom-[12%] start-0 rounded-lg border border-border bg-card/90 px-4 py-3 text-xs text-muted-foreground backdrop-blur">
        <span className="ltr-text">Webflow · HTML5 · CSS3 · JS</span>
      </div>
    </div>
  );
}
