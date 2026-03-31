const DATE_FORMATTER = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "medium",
  timeStyle: "short",
});

export function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function formatDateTime(dateValue) {
  return DATE_FORMATTER.format(new Date(dateValue));
}

export function formatPercent(value) {
  return `${Math.round(value)}%`;
}

export function formatMinutes(value) {
  return `${value.toFixed(1)} min`;
}

export function statusLabel(status) {
  return (
    {
      approved: "Aprovado",
      review: "Em revisao",
      rejected: "Reprovado",
      suspect: "Suspeita de fraude",
    }[status] || "Em analise"
  );
}

export function validationLabel(status) {
  return (
    {
      success: "Conformidade",
      warning: "Alerta",
      error: "Nao conformidade",
    }[status] || "Em analise"
  );
}

export function scoreTone(score) {
  if (score >= 80) {
    return "success";
  }

  if (score >= 60) {
    return "warning";
  }

  return "danger";
}

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
