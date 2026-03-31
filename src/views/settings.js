import { renderPanel } from "../components/ui.js";

export function renderSettings() {
  return `
    <section class="page-header">
      <div>
        <span class="section-kicker">Configuracoes</span>
        <h1>Parametros simulados do ambiente de auditoria</h1>
        <p>Preferencias visuais e operacionais preparadas para futura integracao com OCR, API, armazenamento e trilha de auditoria.</p>
      </div>
    </section>

    <section class="two-col">
      ${renderPanel(
        "Regras do motor",
        "Indicadores exibidos apenas para o prototipo",
        `<div class="setting-list">
          <label><span>Threshold de aprovacao automatica</span><strong>80 pontos</strong></label>
          <label><span>Threshold de revisao manual</span><strong>60 pontos</strong></label>
          <label><span>Sensibilidade antifraude</span><strong>Alta</strong></label>
          <label><span>Trilha de auditoria</span><strong>Ativa</strong></label>
        </div>`
      )}
      ${renderPanel(
        "Roadmap de producao",
        "Estrutura preparada para expansao posterior",
        `<div class="setting-list">
          <label><span>OCR real e parser PDF</span><strong>Pendente</strong></label>
          <label><span>API de analise IA</span><strong>Pendente</strong></label>
          <label><span>Banco de dados</span><strong>Pendente</strong></label>
          <label><span>Fila de revisao humana</span><strong>Mapeada</strong></label>
        </div>`
      )}
    </section>
  `;
}
