/**
 * Gráficos Chart.js con tokens de marca CIDET
 */
window.CIDET_APP = window.CIDET_APP || {};

function wrapLabel(label) {
  if (typeof label !== "string" || label.length <= 16) return label;
  const words = label.split(" ");
  const lines = [];
  let current = "";
  words.forEach((word) => {
    if ((current + word).length > 16) {
      lines.push(current.trim());
      current = `${word} `;
    } else {
      current += `${word} `;
    }
  });
  lines.push(current.trim());
  return lines;
}

const tooltipConfig = {
  callbacks: {
    title(tooltipItems) {
      const label = tooltipItems[0].chart.data.labels[tooltipItems[0].dataIndex];
      return Array.isArray(label) ? label.join(" ") : label;
    },
  },
};

const brandFont = {
  family: "'Sora', sans-serif",
  size: 12,
};

window.CIDET_APP.initCharts = function initCharts(demandConfig, impactConfig) {
  const demandCanvas = document.getElementById("demandChart");
  const impactCanvas = document.getElementById("impactChart");
  if (!demandCanvas || !impactCanvas || typeof Chart === "undefined") return [];

  const charts = [];

  charts.push(
    new Chart(demandCanvas.getContext("2d"), {
      type: "bar",
      data: {
        labels: demandConfig.labels.map(wrapLabel),
        datasets: [
          {
            label: "Volumen de interés (0-100)",
            data: demandConfig.data,
            backgroundColor: demandConfig.colors,
            borderRadius: 8,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: tooltipConfig,
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            grid: { display: false },
            ticks: { font: brandFont },
          },
          x: {
            grid: { display: false },
            ticks: { font: brandFont, maxRotation: 45, minRotation: 0 },
          },
        },
      },
    })
  );

  charts.push(
    new Chart(impactCanvas.getContext("2d"), {
      type: "doughnut",
      data: {
        labels: impactConfig.labels.map(wrapLabel),
        datasets: [
          {
            data: impactConfig.data,
            backgroundColor: impactConfig.colors,
            borderWidth: 0,
            hoverOffset: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "62%",
        plugins: {
          legend: {
            position: "bottom",
            labels: { font: brandFont, padding: 16, usePointStyle: true },
          },
          tooltip: tooltipConfig,
        },
      },
    })
  );

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => charts.forEach((chart) => chart.resize()), 150);
  });

  return charts;
};
