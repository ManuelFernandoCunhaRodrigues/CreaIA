let analysisCounter = 0;

const templates = {
  approved: {
    fileName: "CAT_regularizacao_ponte_rio_verde.pdf",
    processReference: "PROC-2026-0148",
    status: "approved",
    score: 91,
    analysisTimeMinutes: 5.4,
    extraction: {
      obraServico: {
        "Contrato/Convenio": "Contrato 028/2025 - Recuperacao estrutural de ponte urbana",
        "Local de realizacao completo": "Av. Beira Rio, Setor Central, Goiania/GO",
        "Periodo de realizacao": "03/01/2025 a 15/09/2025",
        "Periodo executado": "03/01/2025 a 29/08/2025",
        "Prazo contratual": "255 dias",
        "Parcelas executadas": "4 de 4 parcelas concluidas",
      },
      contratante: {
        Tipo: "Pessoa Juridica",
        "Nome/Razao Social": "Prefeitura Municipal de Goiania",
        "CPF ou CNPJ": "01.612.092/0001-23",
      },
      contratada: {
        "Razao Social": "Helix Engenharia de Infraestrutura Ltda.",
        CNPJ: "18.457.992/0001-18",
      },
      responsaveisTecnicos: [
        {
          "Nome completo": "Mariana Torres de Araujo",
          "Titulo profissional": "Engenheira Civil",
          RNP: "1701122334",
          "Registro no CREA": "CREA-GO 198765/D",
        },
      ],
      descricaoServicos: {
        "Texto completo":
          "Recuperacao de pilares, reforco de longarinas, substituicao de aparelhos de apoio e impermeabilizacao do tabuleiro.",
        "Quantitativos identificados":
          "1 ponte recuperada, 6 pilares reforcados, 320 m2 de impermeabilizacao e 88 m de guarda-corpo substituidos.",
        "Indicacao de clareza tecnica": "Alta",
        "Sinais de descricao generica ou insuficiente": "Nao identificados",
      },
      signatario: {
        Nome: "Ricardo Azevedo Lima",
        "Cargo/funcao": "Secretario Municipal de Infraestrutura",
        CPF: "214.550.880-20",
        RNP: "Nao aplicavel",
        "Tipo de signatario": "Representante do contratante",
      },
      assinaturas: {
        "Assinatura do representante do contratante": "Detectada",
        "Assinatura do profissional habilitado": "Detectada",
        "Data da assinatura": "18/09/2025",
        "Evidencia visual da assinatura detectada": "Trecho localizado no rodape com carimbo institucional",
        "Status de integridade da assinatura": "Assinatura aparentemente integra",
      },
    },
    validations: [
      { label: "CPF valido", status: "success", detail: "CPF do signatario validado." },
      { label: "CNPJ valido", status: "success", detail: "Contratante e contratada coerentes." },
      { label: "RNP presente e coerente", status: "success", detail: "RNP compativel." },
      { label: "Registro CREA informado quando necessario", status: "success", detail: "Registro completo." },
      { label: "Datas coerentes", status: "success", detail: "Cronologia compativel." },
      { label: "Periodo de execucao compativel com o contrato", status: "success", detail: "Execucao dentro do prazo." },
      { label: "Descricao com detalhamento suficiente", status: "success", detail: "Escopo rastreavel." },
      { label: "Descricao contendo quantitativos", status: "success", detail: "Quantitativos identificados." },
      { label: "Identificacao completa do signatario", status: "success", detail: "Nome, cargo e CPF presentes." },
      { label: "Assinaturas detectadas", status: "success", detail: "Assinaturas do contratante e RT detectadas." },
      { label: "Local e data de expedicao presentes", status: "success", detail: "Expedicao identificada." },
      { label: "Documento com aparencia de original", status: "success", detail: "Sem sinais relevantes de montagem." },
      { label: "Ausencia de rasuras visiveis", status: "success", detail: "Sem rasuras evidentes." },
      { label: "Ausencia de cortes, montagens ou sobreposicao suspeita", status: "success", detail: "Sem anomalias." },
      { label: "Atestado em papel timbrado ou com carimbo padronizado", status: "success", detail: "Cabecalho institucional presente." },
    ],
    scoreBreakdown: [
      { label: "Completude", value: 94 },
      { label: "Consistencia", value: 90 },
      { label: "Conformidade normativa", value: 93 },
      { label: "Confiabilidade documental", value: 88 },
      { label: "Integridade da assinatura", value: 95 },
      { label: "Risco de fraude", value: 14, inverse: true },
    ],
    signatureAnalysis: {
      title: "Assinatura aparentemente integra",
      tone: "success",
      confidence: 96,
      summary: "Bloco de assinatura com traco continuo, compressao uniforme e aderencia entre carimbo e signatario.",
      checks: [
        "Assinatura do representante detectada na area esperada.",
        "Assinatura da profissional habilitada detectada com padrao visual consistente.",
        "Sem recortes artificiais ou divergencia de resolucao.",
      ],
      visualTag: "Recorte consistente da area assinada",
      repeatedSignatureRisk: "Baixo",
    },
    aiFeedback: [
      "O documento atende de forma ampla aos requisitos essenciais do Anexo IV da Resolucao 1137/2023.",
      "A descricao tecnica apresenta detalhamento e quantitativos suficientes para suportar a analise.",
      "Nao foram identificados indicios materiais de adulteracao ou inconsistencias relevantes no bloco de assinaturas.",
    ],
    report: {
      validatedFields: [
        "Dados da obra e do contratante completos",
        "Responsavel tecnico identificado com RNP e CREA",
        "Assinaturas detectadas com integridade visual satisfatoria",
      ],
      missingFields: ["Nenhum campo critico ausente"],
      alerts: ["Sem alertas impeditivos"],
      fraudSignals: ["Sem indicios relevantes de fraude documental"],
      conclusion: "CAT com alto grau de completude e aderencia normativa, apta para aprovacao automatizada.",
      recommendation: "Manter trilha de auditoria e seguir para homologacao final.",
    },
  },
  review: {
    fileName: "CAT_rede_drenagem_setor_norte.pdf",
    processReference: "PROC-2026-0221",
    status: "review",
    score: 73,
    analysisTimeMinutes: 6.7,
    extraction: {
      obraServico: {
        "Contrato/Convenio": "Tomada de Precos 091/2025 - Implantacao de drenagem urbana",
        "Local de realizacao completo": "Rua das Acacias, Setor Norte, Palmas/TO",
        "Periodo de realizacao": "12/02/2025 a 18/10/2025",
        "Periodo executado": "12/02/2025 a 30/09/2025",
        "Prazo contratual": "248 dias",
        "Parcelas executadas": "3 de 4 parcelas executadas",
      },
      contratante: {
        Tipo: "Pessoa Juridica",
        "Nome/Razao Social": "Secretaria de Obras de Palmas",
        "CPF ou CNPJ": "24.851.511/0001-60",
      },
      contratada: {
        "Razao Social": "Norte Drenagem e Pavimentacao SPE",
        CNPJ: "21.115.000/0001-62",
      },
      responsaveisTecnicos: [
        {
          "Nome completo": "Eduardo Rangel Moraes",
          "Titulo profissional": "Engenheiro Civil",
          RNP: "1709988771",
          "Registro no CREA": "CREA-TO 28771/D",
        },
      ],
      descricaoServicos: {
        "Texto completo": "Execucao de drenagem profunda e superficial, recomposicao de pavimento e adequacao de bocas de lobo.",
        "Quantitativos identificados": "418 m de galerias, 22 bocas de lobo, 1.120 m2 de recomposicao asfaltica.",
        "Indicacao de clareza tecnica": "Media",
        "Sinais de descricao generica ou insuficiente": "Detalhamento parcial de metodo executivo e lote finalizado.",
      },
      signatario: {
        Nome: "Carlos Menezes de Souza",
        "Cargo/funcao": "Fiscal do Contrato",
        CPF: "Nao identificado",
        RNP: "Nao aplicavel",
        "Tipo de signatario": "Representante do contratante",
      },
      assinaturas: {
        "Assinatura do representante do contratante": "Detectada com baixa nitidez",
        "Assinatura do profissional habilitado": "Detectada",
        "Data da assinatura": "02/10/2025",
        "Evidencia visual da assinatura detectada": "Assinatura com artefato de compressao no canto inferior direito",
        "Status de integridade da assinatura": "Assinatura com ressalvas visuais",
      },
    },
    validations: [
      { label: "CPF valido", status: "warning", detail: "CPF do signatario principal nao identificado." },
      { label: "CNPJ valido", status: "success", detail: "CNPJ da contratante e contratada coerentes." },
      { label: "RNP presente e coerente", status: "success", detail: "Responsavel tecnico com RNP compativel." },
      { label: "Registro CREA informado quando necessario", status: "success", detail: "Registro CREA informado." },
      { label: "Datas coerentes", status: "success", detail: "Datas sem inconsistencias materiais." },
      { label: "Periodo de execucao compativel com o contrato", status: "warning", detail: "Ultima parcela nao esta explicitamente encerrada." },
      { label: "Descricao com detalhamento suficiente", status: "warning", detail: "Detalhamento tecnico parcial." },
      { label: "Descricao contendo quantitativos", status: "success", detail: "Quantitativos presentes." },
      { label: "Identificacao completa do signatario", status: "warning", detail: "Nome e cargo presentes, porem CPF nao identificado." },
      { label: "Assinaturas detectadas", status: "success", detail: "Assinaturas presentes, com baixa nitidez no contratante." },
      { label: "Local e data de expedicao presentes", status: "success", detail: "Expedicao identificada." },
      { label: "Documento com aparencia de original", status: "warning", detail: "Compressao irregular localizada." },
      { label: "Ausencia de rasuras visiveis", status: "success", detail: "Sem rasuras evidentes." },
      { label: "Ausencia de cortes, montagens ou sobreposicao suspeita", status: "warning", detail: "Existe diferenca de contraste localizada." },
      { label: "Atestado em papel timbrado ou com carimbo padronizado", status: "success", detail: "Papel timbrado identificado." },
    ],
    scoreBreakdown: [
      { label: "Completude", value: 78 },
      { label: "Consistencia", value: 75 },
      { label: "Conformidade normativa", value: 72 },
      { label: "Confiabilidade documental", value: 66 },
      { label: "Integridade da assinatura", value: 64 },
      { label: "Risco de fraude", value: 34, inverse: true },
    ],
    signatureAnalysis: {
      title: "Assinatura com indicios leves de edicao",
      tone: "warning",
      confidence: 72,
      summary: "Assinaturas nas areas esperadas, mas com variacao de compressao e contraste no bloco do contratante.",
      checks: [
        "Assinaturas presentes no rodape e associadas aos nomes declarados.",
        "CPF do signatario nao foi localizado de forma integra no mesmo bloco.",
        "Baixa nitidez sugere revisao manual preventiva.",
      ],
      visualTag: "Recorte com contraste irregular",
      repeatedSignatureRisk: "Moderado",
    },
    aiFeedback: [
      "O documento apresenta conformidade parcial e exige revisao complementar dos dados de identificacao do signatario.",
      "A descricao dos servicos possui quantitativos, mas ainda carece de detalhamento suficiente para rastrear todas as frentes executivas.",
      "A integridade visual da assinatura do representante do contratante requer validacao manual para afastar risco residual.",
    ],
    report: {
      validatedFields: [
        "CNPJ de contratante e contratada validados",
        "Responsavel tecnico identificado com CREA e RNP",
        "Quantitativos relevantes encontrados no corpo do atestado",
      ],
      missingFields: ["CPF do signatario principal nao identificado de forma conclusiva"],
      alerts: ["Assinatura do contratante com baixa nitidez", "Descricao tecnica com detalhamento parcial"],
      fraudSignals: ["Diferenca localizada de contraste no bloco de assinatura"],
      conclusion: "CAT com aderencia normativa parcial, sem impedimento definitivo, mas com necessidade de revisao manual.",
      recommendation: "Solicitar validacao humana do bloco de assinatura e da identificacao do signatario.",
    },
  },
  rejected: {
    fileName: "CAT_reforma_mercado_municipal_inconsistente.pdf",
    processReference: "PROC-2026-0102",
    status: "rejected",
    score: 46,
    analysisTimeMinutes: 7.1,
    extraction: {
      obraServico: {
        "Contrato/Convenio": "Nao identificado",
        "Local de realizacao completo": "Mercado Municipal, Centro, Uberlandia/MG",
        "Periodo de realizacao": "03/04/2025 a 15/06/2025",
        "Periodo executado": "03/04/2025 a 29/08/2025",
        "Prazo contratual": "72 dias",
        "Parcelas executadas": "Informacao nao declarada",
      },
      contratante: {
        Tipo: "Pessoa Juridica",
        "Nome/Razao Social": "Secretaria de Abastecimento de Uberlandia",
        "CPF ou CNPJ": "11.111.111/1111-11",
      },
      contratada: { "Razao Social": "Mercurio Reformas Tecnicas", CNPJ: "Nao identificado" },
      responsaveisTecnicos: [
        {
          "Nome completo": "Rodrigo Farias",
          "Titulo profissional": "Engenheiro Civil",
          RNP: "Nao identificado",
          "Registro no CREA": "Nao informado",
        },
      ],
      descricaoServicos: {
        "Texto completo": "Servicos de reforma geral do predio e adequacoes complementares.",
        "Quantitativos identificados": "Nao identificados",
        "Indicacao de clareza tecnica": "Baixa",
        "Sinais de descricao generica ou insuficiente": "Descricao generica, sem metodos, unidades ou quantitativos.",
      },
      signatario: {
        Nome: "Nao identificado",
        "Cargo/funcao": "Nao identificado",
        CPF: "Nao identificado",
        RNP: "Nao aplicavel",
        "Tipo de signatario": "Nao identificado",
      },
      assinaturas: {
        "Assinatura do representante do contratante": "Nao detectada",
        "Assinatura do profissional habilitado": "Detectada parcialmente",
        "Data da assinatura": "Nao identificada",
        "Evidencia visual da assinatura detectada": "Fragmento parcial sem correspondencia clara com carimbo ou nome",
        "Status de integridade da assinatura": "Assinatura incompativel com os dados declarados",
      },
    },
    validations: [
      { label: "CPF valido", status: "error", detail: "CPF do signatario ausente." },
      { label: "CNPJ valido", status: "error", detail: "CNPJ do contratante inconsistente e contratada sem identificacao." },
      { label: "RNP presente e coerente", status: "error", detail: "RNP do responsavel tecnico nao localizado." },
      { label: "Registro CREA informado quando necessario", status: "error", detail: "Registro CREA nao informado." },
      { label: "Datas coerentes", status: "error", detail: "Periodo executado extrapola o prazo contratual." },
      { label: "Periodo de execucao compativel com o contrato", status: "error", detail: "Nao ha compatibilidade entre prazo e execucao declarada." },
      { label: "Descricao com detalhamento suficiente", status: "error", detail: "Descricao generica, sem elementos tecnicos minimos." },
      { label: "Descricao contendo quantitativos", status: "error", detail: "Nao foram identificados quantitativos validos." },
      { label: "Identificacao completa do signatario", status: "error", detail: "Nome, cargo e CPF ausentes." },
      { label: "Assinaturas detectadas", status: "warning", detail: "Apenas fragmento parcial da assinatura do RT foi localizado." },
      { label: "Local e data de expedicao presentes", status: "warning", detail: "Data de expedicao nao identificada." },
      { label: "Documento com aparencia de original", status: "warning", detail: "Digitalizacao heterogenea com trechos de baixa resolucao." },
      { label: "Ausencia de rasuras visiveis", status: "warning", detail: "Ha sobrescritas de baixa confianca." },
      { label: "Ausencia de cortes, montagens ou sobreposicao suspeita", status: "error", detail: "Bordas artificiais sugerem insercao localizada." },
      { label: "Atestado em papel timbrado ou com carimbo padronizado", status: "warning", detail: "Nao foi identificado papel timbrado conclusivo." },
    ],
    scoreBreakdown: [
      { label: "Completude", value: 41 },
      { label: "Consistencia", value: 38 },
      { label: "Conformidade normativa", value: 32 },
      { label: "Confiabilidade documental", value: 44 },
      { label: "Integridade da assinatura", value: 30 },
      { label: "Risco de fraude", value: 59, inverse: true },
    ],
    signatureAnalysis: {
      title: "Assinatura incompativel com os dados declarados",
      tone: "danger",
      confidence: 48,
      summary: "A area de assinatura apresenta fragmentos desconectados e nao permite correlacao confiavel com o signatario.",
      checks: [
        "Nao foi encontrada assinatura integra do representante do contratante.",
        "Fragmento parcial do profissional habilitado sem vinculo textual confiavel.",
        "Bordas abruptas indicam possivel insercao ou recorte localizado.",
      ],
      visualTag: "Fragmento parcial com bordas artificiais",
      repeatedSignatureRisk: "Elevado",
    },
    aiFeedback: [
      "Os dados do responsavel tecnico estao incompletos para atender integralmente ao Anexo IV da Resolucao 1137/2023.",
      "A descricao dos servicos nao apresenta quantitativos suficientes para validacao tecnica.",
      "Foram detectadas inconsistencias relevantes entre prazo contratual, periodo executado e bloco de assinatura.",
    ],
    report: {
      validatedFields: ["Local da obra identificado"],
      missingFields: ["Contrato/convenio", "CNPJ da contratada", "RNP e registro CREA", "Nome e CPF do signatario", "Data de expedicao"],
      alerts: ["Periodo executado supera o prazo contratual", "Assinatura do contratante nao detectada"],
      fraudSignals: ["Bordas artificiais no bloco de assinatura", "Digitalizacao heterogenea em campos criticos"],
      conclusion: "CAT sem requisitos minimos de completude e consistencia, recomendando reprovar a tramitacao automatica.",
      recommendation: "Solicitar novo documento ou saneamento integral antes de qualquer reapresentacao.",
    },
  },
  fraud: {
    fileName: "CAT_fraude_suspeita_estrutura_metalica.pdf",
    processReference: "PROC-2026-0307",
    status: "suspect",
    score: 28,
    analysisTimeMinutes: 7.8,
    extraction: {
      obraServico: {
        "Contrato/Convenio": "Convite 014/2025 - Montagem de cobertura metalica",
        "Local de realizacao completo": "Distrito Industrial, Anapolis/GO",
        "Periodo de realizacao": "08/05/2025 a 26/08/2025",
        "Periodo executado": "08/05/2025 a 26/08/2025",
        "Prazo contratual": "110 dias",
        "Parcelas executadas": "2 parcelas indicadas",
      },
      contratante: {
        Tipo: "Pessoa Juridica",
        "Nome/Razao Social": "Metalpark Locacoes Industriais S.A.",
        "CPF ou CNPJ": "44.209.871/0001-15",
      },
      contratada: { "Razao Social": "Axis Solucoes Estruturais Ltda.", CNPJ: "09.512.109/0001-20" },
      responsaveisTecnicos: [
        {
          "Nome completo": "Juliana Prado Leal",
          "Titulo profissional": "Engenheira Mecanica",
          RNP: "1714455660",
          "Registro no CREA": "CREA-GO 33108/D",
        },
      ],
      descricaoServicos: {
        "Texto completo": "Montagem de estrutura metalica e cobertura em area industrial, incluindo fixacao, alinhamento e acabamento final.",
        "Quantitativos identificados": "2.800 kg de estrutura metalica, 420 m2 de cobertura instalada.",
        "Indicacao de clareza tecnica": "Media",
        "Sinais de descricao generica ou insuficiente": "Descricao coerente, porem desacompanhada de memoria descritiva complementar.",
      },
      signatario: {
        Nome: "Paulo Henrique Alves",
        "Cargo/funcao": "Diretor Operacional",
        CPF: "003.122.450-09",
        RNP: "Nao aplicavel",
        "Tipo de signatario": "Representante do contratante",
      },
      assinaturas: {
        "Assinatura do representante do contratante": "Detectada com forte anomalia",
        "Assinatura do profissional habilitado": "Nao detectada",
        "Data da assinatura": "27/08/2025",
        "Evidencia visual da assinatura detectada": "Recorte com halo claro, bordas retangulares e divergencia de resolucao",
        "Status de integridade da assinatura": "Assinatura com indicios de edicao",
      },
    },
    validations: [
      { label: "CPF valido", status: "success", detail: "CPF do signatario formalmente valido." },
      { label: "CNPJ valido", status: "success", detail: "CNPJs com formato regular." },
      { label: "RNP presente e coerente", status: "success", detail: "RNP da profissional habilitada encontrado." },
      { label: "Registro CREA informado quando necessario", status: "success", detail: "Registro CREA informado." },
      { label: "Datas coerentes", status: "success", detail: "Datas coerentes." },
      { label: "Periodo de execucao compativel com o contrato", status: "success", detail: "Periodo executado compativel." },
      { label: "Descricao com detalhamento suficiente", status: "warning", detail: "Descricao razoavel, porem sem lastro complementar." },
      { label: "Descricao contendo quantitativos", status: "success", detail: "Quantitativos identificados." },
      { label: "Identificacao completa do signatario", status: "success", detail: "Nome, cargo e CPF presentes." },
      { label: "Assinaturas detectadas", status: "error", detail: "Assinatura da profissional habilitada nao foi detectada." },
      { label: "Local e data de expedicao presentes", status: "success", detail: "Local e data presentes." },
      { label: "Documento com aparencia de original", status: "error", detail: "Diferenca de resolucao e halo claro sugerem colagem digital." },
      { label: "Ausencia de rasuras visiveis", status: "warning", detail: "Existe sobreposicao cromatica no carimbo." },
      { label: "Ausencia de cortes, montagens ou sobreposicao suspeita", status: "error", detail: "Retangulo de assinatura com sombras artificiais." },
      { label: "Atestado em papel timbrado ou com carimbo padronizado", status: "warning", detail: "Carimbo presente, mas sem alinhamento cromatico." },
    ],
    scoreBreakdown: [
      { label: "Completude", value: 70 },
      { label: "Consistencia", value: 52 },
      { label: "Conformidade normativa", value: 49 },
      { label: "Confiabilidade documental", value: 21 },
      { label: "Integridade da assinatura", value: 14 },
      { label: "Risco de fraude", value: 88, inverse: true },
    ],
    signatureAnalysis: {
      title: "Assinatura com indicios de edicao",
      tone: "danger",
      confidence: 91,
      summary: "A assinatura do representante apresenta halo, sombra artificial e resolucao divergente. A assinatura da profissional habilitada nao foi encontrada.",
      checks: [
        "Recorte retangular com bordas nitidas no bloco do signatario.",
        "Assinatura da profissional habilitada ausente na area correspondente.",
        "Alta similaridade com assinatura recorrente em outro documento do historico simulado.",
      ],
      visualTag: "Recorte colado com halo e bordas retas",
      repeatedSignatureRisk: "Critico",
    },
    aiFeedback: [
      "Foram identificados indicios visuais relevantes de adulteracao no bloco de assinatura do representante do contratante.",
      "A assinatura do profissional habilitado nao foi detectada na area correspondente, reduzindo a confiabilidade documental.",
      "O documento deve ser imediatamente encaminhado para revisao manual por suspeita consistente de montagem ou colagem digital.",
    ],
    report: {
      validatedFields: ["Dados basicos de obra, contratante e contratada presentes", "RNP e CREA da profissional habilitada identificados"],
      missingFields: ["Assinatura do profissional habilitado nao detectada"],
      alerts: ["Halo claro e bordas artificiais no recorte de assinatura", "Carimbo com cromia divergente"],
      fraudSignals: ["Possivel assinatura colada", "Diferenca de resolucao entre assinatura e restante da pagina", "Suspeita de reutilizacao da mesma assinatura"],
      conclusion: "CAT com forte suspeita de fraude documental, exigindo bloqueio da aprovacao automatica e investigacao manual imediata.",
      recommendation: "Marcar como suspeito, preservar evidencias e submeter o documento a auditoria especializada.",
    },
  },
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function nextId() {
  analysisCounter += 1;
  return `cat-${analysisCounter}`;
}

function enrichRecord(baseRecord, metadata) {
  const analysis = clone(baseRecord);

  analysis.fileName = metadata.fileName || analysis.fileName;

  if (metadata.processReference) {
    analysis.processReference = metadata.processReference;
  }

  if (metadata.companyName) {
    analysis.extraction.contratada["Razao Social"] = metadata.companyName;
  }

  if (metadata.professionalName && analysis.extraction.responsaveisTecnicos[0]) {
    analysis.extraction.responsaveisTecnicos[0]["Nome completo"] = metadata.professionalName;
  }

  return analysis;
}

export function detectScenario(metadata) {
  const fingerprint = [metadata.fileName, metadata.processReference, metadata.professionalName, metadata.companyName]
    .join(" ")
    .toLowerCase();

  if (/fraude|suspeit|colad|montag|adulter|edita/.test(fingerprint)) return "fraud";
  if (/reprov|rasura|inconsisten|invalid|corte/.test(fingerprint)) return "rejected";
  if (/aprov|regular|conforme|ok/.test(fingerprint)) return "approved";
  return "review";
}

export function createAnalysisRecord({ scenarioKey, createdAt, ...metadata }) {
  const baseRecord = templates[scenarioKey] || templates.review;
  return {
    id: nextId(),
    createdAt: createdAt || new Date().toISOString(),
    ...enrichRecord(baseRecord, metadata),
  };
}

export function getSeedHistory() {
  return [
    createAnalysisRecord({ scenarioKey: "approved", createdAt: "2026-03-27T14:25:00-03:00" }),
    createAnalysisRecord({ scenarioKey: "review", createdAt: "2026-03-28T10:10:00-03:00" }),
    createAnalysisRecord({ scenarioKey: "rejected", createdAt: "2026-03-29T08:42:00-03:00" }),
    createAnalysisRecord({ scenarioKey: "fraud", createdAt: "2026-03-29T16:57:00-03:00" }),
    createAnalysisRecord({ scenarioKey: "approved", createdAt: "2026-03-30T11:33:00-03:00", fileName: "CAT_obras_viarias_lote_4_regular.pdf" }),
  ];
}

export function getTrendSeries(history) {
  const base = [
    { label: "Out", total: 18, approvals: 12, flagged: 2 },
    { label: "Nov", total: 24, approvals: 16, flagged: 3 },
    { label: "Dez", total: 27, approvals: 18, flagged: 2 },
    { label: "Jan", total: 31, approvals: 21, flagged: 4 },
    { label: "Fev", total: 29, approvals: 19, flagged: 3 },
    { label: "Mar", total: 33, approvals: 22, flagged: 5 },
  ];

  const recent = history.slice(0, 6);
  base[base.length - 1] = {
    ...base[base.length - 1],
    total: base[base.length - 1].total + recent.length,
    approvals: base[base.length - 1].approvals + recent.filter((item) => item.status === "approved").length,
    flagged: base[base.length - 1].flagged + recent.filter((item) => item.status === "suspect").length,
  };

  return base;
}
