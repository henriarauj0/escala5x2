// Funções puras do simulador (sem acesso ao DOM).
// Specs: _reversa_sdd/<unit>/design.md

export const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
export const DOMINGO = 6;

/* ------------------------------------------------------------------ */
/* Utilitários                                                         */
/* ------------------------------------------------------------------ */

/** Lê número no formato brasileiro: "1.234,56" → 1234.56; vazio → 0; inválido → NaN. */
export function lerNumero(valor) {
  if (typeof valor === 'number') return valor;
  let s = String(valor ?? '').trim().replace(/\s+/g, '').replace(/^R\$/i, '').replace(/%$/, '');
  if (s === '') return 0;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  if (!/^-?\d+(\.\d+)?$/.test(s)) return NaN;
  return Number(s);
}

const fmtMoeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export function formatarMoeda(v) {
  return fmtMoeda.format(v).replace(/\u00a0/g, ' ');
}

export function formatarNumero(v, casas = 0) {
  return new Intl.NumberFormat('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }).format(v);
}

/** Recebe o percentual já multiplicado por 100 (4.545 → "4,5%"). */
export function formatarPct(v, casas = 1) {
  return `${formatarNumero(v, casas)}%`;
}

/** 8.4 → "8h24"; 8 → "8h". */
export function formatarHoras(h) {
  const total = Math.round(h * 60);
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  return mm ? `${hh}h${String(mm).padStart(2, '0')}` : `${hh}h`;
}

export function horaParaMin(hhmm) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm ?? '').trim());
  if (!m) return NaN;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return NaN;
  return h * 60 + min;
}

