import { renderPanel, renderProgress } from "../components/ui.js";
import { escapeHtml } from "../utils/formatters.js";

export function renderUpload(state) {
  const draft = state.uploadDraft;

  return `
    <section class="page-header">
      <div>
        <span class="section-kicker">Upload de CAT</span>
        <h1>Envio e processamento simulado de documento tecnico</h1>
        <p>O MVP simula OCR, leitura documental, verificacao normativa e heuristicas antifraude sem backend real.</p>
      </div>
      <div class="page-actions">
        <button class="secondary-button" data-action="seed-sample">Carregar exemplo</button>
        <button class="ghost-button" data-view="analysis">Abrir ultima analise</button>
      </div>
    </section>

    <section class="upload-layout">
      <div class="upload-dropzone" data-dropzone="true">
        <input class="sr-only" id="pdf-input" type="file" accept="application/pdf" />
        <label for="pdf-input" class="dropzone-inner">
          <span class="dropzone-badge">PDF</span>
          <h2>${draft.fileName ? escapeHtml(draft.fileName) : "Arraste um PDF ou clique para selecionar"}</h2>
          <p>CATs e atestados tecnicos com analise simulada orientada ao Anexo IV da Resolucao 1137/2023.</p>
          <span class="dropzone-hint">Sem OCR real nesta fase. O nome do arquivo pode acionar cenarios como aprovado, revisao, reprovado ou suspeita de fraude.</span>
        </label>
      </div>

      <div class="form-stack">
        ${renderPanel(
          "Contexto opcional",
          "Campos usados para enriquecer a simulacao e facilitar rastreabilidade",
          `<label class="field">
             <span>Numero do processo</span>
             <input type="text" data-field="processReference" value="${escapeHtml(draft.processReference)}" placeholder="PROC-2026-0001" />
           </label>
           <label class="field">
             <span>Nome do profissional</span>
             <input type="text" data-field="professionalName" value="${escapeHtml(draft.professionalName)}" placeholder="Nome do responsavel tecnico" />
           </label>
           <label class="field">
             <span>Empresa</span>
             <input type="text" data-field="companyName" value="${escapeHtml(draft.companyName)}" placeholder="Razao social da contratada" />
           </label>
           <button class="primary-button button-wide" data-action="process-upload">Processar CAT</button>`
        )}
        ${renderProgress(state.processing)}
      </div>
    </section>
  `;
}
