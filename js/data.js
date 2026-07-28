/**
 * Datos estáticos de la propuesta estratégica
 */
window.CIDET_APP = window.CIDET_APP || {};

window.CIDET_APP.data = {
  NAV_LINKS: [
    { id: "analisis", label: "Análisis" },
    { id: "portafolio", label: "Propuesta" },
    { id: "impacto", label: "Impacto" },
    { id: "roadmap", label: "Cronograma" },
  ],

  HERO_STATS: [
    { value: 95, suffix: "", label: "Score RITEL" },
    { value: 6, suffix: "", label: "Nuevos cursos" },
    { value: 35, suffix: "%", label: "Ingresos normativos" },
    { value: 2026, suffix: "", label: "Año clave" },
  ],

  CHART_DEMAND: {
    labels: [
      "Proyectos UPME",
      "Especialistas RITEL",
      "Técnicos Independientes",
      "Movilidad Eléctrica",
      "Seguridad NFPA",
    ],
    data: [85, 95, 78, 92, 70],
    colors: ["#03D0FF", "#FF5A72", "#1D2128", "#69e3ff", "#9b2940"],
  },

  CHART_IMPACT: {
    labels: [
      "Cursos Normativos",
      "Soluciones B2B",
      "Certificaciones Legales",
      "ISO y Calidad",
    ],
    data: [35, 30, 20, 15],
    colors: ["#FF5A72", "#03D0FF", "#1D2128", "#69e3ff"],
  },
};
