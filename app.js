document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("js-ready");
  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  const backToTop = document.querySelector("[data-back-to-top]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const closeMenu = () => {
    if (!nav || !menuToggle) return;
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle?.addEventListener("click", () => {
    const nextState = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", nextState);
    menuToggle.setAttribute("aria-expanded", String(nextState));
  });

  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  const updateScrollUI = () => {
    const pastHeader = window.scrollY > 12;
    header?.classList.toggle("is-scrolled", pastHeader);
    backToTop?.classList.toggle("is-visible", window.scrollY > 600);
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

  const projectFilters = document.querySelector("[data-project-filters]");
  const projectCards = [...document.querySelectorAll("[data-project]")];
  const projectCount = document.querySelector("[data-project-count]");
  if (projectFilters && projectCards.length) {
    const filterButtons = [...projectFilters.querySelectorAll("[data-project-filter]")];
    projectFilters.hidden = false;
    filterButtons.forEach((button) => button.addEventListener("click", () => {
      const filter = button.dataset.projectFilter;
      let shown = 0;
      projectCards.forEach((card) => {
        const visible = filter === "all" || card.dataset.projectCategory === filter;
        card.hidden = !visible;
        if (visible) shown += 1;
      });
      filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      if (projectCount) projectCount.textContent = `${shown} proyek ditampilkan`;
    }));
  }

  const revealItems = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-revealed"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));

    const revealVisibleItems = () => {
      revealItems.forEach((item) => {
        const bounds = item.getBoundingClientRect();
        if (bounds.top < window.innerHeight * 0.96 && bounds.bottom > 0) {
          item.classList.add("is-revealed");
          revealObserver.unobserve(item);
        }
      });
    };

    window.requestAnimationFrame(revealVisibleItems);
    window.setTimeout(revealVisibleItems, 260);
  }

  const sections = [...document.querySelectorAll("[data-section]")];
  const navLinks = [...document.querySelectorAll("[data-nav] a")];
  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`));
    }, { rootMargin: "-30% 0px -60% 0px", threshold: [0.05, 0.2, 0.5] });
    sections.forEach((section) => activeObserver.observe(section));
  }
});
