import {
  renderEmptyState,
  renderJsonCard,
  renderPanel,
  renderScoreSummary,
  renderSignatureCard,
  renderValidationList,
} from "../components/ui.js";
import { escapeHtml, formatDateTime } from "../utils/formatters.js";

export function renderAnalysis(state) {
  const record = state.currentAnalysis;
  if (!record) {
    return renderEmptyState("Nenhuma CAT analisada", "Envie um documento para visualizar extracao, score e heuristicas antifraude.", "Ir para upload");
  }

  return `
    <section class="page-header">
      <div>
        <span class="section-kicker">Analise documental</span>
        <h1>Extracao estruturada, score tecnico e camada antifraude</h1>
        <p>Arquivo analisado em ${escapeHtml(formatDateTime(record.createdAt))} com referencia ${escapeHtml(record.processReference)}.</p>
      </div>
      <div class="page-actions">
        <button class="secondary-button" data-view="validation">Validacao normativa</button>
        <button class="ghost-button" data-view="report">Gerar relatorio</button>
      </div>
    </section>

    ${renderScoreSummary(record)}

    <section class="actions-row">
      <button class="secondary-button" data-view="upload">Corrigir dados</button>
      <button class="secondary-button" data-action="reprocess-current">Reprocessar CAT</button>
      <button class="secondary-button" data-view="report">Gerar relatorio</button>
      <button class="ghost-button" data-action="download-summary">Baixar resumo da analise</button>
      <button class="danger-button" data-action="mark-suspect">Marcar como suspeito</button>
      <button class="ghost-button" data-action="manual-review">Enviar para revisao manual</button>
    </section>

    <section class="analysis-grid">
      <div class="analysis-main">
        ${renderJsonCard("Dados da obra/servico", "Estruturacao simulada do cabecalho operacional", record.extraction.obraServico)}
        ${renderJsonCard("Dados do contratante", "Campos obrigatorios do Anexo IV", record.extraction.contratante)}
        ${renderJsonCard("Dados da contratada", "Pessoa juridica contratada", record.extraction.contratada)}
        ${renderJsonCard("Responsaveis tecnicos", "Profissionais habilitados identificados", record.extraction.responsaveisTecnicos)}
        ${renderJsonCard("Descricao dos servicos", "Texto normalizado com sinais de qualidade tecnica", record.extraction.descricaoServicos)}
        ${renderJsonCard("Identificacao do signatario", "Bloco de assinatura e qualificacao do emissor", record.extraction.signatario)}
        ${renderJsonCard("Assinaturas", "Evidencias extraidas do rodape documental", record.extraction.assinaturas)}
      </div>
      <aside class="analysis-side">
        ${renderPanel("Sinais prioritarios", "Resumo executivo da IA simulada", `<ul class="tight-list">${record.aiFeedback.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`)}
        ${renderPanel("Validacao documental", "Resumo dos checks obrigatorios", renderValidationList(record.validations.slice(0, 6)))}
        ${renderPanel("Modulo de assinatura e fraude", "Heuristicas visuais, compatibilidade e risco documental", renderSignatureCard(record.signatureAnalysis), "panel-plain")}
      </aside>
    </section>
  `;
}