export function minParaHora(minutos) {
  const m = ((Math.round(minutos) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

/** Duração entre abertura e fechamento em minutos; atravessa a meia-noite se fecha ≤ abre. */
export function duracaoMin(abreMin, fechaMin) {
  let d = fechaMin - abreMin;
  if (d <= 0) d += 1440;
  return d;
}

export function escaparHTML(texto) {
  return String(texto ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Campo de CSV entre aspas, protegido contra execução de fórmula em planilhas. */
export function campoCSV(valor) {
  let s = String(valor ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

/** Verdadeiro se o intervalo [inicio, fim) (minutos, pode passar de 1440) toca a faixa 22:00–05:00 (CLT, art. 73, § 2º). */
export function cruzaNoturno(inicioMin, fimMin) {
  let ini = inicioMin;
  let fim = fimMin;
  if (fim <= ini) fim += 1440;
  const faixas = [[-120, 300], [1320, 1740], [2760, 3180]];
  return faixas.some(([a, b]) => Math.min(fim, b) - Math.max(ini, a) > 0);
}

/** Jornada diária de referência por fase: 42 h em 5 dias = 8h24; 40 h = 8 h. */
export function jornadaDaFase(fase) {
  return String(fase) === '40' ? 8 : 8.4;
}

/* ------------------------------------------------------------------ */
/* Cobertura                                                           */
/* ------------------------------------------------------------------ */

export function calcularCobertura({ n, pico, dias, abre, fecha, escalaAtual = 'nsei', fase = '42' }) {
  const abreMin = horaParaMin(abre);
  const fechaMin = horaParaMin(fecha);
  const minutos = duracaoMin(abreMin, fechaMin);
  const horasDia = minutos / 60;
  const duracaoTurno = jornadaDaFase(fase);
  const turnosPorDia = Math.max(1, Math.ceil(horasDia / duracaoTurno - 1e-9));
  const necessidade = pico * dias * turnosPorDia;
  const capacidade5x2 = n * 5;
  const capacidade6x1 = n * 6;
  const diferenca = capacidade5x2 - necessidade;
  const contratacoes = diferenca < 0 ? Math.ceil(-diferenca / 5) : 0;
  let nivel;
  if (diferenca < 0) nivel = 'Alto';
  else if (diferenca / necessidade < 0.15) nivel = 'Moderado';
  else nivel = 'Baixo';

  const alertas = [];
  if (pico > n) alertas.push('O pico de pessoas é maior que a equipe atual: a operação já depende de horas extras ou de terceiros.');
  if (dias === 7) alertas.push('Funcionamento nos 7 dias: as folgas precisam de rodízio, e cada pessoa deve ter o repouso coincidente com o domingo periodicamente (CLT, art. 67). Use o organizador com 3 semanas.');
  if (horasDia > duracaoTurno) alertas.push(`O horário de funcionamento (${formatarHoras(horasDia)}) passa da jornada diária de ${formatarHoras(duracaoTurno)}: são necessários turnos sobrepostos.`);
  if (String(fase) === '42') alertas.push('Jornada de 8h24 em 5 dias: acima das 8 h diárias do art. 7º, XIII. Depende de norma coletiva (EC 141, art. 7º) ou da liminar do STF noticiada em 12/11/2026, ainda pendente de julgamento.');
  if (cruzaNoturno(abreMin, abreMin + minutos)) alertas.push('Há funcionamento entre 22 h e 5 h: adicional noturno de pelo menos 20% e hora noturna de 52 min 30 s (CLT, art. 73).');
  const porEscala = {
    '6x1': 'A escala 6x1 deixa de ser permitida em 16/12/2026, salvo regime compensatório coletivo com média de 2 repousos no mês (art. 7º, § 2º).',
    '5x2': 'A equipe já trabalha em 5x2: o impacto vem da redução de horas semanais, não da folga extra. Veja a aba Custo.',
    '12x36': 'Na 12x36 a média mensal precisa respeitar o novo teto semanal (regulamentação noticiada, fonte secundária). Revise a escala com o escritório.',
    turnos: 'Turnos de revezamento têm regras próprias (art. 7º, XIV). Confira a norma coletiva da empresa.',
    nsei: 'Antes de decidir, levante a escala real de cada pessoa: o resultado depende dela.',
  };
  if (porEscala[escalaAtual]) alertas.push(porEscala[escalaAtual]);

  return { horasDia, duracaoTurno, turnosPorDia, necessidade, capacidade5x2, capacidade6x1, diferenca, contratacoes, nivel, alertas };
}

/* ------------------------------------------------------------------ */
/* Custo                                                               */
/* ------------------------------------------------------------------ */

export function calcularCusto({ n, salario, jornadaAtual = 44, adicionalExtra = 50, encargos = 70, extrasAtuais = 0 }) {
  const fatorEnc = 1 + encargos / 100;
  const folhaAtual = n * salario * fatorEnc;
  const fases = [42, 40].map((alvo) => {
    const reducao = Math.max(0, jornadaAtual - alvo);
    const efetivo = Math.min(jornadaAtual, alvo);
    const divisorAtual = jornadaAtual * 5;
    const divisorNovo = efetivo * 5;
    const horaAtual = salario / divisorAtual;
    const horaNova = salario / divisorNovo;
    const base = { alvo, reducao, semReducao: reducao === 0, divisorAtual, divisorNovo, horaAtual, horaNova, aumentoHora: (horaNova / horaAtual - 1) * 100 };
    if (reducao === 0) {
      return { ...base, horasMes: 0, capacidadePerdida: 0, extrasPorDia: extrasAtuais, extrasDentroDoLimite: extrasAtuais <= 2, custoExtras: 0, contratar: 0, custoContratar: 0, melhor: null, anual: 0 };
    }
    const horasMes = n * reducao * 5;
    const capacidadePerdida = (reducao / jornadaAtual) * 100;
    const extrasPorDia = extrasAtuais + reducao / 5;
    const extrasDentroDoLimite = extrasPorDia <= 2 + 1e-9;
    const custoExtras = horasMes * horaNova * (1 + adicionalExtra / 100) * fatorEnc;
    const contratar = Math.ceil(n * reducao / efetivo - 1e-9);
    const custoContratar = contratar * salario * fatorEnc;
    let melhor;
    if (!extrasDentroDoLimite) melhor = 'contratar';
    else if (Math.abs(custoExtras - custoContratar) < 0.005) melhor = 'empate';
    else melhor = custoExtras < custoContratar ? 'extras' : 'contratar';
    const menor = melhor === 'extras' ? custoExtras : custoContratar;
    return { ...base, horasMes, capacidadePerdida, extrasPorDia, extrasDentroDoLimite, custoExtras, contratar, custoContratar, melhor, anual: menor * 12 };
  });
  return { folhaAtual, fases };
}

/* ------------------------------------------------------------------ */
/* Organizador de escala                                               */
/* ------------------------------------------------------------------ */

/** Distribui `total` pessoas pelos dias abertos (no máximo 5 dias cada), priorizando a maior falta. */
export function montarGrupo(total, abertos, minimos) {
  const idx = [];
  for (let d = 0; d < 7; d++) if (abertos[d]) idx.push(d);
  const k = Math.min(5, idx.length);
  const cobertura = Array(7).fill(0);
  const padroes = [];
  for (let i = 0; i < total; i++) {
    const ordem = idx.slice().sort((a, b) => {
      const falta = (minimos[b] - cobertura[b]) - (minimos[a] - cobertura[a]);
      return falta || ((a + i) % 7) - ((b + i) % 7);
    });
    const escolhidos = new Set(ordem.slice(0, k));
    const p = Array.from({ length: 7 }, (_, d) => escolhidos.has(d));
    escolhidos.forEach((d) => { cobertura[d] += 1; });
    padroes.push(p);
  }
  return { padroes, cobertura };
}

export function limiteInferior(abertos, minimos) {
  let soma = 0; let maior = 0; let qtd = 0;
  for (let d = 0; d < 7; d++) {
    if (!abertos[d]) continue;
    qtd += 1; soma += minimos[d]; maior = Math.max(maior, minimos[d]);
  }
  if (!qtd) return 0;
  return Math.max(maior, Math.ceil(soma / Math.min(5, qtd)));
}

/** Menor grupo que atende todos os mínimos (até 500). */
export function tamanhoMinimo(abertos, minimos) {
  const inicio = limiteInferior(abertos, minimos);
  if (inicio === 0) return 0;
  for (let g = inicio; g <= 500; g++) {
    const { cobertura } = montarGrupo(g, abertos, minimos);
    if (cobertura.every((c, d) => !abertos[d] || c >= minimos[d])) return g;
  }
  return 500;
}

/** Turnos de `jornadaH` horas, sobrepostos e igualmente espaçados entre a abertura e o fechamento. */
export function gerarTurnos(abreMin, fechaMin, jornadaH) {
  const L = duracaoMin(abreMin, fechaMin);
  const S = Math.round(jornadaH * 60);
  if (L <= S) return [{ inicio: abreMin, fim: abreMin + L }];
  const nt = Math.ceil(L / S);
  const passo = (L - S) / (nt - 1);
  return Array.from({ length: nt }, (_, j) => {
    const inicio = abreMin + Math.round(j * passo);
    return { inicio, fim: inicio + S };
  });
}

/** Maior sequência de dias trabalhados, considerando que o ciclo se repete. */
export function maiorSequencia(dias) {
  const n = dias.length;
  if (!n) return 0;
  if (dias.every(Boolean)) return Infinity;
  let maior = 0; let atual = 0;
  for (let i = 0; i < 2 * n; i++) {
    if (dias[i % n]) { atual += 1; maior = Math.max(maior, atual); } else atual = 0;
  }
  return Math.min(maior, n);
}

/**
 * Rodízio de 3 semanas: as semanas 2 e 3 permutam os padrões da semana 1 (a cobertura de cada dia não muda).
 * Busca a permutação que dá ao menos um domingo livre a cada pessoa e evita mais de 6 dias seguidos de trabalho:
 * parte de deslocamentos cíclicos e depois melhora com trocas de padrão entre duas pessoas na mesma semana.
 */
export function rodizioDomingos(padroes, semanas = 3) {
  const G = padroes.length;
  if (G === 0) return { semanas: Array.from({ length: semanas }, () => []), todosComDomingo: true, maiorSeq: 0 };

  const custoPessoa = (porSemana, i) => {
    const linha = porSemana.flatMap((sem) => sem[i]);
    const seq = maiorSequencia(linha);
    const semDomingo = porSemana.some((sem) => !sem[i][DOMINGO]) ? 0 : 1;
    const excesso = Math.max(0, Math.min(seq, 21) - 6);
    return semDomingo * 1000 + excesso * excesso * 10 + seq;
  };
  const custoTotal = (porSemana) => {
    let c = 0;
    for (let i = 0; i < G; i++) c += custoPessoa(porSemana, i);
    return c;
  };

  const chave = (p) => p.map((x) => (x ? '1' : '0')).join('');
  const folga = padroes.filter((p) => !p[DOMINGO]);
  const trabalho = padroes.filter((p) => p[DOMINGO]);
  const porChave = (a, b) => chave(a).localeCompare(chave(b));
  const ordens = [
    [...folga, ...trabalho],
    [...folga.slice().sort(porChave), ...trabalho.slice().sort(porChave)],
    [...folga.slice().sort(porChave).reverse(), ...trabalho.slice().sort(porChave).reverse()],
  ];
  const candidatos = [];
  for (const ordem of ordens) {
    for (let s = 0; s < G; s++) {
      const porSemana = Array.from({ length: semanas }, (_, k) => ordem.map((_, i) => ordem[(i + k * s) % G]));
      candidatos.push({ porSemana, custo: custoTotal(porSemana) });
    }
  }
  candidatos.sort((x, y) => x.custo - y.custo);

  // Busca local: trocar os padrões de duas pessoas numa semana preserva a cobertura daquela semana.
  const buscaLocal = (porSemana) => {
    const custos = Array.from({ length: G }, (_, i) => custoPessoa(porSemana, i));
    for (let passada = 0, melhorou = true; melhorou && passada < 30; passada++) {
      melhorou = false;
      for (let k = 0; k < semanas; k++) {
        for (let a = 0; a < G; a++) {
          for (let b = a + 1; b < G; b++) {
            if (chave(porSemana[k][a]) === chave(porSemana[k][b])) continue;
            [porSemana[k][a], porSemana[k][b]] = [porSemana[k][b], porSemana[k][a]];
            const ca = custoPessoa(porSemana, a);
            const cb = custoPessoa(porSemana, b);
            if (ca + cb < custos[a] + custos[b]) {
              custos[a] = ca; custos[b] = cb; melhorou = true;
            } else {
              [porSemana[k][a], porSemana[k][b]] = [porSemana[k][b], porSemana[k][a]];
            }
          }
        }
      }
    }
    return custos.reduce((x, y) => x + y, 0);
  };
  let melhor = null;
  let melhorCusto = Infinity;
  const tentativas = G > 120 ? 1 : 6;
  for (const c of candidatos.slice(0, tentativas)) {
    const custo = buscaLocal(c.porSemana);
    if (custo < melhorCusto) { melhorCusto = custo; melhor = c.porSemana; }
  }

  let todos = true; let maior = 0;
  for (let i = 0; i < G; i++) {
    if (!melhor.some((sem) => !sem[i][DOMINGO])) todos = false;
    maior = Math.max(maior, maiorSequencia(melhor.flatMap((sem) => sem[i])));
  }
  return { semanas: melhor, todosComDomingo: todos, maiorSeq: maior };
}

/**
 * Monta a escala completa.
 * @param {object} p
 * @param {number} p.n pessoas disponíveis
 * @param {string[]} p.nomes nomes opcionais
 * @param {'dia'|'turnos'} p.modo
 * @param {string} p.abre "HH:MM"
 * @param {string} p.fecha "HH:MM"
 * @param {number} p.jornada horas por dia (8 ou 8.4)
 * @param {boolean[]} p.abertos 7 posições (Seg…Dom)
 * @param {number[]} p.minimos 7 posições
 * @param {1|3} p.semanas
 */
export function montarEscala({ n, nomes = [], modo = 'dia', abre = '08:00', fecha = '18:00', jornada = 8.4, abertos, minimos, semanas = 1 }) {
  const qtdAbertos = abertos.filter(Boolean).length;
  if (!qtdAbertos) return { erro: 'Marque ao menos um dia de funcionamento.' };
  const abreMin = horaParaMin(abre);
  const fechaMin = horaParaMin(fecha);
  const turnos = modo === 'turnos' ? gerarTurnos(abreMin, fechaMin, jornada) : [null];
  const G = tamanhoMinimo(abertos, minimos);
  const necessario = G * turnos.length;
  const extra = Math.max(0, necessario - n);
  const tamanhos = turnos.map(() => G);
  for (let j = 0; j < Math.max(0, n - necessario); j++) tamanhos[j % turnos.length] += 1;

  const nomeDe = (i) => {
    if (i < n) return (nomes[i] && nomes[i].trim()) || `Colaborador ${i + 1}`;
    return `Novo colaborador ${i - n + 1}`;
  };

  const usarRodizio = semanas === 3 && abertos[DOMINGO];
  const grupos = [];
  const linhas = [];
  let pessoa = 0;
  let todosComDomingo = true;
  let maiorSeq = 0;
  turnos.forEach((turno, j) => {
    const { padroes, cobertura } = montarGrupo(tamanhos[j], abertos, minimos);
    let porSemana;
    if (usarRodizio) {
      const r = rodizioDomingos(padroes, 3);
      porSemana = r.semanas;
      todosComDomingo = todosComDomingo && r.todosComDomingo;
      maiorSeq = Math.max(maiorSeq, r.maiorSeq);
    } else {
      porSemana = Array.from({ length: semanas }, () => padroes);
      padroes.forEach((p) => { maiorSeq = Math.max(maiorSeq, maiorSequencia(p)); });
    }
    grupos.push({ turno, tamanho: tamanhos[j], cobertura });
    for (let i = 0; i < tamanhos[j]; i++) {
      linhas.push({ nome: nomeDe(pessoa), novo: pessoa >= n, grupo: j, turno, semanas: porSemana.map((s) => s[i]) });
      pessoa += 1;
    }
  });

  const alertas = [];
  if (extra > 0) alertas.push(`Faltam ${extra} pessoa(s) para cumprir os mínimos informados sem horas extras.`);
  if (jornada > 8) alertas.push('Turnos de 8h24 dependem de norma coletiva (EC 141, art. 7º) ou da liminar do STF noticiada em 12/11/2026, pendente de julgamento.');
  if (turnos.some((t) => t && cruzaNoturno(t.inicio, t.fim)) || (modo === 'dia' && cruzaNoturno(abreMin, abreMin + duracaoMin(abreMin, fechaMin)))) {
    alertas.push('Algum turno passa pela faixa de 22 h às 5 h: adicional noturno e hora reduzida (CLT, art. 73).');
  }
  if (modo === 'dia' && duracaoMin(abreMin, fechaMin) > jornada * 60) {
    alertas.push('O horário de funcionamento é maior que a jornada diária. No modo "por dia" a grade não diz quem cobre cada horário: use o modo "por turnos".');
  }
  if (abertos[DOMINGO]) {
    if (!usarRodizio) alertas.push('A empresa abre aos domingos: gere 3 semanas para ver o rodízio de domingos livres.');
    else if (!todosComDomingo) alertas.push('Com o mínimo de domingo informado, nem todos conseguem um domingo livre em 3 semanas. Aumente a equipe ou reduza o mínimo de domingo.');
  }
  if (maiorSeq > 6) alertas.push(`Há sequência de ${maiorSeq} dias seguidos de trabalho na virada de semana. O TST considera irregular o repouso concedido após o 7º dia seguido (OJ 410 da SDI-1). Ajuste as folgas manualmente.`);
  alertas.push('Intervalo para refeição, férias, faltas e afastamentos não estão no cálculo.');

  return { grupos, linhas, necessario, G, extra, semanas: usarRodizio ? 3 : semanas, todosComDomingo, maiorSeq, alertas, jornada };
}

export function exportarCSV(escala) {
  const cab = ['Nome', 'Turno', 'Semana', ...DIAS].map(campoCSV).join(';');
  const linhas = [cab];
  escala.linhas.forEach((l) => {
    const turno = l.turno ? `${minParaHora(l.turno.inicio)}-${minParaHora(l.turno.fim)}` : 'Dia';
    l.semanas.forEach((s, k) => {
      linhas.push([l.nome, turno, String(k + 1), ...s.map((t) => (t ? 'Trabalho' : 'Folga'))].map(campoCSV).join(';'));
    });
  });
  return `\uFEFF${linhas.join('\r\n')}`;
}

/* ------------------------------------------------------------------ */
/* Cronograma                                                          */
/* ------------------------------------------------------------------ */

export const PUBLICACAO_EC = new Date(Date.UTC(2026, 9, 16));

export function somarMeses(data, meses) {
  const y = data.getUTCFullYear();
  const m = data.getUTCMonth() + meses;
  const ultimo = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(data.getUTCDate(), ultimo)));
}

export function somarDias(data, dias) {
  return new Date(data.getTime() + dias * 86400000);
}

export function formatarData(data) {
  const d = String(data.getUTCDate()).padStart(2, '0');
  const m = String(data.getUTCMonth() + 1).padStart(2, '0');
  return `${d}/${m}/${data.getUTCFullYear()}`;
}

/** `hoje` é uma data local; compara só o dia do calendário. */
export function situacaoMarco(data, hoje) {
  const h = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  const dias = Math.round((data.getTime() - h) / 86400000);
  if (dias < 0) return { dias, texto: 'Já ocorreu' };
  if (dias === 0) return { dias, texto: 'Hoje' };
  if (dias === 1) return { dias, texto: 'Falta 1 dia' };
  return { dias, texto: `Faltam ${formatarNumero(dias)} dias` };
}

export function gerarMarcos(hoje = new Date()) {
  const pub = PUBLICACAO_EC;
  const fase1 = somarMeses(pub, 2);
  const fase2 = somarMeses(fase1, 12);
  const marcos = [
    { data: pub, titulo: 'Publicação da EC 141/2026', texto: 'Início da contagem dos prazos de transição.', fonte: 'constituicao' },
    { data: fase1, titulo: 'Teto de 42 h e 2 dias de repouso', texto: 'Jornada normal de até 42 h semanais (art. 6º, I), repouso semanal de 2 dias (art. 7º, XV) e perda de efeito das cláusulas coletivas incompatíveis (art. 3º).', fonte: 'constituicao' },
    { data: somarDias(fase1, 90), titulo: 'Fim do prazo para renegociar normas coletivas', texto: 'Prazo de 90 dias contado de 16/12/2026, segundo a liminar do STF noticiada em 12/11/2026. Data aproximada.', fonte: 'secundaria' },
    { data: somarMeses(pub, 12), titulo: 'Aditivos com a Administração Pública', texto: 'Prazo de 1 ano da publicação para o aditivo de reequilíbrio dos contratos públicos (art. 9º). A liminar teria encurtado esse prazo: confirme com o escritório.', fonte: 'constituicao' },
    { data: somarDias(fase2, -1), titulo: 'Fim da permissão provisória de 8h24', texto: 'Último dia em que a liminar admitiria 8h24 diárias em 5 dias sem norma coletiva.', fonte: 'secundaria' },
    { data: fase2, titulo: 'Teto de 40 h semanais', texto: 'Jornada normal de até 8 h diárias e 40 h semanais (art. 6º, II).', fonte: 'constituicao' },
  ];
  return marcos
    .sort((a, b) => a.data - b.data)
    .map((m) => ({ ...m, situacao: situacaoMarco(m.data, hoje) }));
}

/* ------------------------------------------------------------------ */
/* Contato (WhatsApp)                                                  */
/* ------------------------------------------------------------------ */

export function normalizarWhatsApp(texto) {
  let d = String(texto ?? '').replace(/\D/g, '');
  if (d.length === 10 || d.length === 11) d = `55${d}`;
  return /^55\d{10,11}$/.test(d) ? d : null;
}

const ROTULOS = { cobertura: 'Cobertura', custo: 'Custo', escala: 'Escala', prazos: 'Prazos', convencao: 'Convenção coletiva' };

export function montarMensagem(diagnostico = {}, limite = 1500) {
  const partes = ['Olá! Usei o simulador de escala 5x2 do site e gostaria de conversar com o escritório.'];
  Object.keys(ROTULOS).forEach((k) => {
    if (diagnostico[k]) partes.push(`*${ROTULOS[k]}:* ${diagnostico[k]}`);
  });
  if (partes.length === 1) partes.push('Ainda não concluí nenhuma simulação.');
  const texto = partes.join('\n\n');
  return texto.length > limite ? `${texto.slice(0, limite - 1)}…` : texto;
}

export function linkWhatsApp(numero, texto) {
  const n = normalizarWhatsApp(numero);
  if (!n) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(texto)}`;
}
