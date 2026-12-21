(function () {
  document.addEventListener("layout:ready", () => {
    const header = document.querySelector("[data-site-header]");
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");
    if (!header || !toggle || !links) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    const background = document.querySelectorAll(".skip-link, .top-bar, .brand, main, footer");

    function setMenuOpen(open, restoreFocus = false) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? window.SITE.labels.menuClose : window.SITE.labels.menuOpen);
      links.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      background.forEach((element) => { element.inert = open; });
      if (restoreFocus) toggle.focus();
    }

    toggle.addEventListener("click", () => {
      setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    links.addEventListener("click", (event) => {
      if (event.target.closest("a") && !desktop.matches) setMenuOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false, true);
      }
      if (event.key === "Tab") {
        const lastLink = links.querySelector("a:last-child");
        if (event.shiftKey && document.activeElement === toggle) {
          event.preventDefault();
          lastLink.focus();
        } else if (!event.shiftKey && document.activeElement === lastLink) {
          event.preventDefault();
          toggle.focus();
        }
      }
    });

    desktop.addEventListener("change", () => {
      const focusInMenu = links.contains(document.activeElement);
      const focusOnToggle = document.activeElement === toggle;
      setMenuOpen(false, !desktop.matches && focusInMenu);
      if (desktop.matches && focusOnToggle) links.querySelector("a").focus();
    });

    function updateHeaderHeight() {
      document.documentElement.style.setProperty("--sticky-header-height", `${header.offsetHeight}px`);
    }
    updateHeaderHeight();
    if ("ResizeObserver" in window) new ResizeObserver(updateHeaderHeight).observe(header);
    window.addEventListener("resize", updateHeaderHeight);

    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      header.classList.toggle("scrolled", window.scrollY > 8);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  });
})();
