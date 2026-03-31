import { getTrendSeries } from "../data/mockAnalysis.js";
import { renderHistoryRows, renderMetricCard, renderPanel, renderStatusPill } from "../components/ui.js";
import { formatMinutes, formatPercent } from "../utils/formatters.js";

function computeMetrics(history) {
  const total = history.length || 1;
  const approved = history.filter((item) => item.status === "approved").length;
  const review = history.filter((item) => item.status === "review").length;
  const rejected = history.filter((item) => item.status === "rejected").length;
  const suspect = history.filter((item) => item.status === "suspect").length;
  const averageTime = history.reduce((sum, item) => sum + item.analysisTimeMinutes, 0) / total;
  const inconsistent = history.filter((item) => item.validations.some((entry) => entry.status !== "success")).length;

  return {
    total,
    approved,
    review,
    rejected,
    suspect,
    averageTime,
    inconsistencyRate: (inconsistent / total) * 100,
    fraudRate: (suspect / total) * 100,
  };
}

function renderTrend(history) {
  const series = getTrendSeries(history);

  return `
    <section class="trend-chart">
      ${series
        .map(
          (point) => `
            <div class="trend-col">
              <span class="trend-bar trend-bar-total" style="height:${point.total * 2.3}px"></span>
              <span class="trend-bar trend-bar-approved" style="height:${point.approvals * 2.1}px"></span>
              <span class="trend-bar trend-bar-flagged" style="height:${Math.max(20, point.flagged * 8)}px"></span>
              <small>${point.label}</small>
            </div>
          `
        )
        .join("")}
    </section>
  `;
}

export function renderDashboard(state) {
  const metrics = computeMetrics(state.history);
  const active = state.currentAnalysis;

  return `
    <section class="hero-banner">
      <div>
        <span class="section-kicker">Fluxo MVP</span>
        <h1>Auditoria inteligente de CATs com foco normativo, rastreabilidade e antifraude.</h1>
        <p>Simule o fluxo completo de Upload → Extracao → Validacao → Assinatura → Score → Feedback → Relatorio em uma interface SaaS pronta para evoluir para OCR, API e banco de dados.</p>
        <div class="hero-actions">
          <button class="primary-button" data-view="upload">Nova analise</button>
          <button class="secondary-button" data-view="report">Ver relatorio atual</button>
        </div>
      </div>
      <div class="hero-side">
        <div class="hero-stat">
          <span>Analise em foco</span>
          <strong>${active?.score || "--"}</strong>
          ${active ? renderStatusPill(active.status) : ""}
        </div>
        <div class="hero-flow">
          <span>Upload</span>
          <span>Extracao</span>
          <span>Validacao</span>
          <span>Assinatura</span>
          <span>Score</span>
          <span>Relatorio</span>
        </div>
      </div>
    </section>

    <section class="metric-grid">
      ${renderMetricCard({ label: "CATs analisadas", value: String(metrics.total), meta: "Base historica do prototipo", tone: "primary" })}
      ${renderMetricCard({ label: "Aprovadas", value: String(metrics.approved), meta: `${metrics.review} em revisao e ${metrics.rejected} reprovadas`, tone: "success" })}
      ${renderMetricCard({ label: "Tempo medio", value: formatMinutes(metrics.averageTime), meta: "Processamento simulado de 2 a 3 segundos", tone: "neutral" })}
      ${renderMetricCard({ label: "Taxa de inconsistencias", value: formatPercent(metrics.inconsistencyRate), meta: "Campos com alerta ou nao conformidade", tone: "warning" })}
      ${renderMetricCard({ label: "Taxa de suspeita de fraude", value: formatPercent(metrics.fraudRate), meta: `${metrics.suspect} casos sinalizados`, tone: "danger" })}
    </section>

    <section class="two-col">
      ${renderPanel(
        "Evolucao das analises",
        "Visao sintetica de volume, aprovacoes e documentos sinalizados",
        `${renderTrend(state.history)}
         <div class="legend-row">
           <span><i class="legend-dot legend-total"></i>Total</span>
           <span><i class="legend-dot legend-approved"></i>Aprovadas</span>
           <span><i class="legend-dot legend-flagged"></i>Suspeitas</span>
         </div>`
      )}
      ${renderPanel(
        "Checklist de aderencia ao Anexo IV",
        "Pontos estruturais monitorados pela camada de regras do MVP",
        `<div class="check-grid">
          <span>Dados da obra e do servico</span>
          <span>Contratante e contratada</span>
          <span>Responsaveis tecnicos</span>
          <span>Descricao com quantitativos</span>
          <span>Identificacao do signatario</span>
          <span>Assinaturas e integridade visual</span>
          <span>Local, data e papel timbrado</span>
          <span>Indicios de rasura, recorte ou montagem</span>
        </div>`
      )}
    </section>

    ${renderPanel("Ultimas analises", "Historico recente para rastreabilidade", renderHistoryRows(state.history.slice(0, 4)))}
  `;
}
