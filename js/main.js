/**
 * Punto de entrada — inicializa todos los módulos
 */
(function () {
  const app = window.CIDET_APP;
  const { data } = app;

  document.addEventListener("DOMContentLoaded", function () {
    app.initNavigation(data.NAV_LINKS);
    app.initBackToTop();
    app.initRevealAnimations();
    app.initCounters(data.HERO_STATS);
    app.initPortfolioFilter();
    app.initScheduleCards();
    app.initCharts(data.CHART_DEMAND, data.CHART_IMPACT);
  });
})();
