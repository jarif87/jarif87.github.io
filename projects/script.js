/* Project archive: search and discipline filters. */
(() => {
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const grid = document.getElementById("projectArchiveGrid");
  const filters = document.getElementById("projectFilters");
  const search = document.getElementById("projectSearch");
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("projectEmptyState");
  if (!grid || !filters) return;

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const safeExternalURL = (value) => {
    try {
      const url = new URL(value, window.location.href);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "#";
    } catch { return "#"; }
  };

  let activeFilter = "all";
  let query = "";

  const cardMarkup = (project) => {
    const tech = (project.tech || []).slice(0, 4).map((item) => `<span class="tech-pill">${escapeHTML(item)}</span>`).join("");
    const name = escapeHTML(project.displayName || project.fullName);
    const fullName = escapeHTML(project.fullName || project.displayName);
    const description = escapeHTML(project.desc);
    const category = escapeHTML(project.category || "Selected work");
    const url = escapeHTML(safeExternalURL(project.url));
    return `<article class="project-card" data-project-card>
      <div class="project-card__top"><span class="project-category" title="${category}" data-text-slot="project-category" data-min-chars="1" data-max-chars="24">${category}</span></div>
      <h2 class="text-one-line" title="${fullName}" data-text-slot="project-title" data-min-chars="1" data-max-chars="30">${name}</h2>
      <p class="project-card__description text-two-lines" data-text-slot="archive-project-description" data-min-chars="110" data-max-chars="130">${description}</p>
      <div class="project-card__tech">${tech}</div>
      <div class="project-card__footer"><span>${escapeHTML((project.groups || [])[0] || "Selected work")}</span><a class="project-code-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="View source for ${fullName}">View source</a></div>
    </article>`;
  };

  const matches = (project) => {
    const groupMatch = activeFilter === "all" || (project.groups || []).includes(activeFilter);
    const haystack = [project.displayName, project.fullName, project.desc, project.category, ...(project.tech || []), ...(project.groups || [])].join(" ").toLowerCase();
    return groupMatch && (!query || haystack.includes(query));
  };

  const render = () => {
    const visible = projects.filter(matches);
    grid.innerHTML = visible.map(cardMarkup).join("");
    if (resultCount) resultCount.textContent = visible.length ? "Browse matching projects" : "No matching projects";
    if (emptyState) emptyState.hidden = visible.length !== 0;
    window.auditPortfolioTextSlots?.();
  };

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter || "all";
    filters.querySelectorAll("[data-filter]").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    render();
  });

  search?.addEventListener("input", () => {
    query = search.value.trim().toLowerCase();
    render();
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping = target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
    if (event.key === "/" && !isTyping) {
      event.preventDefault();
      search?.focus();
    }
    if (event.key === "Escape" && target === search) {
      search.value = "";
      query = "";
      render();
      search.blur();
    }
  });

  render();
  document.addEventListener("visibilitychange", () => {
    document.title = document.visibilityState === "visible"
      ? "Projects — Sadik Al Jarif"
      : "Return to Sadik Al Jarif's portfolio";
  });
})();
