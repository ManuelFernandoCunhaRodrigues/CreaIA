import { createAnalysisRecord, detectScenario, getSeedHistory } from "../data/mockAnalysis.js";

const PROCESS_STEPS = [
  "Lendo documento",
  "Extraindo texto",
  "Validando campos",
  "Analisando assinatura",
  "Gerando score",
];

const listeners = new Set();
const timers = new Set();

const history = getSeedHistory().sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));

const state = {
  currentView: "dashboard",
  currentAnalysis: history[0],
  history,
  uploadDraft: {
    fileName: "",
    processReference: "",
    professionalName: "",
    companyName: "",
  },
  processing: null,
  toast: null,
};

function notify() {
  listeners.forEach((listener) => listener(state));
}

function syncCurrentAnalysis(recordId = state.currentAnalysis?.id) {
  state.currentAnalysis = state.history.find((item) => item.id === recordId) || state.history[0] || null;
}

function clearProcessingTimers() {
  timers.forEach((timer) => clearTimeout(timer));
  timers.clear();
}

function queueTimer(callback, delay) {
  const timer = setTimeout(() => {
    timers.delete(timer);
    callback();
  }, delay);
  timers.add(timer);
}

function flash(message) {
  state.toast = message;
  notify();

  queueTimer(() => {
    state.toast = null;
    notify();
  }, 2600);
}

function updateHistoryRecord(recordId, updater) {
  state.history = state.history.map((item) => (item.id === recordId ? updater(item) : item));
  syncCurrentAnalysis(recordId);
  notify();
}

export function getState() {
  return state;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setView(view) {
  state.currentView = view;
  notify();
}

export function updateUploadDraft(field, value) {
  state.uploadDraft = {
    ...state.uploadDraft,
    [field]: value,
  };
  notify();
}

export function attachFile(fileName) {
  state.uploadDraft = {
    ...state.uploadDraft,
    fileName,
  };
  notify();
}

export function seedSampleFile() {
  state.uploadDraft = {
    ...state.uploadDraft,
    fileName: "CAT_rede_drenagem_setor_norte.pdf",
    processReference: state.uploadDraft.processReference || "PROC-2026-0221",
  };
  notify();
}

export function processUpload() {
  if (!state.uploadDraft.fileName) {
    flash("Selecione um PDF de CAT ou atestado tecnico para iniciar a simulacao.");
    return;
  }

  clearProcessingTimers();
  state.processing = {
    active: true,
    currentIndex: 0,
    steps: PROCESS_STEPS,
    currentStep: PROCESS_STEPS[0],
  };
  notify();

  PROCESS_STEPS.forEach((step, index) => {
    queueTimer(() => {
      state.processing = {
        active: true,
        currentIndex: index,
        steps: PROCESS_STEPS,
        currentStep: step,
      };
      notify();
    }, index * 520);
  });

  queueTimer(() => {
    const analysis = createAnalysisRecord({
      scenarioKey: detectScenario(state.uploadDraft),
      ...state.uploadDraft,
    });

    state.history = [analysis, ...state.history];
    state.currentAnalysis = analysis;
    state.currentView = "analysis";
    state.processing = null;
    state.uploadDraft = {
      fileName: analysis.fileName,
      processReference: analysis.processReference,
      professionalName: analysis.extraction.responsaveisTecnicos[0]?.["Nome completo"] || "",
      companyName: analysis.extraction.contratada["Razao Social"] || "",
    };
    notify();
    flash("Analise simulada concluida com sucesso.");
  }, PROCESS_STEPS.length * 520 + 240);
}

export function openAnalysis(recordId, view = "analysis") {
  syncCurrentAnalysis(recordId);
  state.currentView = view;
  notify();
}

export function markAsSuspect() {
  if (!state.currentAnalysis) return;

  updateHistoryRecord(state.currentAnalysis.id, (item) => ({
    ...item,
    status: "suspect",
    score: Math.max(18, item.score - 8),
    report: {
      ...item.report,
      alerts: [...item.report.alerts, "Documento sinalizado manualmente como suspeito"],
      recommendation: "Preservar a evidencia, bloquear aprovacao e encaminhar para auditoria manual.",
    },
  }));
  flash("Registro marcado como suspeito para aprofundamento antifraude.");
}

export function sendToManualReview() {
  if (!state.currentAnalysis) return;

  updateHistoryRecord(state.currentAnalysis.id, (item) => ({
    ...item,
    status: item.status === "suspect" ? "suspect" : "review",
    report: {
      ...item.report,
      alerts: [...item.report.alerts, "Fluxo redirecionado para revisao manual"],
      recommendation: "Executar conferencia humana do documento antes de decidir a aprovacao.",
    },
  }));
  flash("Analise encaminhada para revisao manual.");
}

export function reprocessCurrentAnalysis() {
  if (!state.currentAnalysis) {
    flash("Nenhuma analise disponivel para reprocessamento.");
    return;
  }

  state.uploadDraft = {
    fileName: state.currentAnalysis.fileName,
    processReference: state.currentAnalysis.processReference,
    professionalName: state.currentAnalysis.extraction.responsaveisTecnicos[0]?.["Nome completo"] || "",
    companyName: state.currentAnalysis.extraction.contratada["Razao Social"] || "",
  };
  notify();
  processUpload();
}
