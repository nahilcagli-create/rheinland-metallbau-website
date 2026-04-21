const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const toggle = document.querySelector("[data-nav-toggle]");
const localProjectFolder = "2026-04-21-rheinland-metallbau-startseite";

if (header && nav && toggle) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    header.classList.toggle("nav-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("is-open");
      header.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (window.location.protocol === "file:") {
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const link = event.target.closest("a");

    if (!(link instanceof HTMLAnchorElement)) {
      return;
    }

    const href = link.getAttribute("href");

    if (!href || !href.startsWith("/") || href.startsWith("//")) {
      return;
    }

    const currentPath = decodeURIComponent(window.location.pathname);
    const rootIndex = currentPath.indexOf(`/${localProjectFolder}/`);

    if (rootIndex === -1) {
      return;
    }

    const projectRoot = currentPath.slice(0, rootIndex + localProjectFolder.length + 2);
    const targetPath = href.endsWith("/") ? `${href}index.html` : href;

    event.preventDefault();
    window.location.href = `file://${projectRoot}${targetPath.slice(1)}`;
  });
}
