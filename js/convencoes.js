// Predefinições das convenções coletivas da construção civil (AC, RO, PB, RN).
// Fonte: instrumentos registrados no Sistema Mediador do MTE, enviados pelo escritório.
// Spec: _reversa_sdd/convencoes/requirements.md
// Atualize ao fim de cada vigência.

// Índice de reajuste do salário mínimo de 2026 (R$ 1.518,00 → R$ 1.621,00, Decreto 12.797/2025),
// usado pela cláusula 3ª, parágrafo único, da convenção da Paraíba.
export const INDICE_SM_2026 = 1621 / 1518;

const pb2026 = (valor2025) => Math.round(valor2025 * INDICE_SM_2026 * 100) / 100;

export const CONVENCOES = [
  {
    uf: 'AC',
    estado: 'Acre',
    abrangencia: 'Construção civil, Acre',
    registro: 'AC000025/2026',
    inicio: '2026-04-01',
    fim: '2027-02-28',
    adicionalExtra: 50,
    adicionalTexto: 'A convenção não fixa adicional próprio: vale o mínimo de 50% (CLT, art. 59, § 1º).',
    jornadaAnterior: '44 h semanais, com opção de 9 h de segunda a quinta e 8 h na sexta.',
    bancoHoras: 'Não regulado na convenção.',
    doze36: 'Admitida para vigias e outras funções em que seja necessária.',
    pisos: [
      { funcao: 'Não qualificado (servente, ajudante)', valor: 1800 },
      { funcao: 'Semiqualificado', valor: 1910 },
      { funcao: 'Qualificado (pedreiro, carpinteiro, armador, pintor e outros)', valor: 2620 },
      { funcao: 'Pessoal administrativo', valor: 1926 },
      { funcao: 'Pessoal de apoio administrativo', valor: 1800 },
      { funcao: 'Almoxarife ou apontador', valor: 1985 },
      { funcao: 'Vigia', valor: 1735 },
      { funcao: 'Contramestre', valor: 2685 },
      { funcao: 'Mestre', valor: 3980 },
    ],
    clausulasAfetadas: [
      'Cláusula 18: jornada de 44 h semanais.',
      'Cláusula 19, § 4º: distribuição de 9 h de segunda a quinta e 8 h na sexta, e as 4 h extras a 100% pelo feriado em sábado compensado.',
    ],
    avisos: [
      'Se o salário mínimo subir durante a vigência, os pisos de não qualificados, vigias e apoio administrativo passam a ser o salário mínimo + R$ 85,00 (cláusula 3ª, § 8º).',
    ],
  },
  {
    uf: 'RO',
    estado: 'Rondônia',
    abrangencia: 'Construção civil, interior de Rondônia',
    registro: 'RO000134/2026',
    inicio: '2026-05-01',
    fim: '2027-04-30',
    adicionalExtra: 60,
    adicionalTexto: '60% sobre a hora normal.',
    jornadaAnterior: '44 h semanais de segunda a sexta.',
    bancoHoras: 'Banco de horas de 12 meses; hora trabalhada no sábado vale 1,6 h e no domingo 2 h.',
    doze36: 'Admitida para agentes patrimoniais e de portaria, por acordo individual.',
    pisos: [
      { funcao: 'Grupo I (ajudante, servente, serviços gerais)', valor: 1820 },
      { funcao: 'Grupo II (meio oficial, apontador, portaria e outros)', valor: 1997 },
      { funcao: 'Grupo III (pedreiro, carpinteiro, armador, pintor e outros)', valor: 2274 },
      { funcao: 'Grupo IV (azulejista, eletricista de baixa tensão, soldador e outros)', valor: 2398 },
      { funcao: 'Grupo V (operador de máquinas pesadas, encarregado e outros)', valor: 2615 },
      { funcao: 'Grupo VI (mestre de obras)', valor: 3247 },
    ],
    clausulasAfetadas: [
      'Cláusula 15: jornada de 44 h de segunda a sexta.',
      'Banco de horas: a equivalência de 1,6 h por hora de sábado precisa ser revista com a nova jornada.',
    ],
    avisos: [],
  },
  {
    uf: 'PB',
    estado: 'Paraíba',
    abrangencia: 'Construção civil, João Pessoa',
    registro: 'PB000557/2025',
    inicio: '2025-01-01',
    fim: '2026-12-31',
    adicionalExtra: 80,
    adicionalTexto: '80% sobre a hora normal.',
    jornadaAnterior: '44 h semanais: 9 h de terça a quinta e 8 ou 9 h na segunda e na sexta.',
    bancoHoras: 'Não regulado na convenção.',
    doze36: 'Admitida para vigias noturnos (cláusula 30).',
    pisos: [
      { funcao: 'Servente, serviços gerais, ajudante', valor: pb2026(1624.22) },
      { funcao: 'Vigia, betoneiro e cozinheiro', valor: pb2026(1685.15) },
      { funcao: 'Auxiliar de escritório e apontador', valor: pb2026(1679.53) },
      { funcao: 'Profissional qualificado e guincheiro', valor: pb2026(2177.53) },
      { funcao: 'Encarregado', valor: pb2026(2325.47) },
    ],
    clausulasAfetadas: [
      'Cláusula 24: distribuição de 9 h diárias e 44 h semanais.',
    ],
    avisos: [
      'Pisos de 2026 calculados pelo simulador: valores de 2025 reajustados pelo índice do salário mínimo (6,79%), como manda a cláusula 3ª, parágrafo único. Confira com a folha de dezembro de 2025.',
      'A vigência termina em 31/12/2026: verifique se já há nova convenção registrada.',
    ],
  },
  {
    uf: 'RN',
    estado: 'Rio Grande do Norte',
    abrangencia: 'Construção civil, Rio Grande do Norte',
    registro: 'RN000053/2026 (termo aditivo)',
    inicio: '2025-10-01',
    fim: '2027-09-30',
    adicionalExtra: 60,
    adicionalDomingo: 120,
    adicionalTexto: '60% de segunda a sábado e 120% em domingos e feriados. O cálculo de custo usa 60%.',
    jornadaAnterior: '44 h de segunda a sábado, com recomendação de concentrar de segunda a sexta.',
    bancoHoras: 'Banco de 180 dias, com no máximo 10 h por dia e 50 h por semana; saldo pago com 60%.',
    doze36: 'Autorizada.',
    pisos: [
      { funcao: 'Servente', valor: 1645.66 },
      { funcao: 'Vigia', valor: 1645.66 },
      { funcao: 'Auxiliar', valor: 1656.82 },
      { funcao: 'Profissional', valor: 1949.15 },
      { funcao: 'Contramestre ou encarregado', valor: 2168.37 },
      { funcao: 'Mestre de obra', valor: 3148.77 },
    ],
    clausulasAfetadas: [
      'Cláusula 21: jornada de 44 h de segunda a sábado.',
      'Tabela de valores por hora da cláusula de salários, calculada com divisor 220.',
    ],
    avisos: [],
  },
];

export function vigenteEm(convencao, data) {
  const iso = typeof data === 'string' ? data : data.toISOString().slice(0, 10);
  return iso >= convencao.inicio && iso <= convencao.fim;
}

export function horaPorDivisor(salario, divisor) {
  return salario / divisor;
}

export function porUF(uf) {
  return CONVENCOES.find((c) => c.uf === uf) || null;
}
