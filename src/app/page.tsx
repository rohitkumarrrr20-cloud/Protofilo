"use client";

import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUpRight,
  AtSign,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  FileBadge,
  FileSearch,
  Github,
  GraduationCap,
  Languages,
  Linkedin,
  MapPin,
  Menu,
  Moon,
  Network,
  ScanSearch,
  Send,
  Shield,
  Sun,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FormEvent, useEffect, useState } from "react";
import { content } from "@/data/content";

const toolIcons = {
  scan: ScanSearch,
  network: Network,
  shield: Shield,
} as const;

function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={`${id}-heading`}>{title}</h2>
    </div>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? content.ui.theme.switchToLight : content.ui.theme.switchToDark}
      title={theme === "dark" ? content.ui.theme.switchToLight : content.ui.theme.switchToDark}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`social-links${compact ? " social-links-compact" : ""}`}>
      <a href={`mailto:${content.email}`} aria-label={content.ui.accessibility.email}>
        <AtSign size={18} aria-hidden="true" />
        {!compact && <span>{content.ui.accessibility.email}</span>}
      </a>
      <a
        href={content.socials.linkedin || "#contact"}
        aria-label={content.ui.accessibility.linkedinPlaceholder}
        title={content.ui.accessibility.linkedinTodo}
      >
        <Linkedin size={18} aria-hidden="true" />
        {!compact && <span>{content.contactPlaceholders.linkedinLabel}</span>}
      </a>
      <a
        href={content.socials.github || "#contact"}
        aria-label={content.ui.accessibility.githubPlaceholder}
        title={content.ui.accessibility.githubTodo}
      >
        <Github size={18} aria-hidden="true" />
        {!compact && <span>{content.contactPlaceholders.githubLabel}</span>}
      </a>
    </div>
  );
}

