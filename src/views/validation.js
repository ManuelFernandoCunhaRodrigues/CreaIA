import { renderEmptyState, renderPanel, renderValidationList } from "../components/ui.js";

export function renderValidation(state) {
  const record = state.currentAnalysis;
  if (!record) {
    return renderEmptyState("Sem analise ativa", "Processe uma CAT para visualizar a camada de validacao normativa.", "Ir para upload");
  }

  const summary = {
    success: record.validations.filter((item) => item.status === "success").length,
    warning: record.validations.filter((item) => item.status === "warning").length,
    error: record.validations.filter((item) => item.status === "error").length,
  };

  return `
    <section class="page-header">
      <div>
        <span class="section-kicker">Validacao normativa</span>
        <h1>Checklist aderente ao Anexo IV da Resolucao 1137/2023</h1>
        <p>Leitura orientada a conformidade, alertas e nao conformidades com foco em integridade documental.</p>
      </div>
      <div class="page-actions">
        <button class="secondary-button" data-view="analysis">Voltar para analise</button>
        <button class="ghost-button" data-view="report">Abrir relatorio</button>
      </div>
    </section>

    <section class="metric-grid metric-grid-compact">
      <article class="summary-card success"><strong>${summary.success}</strong><span>Conformidades</span></article>
      <article class="summary-card warning"><strong>${summary.warning}</strong><span>Alertas</span></article>
      <article class="summary-card danger"><strong>${summary.error}</strong><span>Nao conformidades</span></article>
    </section>

    ${renderPanel("Lista consolidada de validacoes", "Cada item representa uma regra simulada de consistencia ou aderencia normativa", renderValidationList(record.validations))}
  `;
}
