import { renderEmptyState, renderPanel, renderStatusPill } from "../components/ui.js";
import { escapeHtml } from "../utils/formatters.js";

function renderList(items) {
  return `<ul class="tight-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

export function renderReport(state) {
  const record = state.currentAnalysis;
  if (!record) {
    return renderEmptyState("Relatorio indisponivel", "Processe uma CAT para gerar o resumo tecnico da analise.", "Ir para upload");
  }

  return `
    <section class="page-header">
      <div>
        <span class="section-kicker">Relatorio tecnico</span>
        <h1>Resumo executivo da analise automatizada</h1>
        <div class="report-header-meta">${escapeHtml(record.fileName)} • Score ${record.score} • ${renderStatusPill(record.status)}</div>
      </div>
      <div class="page-actions">
        <button class="secondary-button" data-view="analysis">Voltar para analise</button>
        <button class="ghost-button" data-action="download-summary">Baixar resumo</button>
      </div>
    </section>

    <section class="two-col">
      ${renderPanel("Campos validados", "Elementos confirmados pela simulacao", renderList(record.report.validatedFields))}
      ${renderPanel("Campos ausentes", "Itens com lacuna ou baixa confianca", renderList(record.report.missingFields))}
    </section>
    <section class="two-col">
      ${renderPanel("Alertas encontrados", "Pontos que exigem atencao adicional", renderList(record.report.alerts))}
      ${renderPanel("Indicios de fraude", "Sinais heuristicas de adulteracao ou manipulacao", renderList(record.report.fraudSignals))}
    </section>
    ${renderPanel("Conclusao final", "Parecer tecnico sintetico", `<p class="report-conclusion">${escapeHtml(record.report.conclusion)}</p><p class="report-recommendation">${escapeHtml(record.report.recommendation)}</p>`)}
  `;
}