function Header() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    content.ui.navigation.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label={`${content.name}, ${content.ui.accessibility.home}`}>
          <span className="wordmark-mark">{content.monogram}</span>
          <span>{content.name}</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? content.ui.accessibility.menuClose : content.ui.accessibility.menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label={content.ui.accessibility.primaryNavigation}
        >
          {content.ui.navigation.map(([id, label]) => (
            <a
              href={`#${id}`}
              key={id}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero section-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="terminal-line" aria-label={content.ui.heroEvidence.iconLabel}>
          <Terminal size={15} aria-hidden="true" />
          <span className={reduceMotion ? "" : "typing-command"}>{content.ui.heroCommand}</span>
        </p>
        <motion.p
          className="eyebrow hero-eyebrow"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.4, duration: 0.45 }}
        >
          {content.ui.heroEyebrow}
        </motion.p>
        <motion.h1
          id="hero-title"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.5, duration: 0.55 }}
        >
          {content.name}
        </motion.h1>
        <p className="hero-title">{content.title}</p>
        <p className="hero-tagline">
          {content.ui.heroTagline}
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="resume.pdf" download>
            <ArrowDownToLine size={17} aria-hidden="true" />
            {content.ui.buttons.resume}
          </a>
          <a className="button button-secondary" href="#contact">
            {content.ui.buttons.contact} <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <SocialLinks compact />
      </div>
      <div className="hero-aside" aria-hidden="true">
        <div className="evidence-card hero-evidence">
          <div className="evidence-card-top">
            <span>{content.ui.heroEvidence.fileLabel}</span>
            <span className="status-dot" />
          </div>
          <div className="evidence-icon">
            <FileSearch size={32} strokeWidth={1.4} />
          </div>
          <p className="evidence-card-title">{content.ui.heroEvidence.title}</p>
          <div className="evidence-meta">
            <span>{content.ui.heroEvidence.firstKey}</span>
            <span>{content.ui.heroEvidence.firstValue}</span>
          </div>
          <div className="evidence-rule" />
          <div className="evidence-meta">
            <span>{content.ui.heroEvidence.secondKey}</span>
            <span>{content.ui.heroEvidence.secondValue}</span>
          </div>
          <div className="card-corner card-corner-one" />
          <div className="card-corner card-corner-two" />
        </div>
      </div>
      <a className="scroll-cue" href="#about" aria-label={content.ui.accessibility.scroll}>
        <span>{content.ui.scrollLabel}</span>
        <ChevronRight size={15} aria-hidden="true" />
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="section-shell content-section" id="about" aria-labelledby="about-heading">
      <SectionHeading eyebrow={content.ui.sectionHeadings.about[0]} title={content.ui.sectionHeadings.about[1]} id="about" />
      <div className="about-layout">
        <p className="summary-copy">{content.summary}</p>
        <div className="fact-grid">
          {content.quickFacts.map((fact, index) => (
            <div className="fact-card" key={fact}>
              <span className="fact-index">0{index + 1}</span>
              <p>{fact}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-shell content-section" id="experience" aria-labelledby="experience-heading">
      <SectionHeading eyebrow={content.ui.sectionHeadings.experience[0]} title={content.ui.sectionHeadings.experience[1]} id="experience" />
      <div className="timeline">
        {content.experience.map((item) => (
          <article className="timeline-item" key={item.role}>
            <span className="timeline-marker" aria-hidden="true" />
            <div className="timeline-date">{item.date}</div>
            <div className="timeline-content">
              <div className="timeline-title-row">
                <BriefcaseBusiness size={18} aria-hidden="true" />
                <h3>{item.role}</h3>
              </div>
              <p className="muted">{item.organization}</p>
              <ul className="detail-list">
                {item.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Training() {
  const item = content.training;
  return (
    <section className="section-shell content-section" id="training" aria-labelledby="training-heading">
      <SectionHeading eyebrow={content.ui.sectionHeadings.training[0]} title={content.ui.sectionHeadings.training[1]} id="training" />
      <article className="training-card evidence-card">
        <div className="training-seal"><Shield size={25} aria-hidden="true" /></div>
        <div className="training-body">
          <p className="eyebrow">{content.ui.trainingFeature} · {item.date}</p>
          <h3>{item.name}</h3>
          <p className="muted">{item.organization}</p>
          <p>{item.detail}</p>
        </div>
        <div className="training-award">
          <FileBadge size={18} aria-hidden="true" />
          <span>{item.recognition}</span>
        </div>
      </article>
    </section>
  );
}

function Education() {
  return (
    <section className="section-shell content-section" id="education" aria-labelledby="education-heading">
      <SectionHeading eyebrow={content.ui.sectionHeadings.education[0]} title={content.ui.sectionHeadings.education[1]} id="education" />
      <div className="education-grid">
        {content.education.map((item) => (
          <article className="info-card" key={item.degree}>
            <div className="card-icon"><GraduationCap size={19} aria-hidden="true" /></div>
            <p className="card-kicker">{item.date}</p>
            <h3>{item.degree}</h3>
            <p className="muted">{item.institution}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section-shell content-section" id="skills" aria-labelledby="skills-heading">
      <SectionHeading eyebrow={content.ui.sectionHeadings.skills[0]} title={content.ui.sectionHeadings.skills[1]} id="skills" />
      <div className="skills-layout">
        <article className="skills-panel">
          <h3><Code2 size={18} aria-hidden="true" /> {content.ui.skills.technical}</h3>
          <div className="badge-grid">
            {content.technicalSkills.map((skill) => <span className="badge" key={skill}>{skill}</span>)}
          </div>
        </article>
        <article className="skills-panel">
          <h3><Wrench size={18} aria-hidden="true" /> {content.ui.skills.tools}</h3>
          <div className="tool-groups">
            {content.tools.map((group) => {
              const Icon = toolIcons[group.icon];
              return (
                <div className="tool-group" key={group.category}>
                  <p className="tool-category"><Icon size={15} aria-hidden="true" />{group.category}</p>
                  <div className="badge-grid">
                    {group.items.map((tool) => <span className="badge" key={tool}>{tool}</span>)}
                  </div>
                </div>
              );
            })}
          </div>
        </article>
        <article className="skills-panel">
          <h3><Check size={18} aria-hidden="true" /> {content.ui.skills.soft}</h3>
          <div className="badge-grid">
            {content.softSkills.map((skill) => <span className="badge" key={skill}>{skill}</span>)}
          </div>
        </article>
        <article className="skills-panel">
          <h3><Languages size={18} aria-hidden="true" /> {content.ui.skills.languages}</h3>
          <ul className="language-list">
            {content.languages.map((language) => <li key={language}>{language}</li>)}
          </ul>
        </article>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="section-shell content-section" id="certifications" aria-labelledby="certifications-heading">
      <SectionHeading eyebrow={content.ui.sectionHeadings.certifications[0]} title={content.ui.sectionHeadings.certifications[1]} id="certifications" />
      <div className="cert-grid">
        {content.certifications.map((item) => (
          <article className="cert-card evidence-card" key={item.name}>
            <div className="cert-card-top">
              <FileBadge size={17} aria-hidden="true" />
              <span>{item.date}</span>
            </div>
            <h3>{item.name}</h3>
            <p className="muted">{item.issuer}</p>
            {item.verifyUrl && (
              <a className="text-link" href={item.verifyUrl} target="_blank" rel="noreferrer">
                {content.ui.accessibility.certificateVerify} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function Workshops() {
  return (
    <section className="section-shell content-section" id="workshops" aria-labelledby="workshops-heading">
      <SectionHeading eyebrow={content.ui.sectionHeadings.workshops[0]} title={content.ui.sectionHeadings.workshops[1]} id="workshops" />
      <div className="workshop-list">
        {content.workshops.map((item) => (
          <article className="workshop-item" key={item.name}>
            <div className="workshop-date">{item.date}</div>
            <div>
              <h3>{item.name}</h3>
              <p className="muted">{item.description}</p>
            </div>
            <ArrowUpRight size={17} aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section-shell content-section" id="projects" aria-labelledby="projects-heading">
      <SectionHeading eyebrow={content.ui.sectionHeadings.projects[0]} title={content.ui.sectionHeadings.projects[1]} id="projects" />
      <div className="project-grid">
        {content.projects.map((project, index) => (
          <article className="project-card evidence-card" key={`${project.title}-${index}`}>
            <div className="project-placeholder">
              <Code2 size={22} aria-hidden="true" />
              <span>{content.ui.projects.label} 0{index + 1}</span>
            </div>
            <h3>{project.title}</h3>
            <p className="muted">{project.description}</p>
            <div className="badge-grid">
              {project.technologies.map((tag) => <span className="badge" key={tag}>{tag}</span>)}
            </div>
            {project.githubUrl ? (
              <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer">
                {content.ui.accessibility.projectGithub} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : (
              <span className="placeholder-link">{content.ui.projects.githubTodo}</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const sender = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = content.ui.contact.emailSubject.replace("{name}", name);
    const body = content.ui.contact.emailBody
      .replace("{name}", name)
      .replace("{email}", sender)
      .replace("{message}", message);
    window.location.href = `mailto:${content.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="section-shell content-section contact-section" id="contact" aria-labelledby="contact-heading">
      <SectionHeading eyebrow={content.ui.sectionHeadings.contact[0]} title={content.ui.sectionHeadings.contact[1]} id="contact" />
      <div className="contact-layout">
        <div className="contact-details">
          <p className="contact-intro">{content.ui.contact.introduction}</p>
          <a className="contact-row" href={`mailto:${content.email}`}>
            <AtSign size={18} aria-hidden="true" />
            <span>{content.email}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          {content.showPhone && (
            <a className="contact-row" href={`tel:${content.phone.replaceAll(" ", "")}`}>
              <span className="contact-icon-text">{content.ui.contact.phonePrefix}</span>
              <span>{content.phone}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          <div className="contact-row">
            <MapPin size={18} aria-hidden="true" />
            <span>{content.location}</span>
          </div>
          <div className="contact-placeholders">
            <p>{content.contactPlaceholders.linkedinLabel}</p>
            <p>{content.contactPlaceholders.githubLabel}</p>
            <p>{content.contactPlaceholders.tryHackMeLabel}</p>
            <p>{content.contactPlaceholders.hackTheBoxLabel}</p>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">{content.ui.contact.name}</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required />
          <label htmlFor="contact-email">{content.ui.contact.email}</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="contact-message">{content.ui.contact.message}</label>
          <textarea id="contact-message" name="message" rows={4} required />
          <button className="button button-primary" type="submit">
            <Send size={16} aria-hidden="true" /> {content.ui.buttons.send}
          </button>
          <p className="form-note">{content.ui.contact.formNote}</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">{content.monogram}</span>
          <span>{content.name}</span>
        </a>
        <p>{content.ui.copyright.replace("{year}", String(new Date().getFullYear()))}</p>
        <a className="back-to-top" href="#home">{content.ui.accessibility.backToTop} <ArrowDown size={14} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">{content.ui.accessibility.skip}</a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Training />
        <Education />
        <Skills />
        <Certifications />
        <Workshops />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
