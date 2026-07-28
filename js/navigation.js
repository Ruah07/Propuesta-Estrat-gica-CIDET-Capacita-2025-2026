/**
 * Navegación: menú móvil, scroll spy y barra de progreso
 */
window.CIDET_APP = window.CIDET_APP || {};

window.CIDET_APP.initNavigation = function initNavigation(navLinks) {
  const header = document.querySelector(".main-header");
  const navList = document.querySelector(".nav-list");
  const menuToggle = document.querySelector(".menu-toggle");
  const navOverlay = document.querySelector(".nav-overlay");
  const progressBar = document.querySelector(".scroll-progress");
  const navAnchors = document.querySelectorAll('.nav-list a[href^="#"]');
  const sections = navLinks.map(({ id }) => document.getElementById(id)).filter(Boolean);

  function setNavOpen(isOpen) {
    if (navList) navList.classList.toggle("active", isOpen);
    if (navOverlay) navOverlay.classList.toggle("active", isOpen);
    if (menuToggle) menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("nav-open", isOpen);
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
      setNavOpen(isOpen);
    });
  }

  if (navOverlay) {
    navOverlay.addEventListener("click", () => setNavOpen(false));
  }

  navAnchors.forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      event.preventDefault();
      const targetId = anchor.getAttribute("href")?.slice(1);
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        setNavOpen(false);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNavOpen(false);
  });

  function onScroll() {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", scrollY > 40);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;

    let currentSection = sections[0]?.id ?? "";
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (scrollY >= top) currentSection = section.id;
    });

    navAnchors.forEach((anchor) => {
      const href = anchor.getAttribute("href")?.slice(1);
      anchor.classList.toggle("active", href === currentSection);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
};

window.CIDET_APP.initBackToTop = function initBackToTop() {
  const button = document.querySelector(".back-to-top");
  if (!button) return;

  window.addEventListener(
    "scroll",
    () => button.classList.toggle("visible", window.scrollY > 600),
    { passive: true }
  );

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
};
