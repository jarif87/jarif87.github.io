/* Home page renderer. No external libraries or runtime dependencies. */
(() => {
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const safeExternalURL = (value) => {
    try {
      const url = new URL(value, window.location.href);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "#";
    } catch { return "#"; }
  };

  const makeProjectCard = (project) => {
    const tech = (project.tech || []).slice(0, 3).map((item) => `<span class="tech-pill">${escapeHTML(item)}</span>`).join("");
    const name = escapeHTML(project.displayName || project.fullName);
    const fullName = escapeHTML(project.fullName || project.displayName);
    const description = escapeHTML(project.desc);
    const category = escapeHTML(project.category || "Selected work");
    const url = escapeHTML(safeExternalURL(project.url));
    return `
      <article class="project-card">
        <div class="project-card__top"><span class="project-category" title="${category}" data-text-slot="project-category" data-min-chars="1" data-max-chars="24">${category}</span></div>
        <h3 class="text-one-line" title="${fullName}" data-text-slot="project-title" data-min-chars="1" data-max-chars="30">${name}</h3>
        <p class="project-card__description text-two-lines" data-text-slot="project-description" data-min-chars="110" data-max-chars="130">${description}</p>
        <div class="project-card__tech">${tech}</div>
        <div class="project-card__footer"><span>SELECTED PROJECT</span><a class="project-code-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="View source for ${fullName}">View source</a></div>
      </article>`;
  };

  const renderProjects = () => {
    const container = document.getElementById("featuredProjects");
    const projects = window.PORTFOLIO_PROJECTS;
    if (!container || !Array.isArray(projects)) return;
    container.innerHTML = projects.slice(0, 6).map(makeProjectCard).join("");
    auditTextSlots();
  };

  const renderSkills = (categories) => {
    const container = document.getElementById("skillsContainer");
    if (!container) return;
    if (!Array.isArray(categories) || !categories.length) {
      container.innerHTML = '<div class="loading-panel surface-panel">Skills could not be loaded. Check that skills.json is available beside index.html.</div>';
      return;
    }

    const makeCategory = (category, order) => {
      const skills = Array.isArray(category.skills) ? category.skills : [];
      const chips = skills.map((skill) => {
        const name = escapeHTML(skill.name);
        const initial = escapeHTML((skill.name || "?").trim().slice(0, 1).toUpperCase());
        return `<span class="skill-chip" title="${name}"><span class="skill-mark" aria-hidden="true">${initial}</span><span data-text-slot="skill-name" data-min-chars="1" data-max-chars="24">${name}</span></span>`;
      }).join("");
      return `<article class="skill-category" data-skill-order="${order}" style="--skill-order:${order}"><div class="skill-category__head"><div><h3 data-text-slot="skill-category-title" data-min-chars="1" data-max-chars="30">${escapeHTML(category.category)}</h3><p class="skill-category__description" data-text-slot="skill-category-description" data-min-chars="12" data-max-chars="60">${escapeHTML(category.description || "Technical skills")}</p></div></div><div class="skill-list" aria-label="${escapeHTML(category.category)} skills">${chips}</div></article>`;
    };

    // One grid: cards sit in rows of two, so each pair shares the same width and height.
    container.innerHTML = categories.map(makeCategory).join("");
    window.auditPortfolioTextSlots?.();
  };

  const auditTextSlots = () => window.auditPortfolioTextSlots?.();

  renderProjects();
  fetch("./skills.json", { cache: "no-cache" })
    .then((response) => {
      if (!response.ok) throw new Error(`skills.json returned ${response.status}`);
      return response.json();
    })
    .then(renderSkills)
    .catch((error) => {
      console.warn("Unable to load skills.json:", error);
      renderSkills([]);
    });

  auditTextSlots();
  document.addEventListener("visibilitychange", () => {
    document.title = document.visibilityState === "visible"
      ? "Sadik Al Jarif — AI Engineering & Cybersecurity"
      : "Return to Sadik Al Jarif's portfolio";
  });
})();
