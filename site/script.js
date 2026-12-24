(function () {
  "use strict";

  const data = window.portfolioData;
  const root = document.getElementById("portfolio");

  if (!data || !root) {
    return;
  }

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return entities[character];
    });

  const sectionHeading = (section) => `
    <div class="section-heading">
      <p class="eyebrow">${escapeHtml(section.eyebrow)}</p>
      <h2 id="${escapeHtml(section.id)}-title">${escapeHtml(section.title)}</h2>
    </div>`;

  const profileLink = (label, url) =>
    url
      ? `<a class="text-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`
      : `<span class="link-placeholder" title="${escapeHtml(data.labels.addLink)}">${escapeHtml(label)} <span aria-hidden="true">·</span> <span class="placeholder-hint">${escapeHtml(data.labels.addLink)}</span></span>`;

  const timelineMarkup = (items) =>
    items
      .map(
      (item) => `
        <article class="timeline-item${item.date ? "" : " timeline-item-undated"} reveal">
          <div class="timeline-marker" aria-hidden="true"></div>
          ${item.date ? `<p class="timeline-date">${escapeHtml(item.date)}</p>` : ""}
          <div class="timeline-card">
            <p class="card-kicker">${escapeHtml(item.organization)}</p>
            <h3>${escapeHtml(item.role)}</h3>
            <ul class="detail-list">
              ${item.details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("")}
            </ul>
          </div>
        </article>`,
      )
      .join("");

  const projectMarkup = data.projects
    .map(
      (project, index) => `
        <article class="project-card reveal">
          <div class="project-topline">
            <span class="project-index">0${index + 1}</span>
            <span class="project-category">${escapeHtml(project.category)}</span>
          </div>
          <h3>${escapeHtml(project.name)}</h3>
          <p class="project-full-name">${escapeHtml(project.fullName)}</p>
          <p>${escapeHtml(project.description)}</p>
          <p class="project-note"><span class="status-dot" aria-hidden="true"></span>${escapeHtml(project.note)}</p>
          <div class="project-links">
            ${profileLink(data.labels.github, project.githubUrl)}
            ${profileLink(data.labels.demo, project.demoUrl)}
          </div>
        </article>`,
    )
    .join("");

  const skillMarkup = data.skills
    .map(
      (group) => `
        <article class="skill-group reveal">
          <h3>${escapeHtml(group.group)}</h3>
          <ul class="chip-list">
            ${group.items.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}
          </ul>
        </article>`,
    )
    .join("");

  const competencyMarkup = data.competencies
    .map((competency) => `<li>${escapeHtml(competency)}</li>`)
    .join("");

  const certificationMarkup = data.certifications
    .map(
      (item) => `
        <article class="certification-card reveal">
          <span class="certification-mark" aria-hidden="true">+</span>
          <div>
            <p class="card-kicker">${escapeHtml(item.date)}</p>
            <h3>${escapeHtml(item.name)}</h3>
            <p class="muted">${escapeHtml(item.issuer)}</p>
          </div>
        </article>`,
    )
    .join("");

  const educationMarkup = data.education
    .map(
      (item) => `
        <article class="education-card reveal">
          <p class="card-kicker">${escapeHtml(item.date)}</p>
          <h3>${escapeHtml(item.degree)}</h3>
          <p class="muted">${escapeHtml(item.institution)}</p>
        </article>`,
    )
    .join("");

  const interestMarkup = data.interests
    .map((interest) => `<li>${escapeHtml(interest)}</li>`)
    .join("");

  const navigationMarkup = data.navigation
    .map(
      (item) =>
        `<a href="#${escapeHtml(item.id)}">${escapeHtml(item.label)}</a>`,
    )
    .join("");

  document.title = `${data.name} | ${data.title}`;
  document
    .querySelector('meta[name="description"]')
    .setAttribute("content", data.description);

  root.innerHTML = `
    <a class="skip-link" href="#main-content">${escapeHtml(data.labels.skip)}</a>
    <header class="site-header">
      <div class="header-inner">
        <a class="wordmark" href="#home" aria-label="${escapeHtml(data.name)} — ${escapeHtml(data.labels.home)}">
          <span class="wordmark-mark" aria-hidden="true">CR</span>
          <span>${escapeHtml(data.name)}</span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="${escapeHtml(data.labels.menuOpen)}">
          <span class="menu-icon" aria-hidden="true"></span>
        </button>
        <nav class="primary-navigation" id="primary-navigation" aria-label="${escapeHtml(data.labels.primaryNavigation)}">
          ${navigationMarkup}
          <button class="theme-toggle" type="button" aria-label="${escapeHtml(data.labels.themeDark)}" title="${escapeHtml(data.labels.themeDark)}">
            <svg class="theme-icon theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>
            <svg class="theme-icon theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z"></path></svg>
          </button>
        </nav>
      </div>
    </header>
    <main id="main-content">
      <section class="hero section-shell" id="home" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="terminal-line"><span class="terminal-prompt" aria-hidden="true">&gt;</span><span class="typing-text">${escapeHtml(data.heroCommand)}</span></p>
          <p class="eyebrow hero-eyebrow">${escapeHtml(data.heroEyebrow)}</p>
          <h1 id="hero-title">${escapeHtml(data.name)}</h1>
          <p class="hero-title">${escapeHtml(data.title)}</p>
          <p class="hero-summary">${escapeHtml(data.description)}</p>
          <div class="hero-actions">
            <a class="button button-primary" href="${escapeHtml(data.resumePath)}" download>${escapeHtml(data.labels.resume)} <span aria-hidden="true">↓</span></a>
            <a class="button button-secondary" href="#contact">${escapeHtml(data.labels.contact)} <span aria-hidden="true">↘</span></a>
          </div>
          <a class="hero-email" href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)} <span aria-hidden="true">↗</span></a>
        </div>
        <aside class="hero-panel" aria-label="${escapeHtml(data.focusPanel.ariaLabel)}">
          <div class="panel-topline"><span>${escapeHtml(data.focusPanel.eyebrow)}</span><span class="status-dot" aria-hidden="true"></span></div>
          <div class="panel-symbol" aria-hidden="true">
            <svg viewBox="0 0 120 120"><path d="M60 10 99 27v28c0 26-15 43-39 55C36 98 21 81 21 55V27L60 10Z"></path><path d="m43 59 12 12 24-27"></path></svg>
          </div>
          <p class="panel-title">${escapeHtml(data.focusPanel.title)}</p>
          <div class="panel-row"><span>${escapeHtml(data.focusPanel.firstLabel)}</span><strong>${escapeHtml(data.focusPanel.firstValue)}</strong></div>
          <div class="panel-divider"></div>
          <div class="panel-row"><span>${escapeHtml(data.focusPanel.secondLabel)}</span><strong>${escapeHtml(data.focusPanel.secondValue)}</strong></div>
          <div class="panel-bottom"><span>${escapeHtml(data.location)}</span><span aria-hidden="true">+</span></div>
        </aside>
        <a class="scroll-cue" href="#about" aria-label="${escapeHtml(data.labels.scroll)}"><span>${escapeHtml(data.labels.scroll)}</span><span aria-hidden="true">↓</span></a>
      </section>

      <section class="section-shell content-section" id="about" aria-labelledby="about-title">
        ${sectionHeading(data.sections.about)}
        <div class="about-layout reveal">
          <p class="about-copy">${escapeHtml(data.about)}</p>
        </div>
      </section>

      <section class="section-shell content-section" id="competencies" aria-labelledby="competencies-title">
        ${sectionHeading(data.sections.competencies)}
        <ul class="competencies-list reveal">${competencyMarkup}</ul>
      </section>

      <section class="section-shell content-section" id="internship" aria-labelledby="internship-title">
        ${sectionHeading(data.sections.internship)}
        <div class="timeline">${timelineMarkup(data.internship)}</div>
      </section>

      <section class="section-shell content-section" id="experience" aria-labelledby="experience-title">
        ${sectionHeading(data.sections.experience)}
        <div class="timeline">${timelineMarkup(data.experience)}</div>
      </section>

      <section class="section-shell content-section" id="projects" aria-labelledby="projects-title">
        ${sectionHeading(data.sections.projects)}
        <div class="project-grid">${projectMarkup}</div>
      </section>

      <section class="section-shell content-section" id="skills" aria-labelledby="skills-title">
        ${sectionHeading(data.sections.skills)}
        <div class="skills-grid">${skillMarkup}</div>
      </section>

      <section class="section-shell content-section" id="certifications" aria-labelledby="certifications-title">
        ${sectionHeading(data.sections.certifications)}
        <div class="certification-grid">${certificationMarkup}</div>
      </section>

      <section class="section-shell content-section" id="education" aria-labelledby="education-title">
        ${sectionHeading(data.sections.education)}
        <div class="education-grid">${educationMarkup}</div>
      </section>

      <section class="section-shell content-section" id="interests" aria-labelledby="interests-title">
        ${sectionHeading(data.sections.interests)}
        <ul class="competencies-list interests-list reveal">${interestMarkup}</ul>
      </section>

      <section class="section-shell content-section contact-section" id="contact" aria-labelledby="contact-title">
        ${sectionHeading(data.sections.contact)}
        <div class="contact-panel reveal">
          <div class="contact-copy">
            <h3>${escapeHtml(data.labels.contactGreeting)}</h3>
            <p>${escapeHtml(data.labels.contactIntroduction)}</p>
            <a class="button button-primary" href="mailto:${escapeHtml(data.email)}?subject=${encodeURIComponent(`Portfolio inquiry for ${data.name}`)}">${escapeHtml(data.labels.email)} <span aria-hidden="true">↗</span></a>
          </div>
          <div class="contact-details">
            <div class="contact-row"><span class="contact-label">${escapeHtml(data.labels.email)}</span><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></div>
            <div class="contact-row"><span class="contact-label">${escapeHtml(data.labels.location)}</span><span>${escapeHtml(data.location)}</span></div>
            <div class="contact-row social-row"><span class="contact-label">${escapeHtml(data.labels.social)}</span><div>${profileLink(data.labels.linkedin, data.social.linkedinUrl)}${profileLink(data.labels.github, data.social.githubUrl)}</div></div>
          </div>
        </div>
      </section>
    </main>
    <footer class="site-footer">
      <div class="section-shell footer-inner">
        <a class="footer-name" href="#home">${escapeHtml(data.name)} <span aria-hidden="true">↑</span></a>
        <p>${escapeHtml(data.labels.footer)}</p>
        <a class="back-to-top" href="#home">${escapeHtml(data.labels.backToTop)} <span aria-hidden="true">↑</span></a>
      </div>
    </footer>`;

  const menuToggle = root.querySelector(".menu-toggle");
  const navigation = root.querySelector(".primary-navigation");
  const themeToggle = root.querySelector(".theme-toggle");

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? data.labels.menuOpen : data.labels.menuClose,
    );
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", data.labels.menuOpen);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", data.labels.menuOpen);
      menuToggle.focus();
    }
  });

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme !== "light";
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    themeToggle.setAttribute(
      "aria-label",
      isDark ? data.labels.themeLight : data.labels.themeDark,
    );
    themeToggle.setAttribute(
      "title",
      isDark ? data.labels.themeLight : data.labels.themeDark,
    );
    document
      .querySelector('meta[name="theme-color"]')
      .setAttribute("content", isDark ? "#f5f8fa" : "#08111d");
  });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    root.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    root.classList.add("has-reveal");
  } else {
    root.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
  }

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navigation.querySelectorAll("a").forEach((link) => {
              if (link.getAttribute("href") === `#${entry.target.id}`) {
                link.setAttribute("aria-current", "location");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    data.navigation.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) sectionObserver.observe(section);
    });
  }
})();
