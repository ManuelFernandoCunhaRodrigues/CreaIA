import { renderHistoryRows, renderPanel } from "../components/ui.js";

export function renderHistory(state) {
  return `
    <section class="page-header">
      <div>
        <span class="section-kicker">Historico</span>
        <h1>Rastreabilidade das CATs analisadas</h1>
        <p>Consulte o historico do prototipo com score, status final e acesso rapido aos registros avaliados.</p>
      </div>
      <div class="page-actions">
        <button class="primary-button" data-view="upload">Nova analise</button>
      </div>
    </section>

    ${renderPanel("Lista de documentos", "Ordenada do mais recente para o mais antigo", renderHistoryRows(state.history))}
  `;
}
