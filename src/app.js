import { renderDashboard } from "./views/dashboard.js";
import { renderUpload } from "./views/upload.js";
import { renderAnalysis } from "./views/analysis.js";
import { renderValidation } from "./views/validation.js";
import { renderHistory } from "./views/history.js";
import { renderReport } from "./views/report.js";
import { renderSettings } from "./views/settings.js";
import {
  attachFile,
  getState,
  markAsSuspect,
  openAnalysis,
  processUpload,
  reprocessCurrentAnalysis,
  seedSampleFile,
  sendToManualReview,
  setView,
  subscribe,
  updateUploadDraft,
} from "./state/store.js";
import { escapeHtml, formatDateTime } from "./utils/formatters.js";

const navigation = [
  { id: "dashboard", label: "Dashboard" },
  { id: "upload", label: "Upload de CAT" },
  { id: "analysis", label: "Analise documental" },
  { id: "validation", label: "Validacao normativa" },
  { id: "history", label: "Historico" },
  { id: "settings", label: "Configuracoes" },
];

const viewLabels = {
  dashboard: "Dashboard",
  upload: "Upload de CAT",
  analysis: "Analise documental",
  validation: "Validacao normativa",
  history: "Historico",
  settings: "Configuracoes",
  report: "Relatorio tecnico",
};

function renderView(state) {
  switch (state.currentView) {
    case "upload":
      return renderUpload(state);
    case "analysis":
      return renderAnalysis(state);
    case "validation":
      return renderValidation(state);
    case "history":
      return renderHistory(state);
    case "report":
      return renderReport(state);
    case "settings":
      return renderSettings(state);
    case "dashboard":
    default:
      return renderDashboard(state);
  }
}

function buildSummaryText(record) {
  return [
    "Resumo tecnico da analise de CAT",
    "",
    `Arquivo: ${record.fileName}`,
    `Referencia: ${record.processReference}`,
    `Data da analise: ${formatDateTime(record.createdAt)}`,
    `Status: ${record.status}`,
    `Score geral: ${record.score}`,
    "",
    "Campos validados:",
    ...record.report.validatedFields.map((item) => `- ${item}`),
    "",
    "Campos ausentes:",
    ...record.report.missingFields.map((item) => `- ${item}`),
    "",
    "Alertas:",
    ...record.report.alerts.map((item) => `- ${item}`),
    "",
    "Indicios de fraude:",
    ...record.report.fraudSignals.map((item) => `- ${item}`),
    "",
    `Conclusao: ${record.report.conclusion}`,
    `Recomendacao: ${record.report.recommendation}`,
  ].join("\n");
}

function downloadSummary(record) {
  const blob = new Blob([buildSummaryText(record)], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${record.fileName.replace(/\.pdf$/i, "") || "analise-cat"}-resumo.txt`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function renderShell(state) {
  return `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark">CI</div>
          <div>
            <strong>CreaIA</strong>
            <span>Auditoria tecnica SaaS</span>
          </div>
        </div>
        <nav class="sidebar-nav">
          ${navigation
            .map(
              (item) => `
                <button class="nav-item ${state.currentView === item.id ? "active" : ""}" data-view="${item.id}">
                  <span>${escapeHtml(item.label)}</span>
                </button>
              `
            )
            .join("")}
        </nav>
        <div class="sidebar-card">
          <span class="section-kicker">Motor ativo</span>
          <strong>Resolucao 1137/2023 • Anexo IV</strong>
          <p>Regras mockadas para dados obrigatorios, assinatura, integridade visual e risco de fraude.</p>
        </div>
      </aside>

      <div class="content-shell">
        <header class="topbar">
          <div>
            <span class="topbar-label">Painel operacional</span>
            <strong>${escapeHtml(viewLabels[state.currentView] || "Dashboard")}</strong>
          </div>
          <div class="topbar-card">
            <span>Ultima analise</span>
            <strong>${state.currentAnalysis ? escapeHtml(state.currentAnalysis.fileName) : "Sem registros"}</strong>
          </div>
        </header>

        <main class="page-content">
          ${renderView(state)}
        </main>
      </div>

      ${
        state.toast
          ? `<div class="toast" role="status">${escapeHtml(state.toast)}</div>`
          : ""
      }
    </div>
  `;
}

export function mountApp(root) {
  function render() {
    root.innerHTML = renderShell(getState());
  }

  root.addEventListener("click", (event) => {
    const viewTrigger = event.target.closest("[data-view]");
    if (viewTrigger) {
      setView(viewTrigger.dataset.view);
      return;
    }

    const actionTrigger = event.target.closest("[data-action]");
    if (!actionTrigger) return;

    const { action, recordId } = actionTrigger.dataset;

    if (action === "process-upload") processUpload();
    if (action === "seed-sample") seedSampleFile();
    if (action === "reprocess-current") reprocessCurrentAnalysis();
    if (action === "mark-suspect") markAsSuspect();
    if (action === "manual-review") sendToManualReview();
    if (action === "open-analysis" && recordId) openAnalysis(recordId, "analysis");
    if (action === "download-summary" && getState().currentAnalysis) downloadSummary(getState().currentAnalysis);
  });

  root.addEventListener("change", (event) => {
    const fieldInput = event.target.closest("[data-field]");
    if (fieldInput) {
      updateUploadDraft(fieldInput.dataset.field, fieldInput.value);
      return;
    }

    if (event.target.id === "pdf-input") {
      const file = event.target.files?.[0];
      if (file) attachFile(file.name);
    }
  });

  root.addEventListener("dragover", (event) => {
    if (event.target.closest("[data-dropzone]")) {
      event.preventDefault();
    }
  });

  root.addEventListener("drop", (event) => {
    const dropzone = event.target.closest("[data-dropzone]");
    if (!dropzone) return;

    event.preventDefault();
    const file = event.dataTransfer?.files?.[0];
    if (file) attachFile(file.name);
  });

  subscribe(render);
  render();
}
