import {
  escapeHtml,
  formatDateTime,
  formatMinutes,
  formatPercent,
  scoreTone,
  statusLabel,
  validationLabel,
} from "../utils/formatters.js";

export function renderStatusPill(status) {
  return `<span class="pill pill-${status}">${escapeHtml(statusLabel(status))}</span>`;
}

export function renderValidationPill(status) {
  return `<span class="mini-pill mini-pill-${status}">${escapeHtml(validationLabel(status))}</span>`;
}

export function renderMetricCard({ label, value, meta, tone = "neutral" }) {
  return `
    <article class="metric-card metric-card-${tone}">
      <span class="metric-label">${escapeHtml(label)}</span>
      <strong class="metric-value">${escapeHtml(value)}</strong>
      <span class="metric-meta">${escapeHtml(meta)}</span>
    </article>
  `;
}

export function renderPanel(title, subtitle, content, extraClass = "") {
  return `
    <section class="panel ${extraClass}">
      <div class="panel-head">
        <div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(subtitle)}</p>
        </div>
      </div>
      <div class="panel-body">
        ${content}
      </div>
    </section>
  `;
}

export function renderJsonCard(title, subtitle, data) {
  return renderPanel(
    title,
    subtitle,
    `<pre class="json-block">${escapeHtml(JSON.stringify(data, null, 2))}</pre>`,
    "panel-code"
  );
}

export function renderScoreSummary(record) {
  const tone = scoreTone(record.score);
  const bars = record.scoreBreakdown
    .map(
      (item) => `
        <div class="score-row">
          <div class="score-row-head">
            <span>${escapeHtml(item.label)}</span>
            <strong>${item.inverse ? `${100 - item.value}` : item.value}/100</strong>
          </div>
          <div class="score-track">
            <span class="score-fill ${item.inverse ? "inverse" : ""}" style="width:${item.inverse ? 100 - item.value : item.value}%"></span>
          </div>
        </div>
      `
    )
    .join("");

  return `
    <section class="score-hero score-hero-${tone}">
      <div class="score-ring">
        <strong>${record.score}</strong>
        <span>Score geral</span>
      </div>
      <div class="score-copy">
        <div class="score-topline">
          ${renderStatusPill(record.status)}
          <span class="confidence-tag">Tempo medio ${escapeHtml(formatMinutes(record.analysisTimeMinutes))}</span>
        </div>
        <h2>${escapeHtml(record.fileName)}</h2>
        <p>${escapeHtml(record.processReference)}</p>
        <div class="score-breakdown">${bars}</div>
      </div>
    </section>
  `;
}

export function renderValidationList(items) {
  return `
    <div class="validation-list">
      ${items
        .map(
          (item) => `
            <article class="validation-item validation-item-${item.status}">
              <div class="validation-title">
                <span class="status-dot status-dot-${item.status}"></span>
                <strong>${escapeHtml(item.label)}</strong>
                ${renderValidationPill(item.status)}
              </div>
              <p>${escapeHtml(item.detail)}</p>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

export function renderSignatureCard(signature) {
  return `
    <section class="signature-card signature-card-${signature.tone}">
      <div class="signature-preview signature-preview-${signature.tone}">
        <svg viewBox="0 0 240 96" aria-hidden="true">
          <path d="M10 68 C35 30, 52 72, 74 48 S122 22, 140 54 S182 80, 228 34"></path>
          <path d="M66 82 C94 64, 110 90, 134 68"></path>
        </svg>
        <span>${escapeHtml(signature.visualTag)}</span>
      </div>
      <div class="signature-copy">
        <div class="signature-topline">
          <strong>${escapeHtml(signature.title)}</strong>
          <span>${escapeHtml(formatPercent(signature.confidence))} de confianca heuristica</span>
        </div>
        <p>${escapeHtml(signature.summary)}</p>
        <ul class="tight-list">
          ${signature.checks.map((check) => `<li>${escapeHtml(check)}</li>`).join("")}
        </ul>
        <div class="detail-chip-row">
          <span class="detail-chip">Uso repetido: ${escapeHtml(signature.repeatedSignatureRisk)}</span>
        </div>
      </div>
    </section>
  `;
}

export function renderProgress(processing) {
  if (!processing) return "";

  return `
    <section class="progress-card">
      <div class="progress-head">
        <div>
          <h3>Pipeline de analise em andamento</h3>
          <p>${escapeHtml(processing.currentStep)}</p>
        </div>
        <strong>${processing.currentIndex + 1}/${processing.steps.length}</strong>
      </div>
      <div class="progress-track">
        <span style="width:${((processing.currentIndex + 1) / processing.steps.length) * 100}%"></span>
      </div>
      <div class="progress-steps">
        ${processing.steps
          .map(
            (step, index) => `
              <div class="progress-step ${index <= processing.currentIndex ? "active" : ""}">
                <span>${index + 1}</span>
                <small>${escapeHtml(step)}</small>
              </div>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

export function renderHistoryRows(history) {
  return `
    <div class="history-table">
      ${history
        .map(
          (item) => `
            <article class="history-row">
              <div class="history-main">
                <strong>${escapeHtml(item.fileName)}</strong>
                <span>${escapeHtml(formatDateTime(item.createdAt))}</span>
              </div>
              <div class="history-meta">
                <span class="history-score">${item.score}</span>
                ${renderStatusPill(item.status)}
                <button class="ghost-button" data-action="open-analysis" data-record-id="${item.id}">Abrir</button>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

export function renderEmptyState(title, description, actionLabel) {
  return `
    <section class="empty-state">
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(description)}</p>
      <button class="primary-button" data-view="upload">${escapeHtml(actionLabel)}</button>
    </section>
  `;
}
