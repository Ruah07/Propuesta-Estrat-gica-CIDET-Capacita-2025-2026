/**
 * Animaciones: reveal on scroll, contadores, filtros y timeline
 */
window.CIDET_APP = window.CIDET_APP || {};

window.CIDET_APP.initRevealAnimations = function initRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
};

window.CIDET_APP.initCounters = function initCounters(stats) {
  const container = document.querySelector(".stats-grid");
  if (!container) return;

  container.innerHTML = stats
    .map(
      (stat) => `
      <div class="stat-item reveal">
        <div class="stat-item__value" data-target="${stat.value}" data-suffix="${stat.suffix}">0${stat.suffix}</div>
        <div class="stat-item__label">${stat.label}</div>
      </div>`
    )
    .join("");

  const valueEls = container.querySelectorAll(".stat-item__value");
  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          animateValues(valueEls);
          observer.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(container);

  const statReveals = container.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  statReveals.forEach((el) => revealObserver.observe(el));
};

function animateValues(elements) {
  const duration = 1800;

  elements.forEach((el) => {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      const current = Math.round(target * eased);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
}

window.CIDET_APP.initPortfolioFilter = function initPortfolioFilter() {
  const tabs = document.querySelectorAll(".filter-tab");
  const cards = document.querySelectorAll(".portfolio-card");
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      tabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.style.animation = "fadeInUp 0.4s ease both";
        }
      });
    });
  });
};

window.CIDET_APP.initScheduleCards = function initScheduleCards() {
  const toggles = document.querySelectorAll(".schedule-toggle");

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const detailsId = toggle.getAttribute("aria-controls");
      const details = detailsId ? document.getElementById(detailsId) : null;
      if (!details) return;

      const isOpen = details.classList.contains("is-open");

      document.querySelectorAll(".schedule-details.is-open").forEach((panel) => {
        panel.classList.remove("is-open");
      });
      document.querySelectorAll(".schedule-toggle[aria-expanded='true']").forEach((btn) => {
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "Ver detalle";
      });

      if (!isOpen) {
        details.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.textContent = "Ocultar detalle";
      }
    });
  });
};
