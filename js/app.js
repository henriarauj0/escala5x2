// Interface do simulador: abas, formulários, renderização e envio pelo WhatsApp.
import { CONFIG } from './config.js';
import { CONVENCOES, porUF, vigenteEm, horaPorDivisor } from './convencoes.js';
import {
  DIAS, DOMINGO, lerNumero, formatarMoeda, formatarNumero, formatarPct, formatarHoras, horaParaMin, minParaHora,
  escaparHTML, calcularCobertura, calcularCusto, montarEscala, exportarCSV, gerarMarcos, formatarData,
  montarMensagem, linkWhatsApp,
} from './calculos.js';

const $ = (sel) => document.querySelector(sel);
const diagnostico = {};
let ultimaEscala = null;

/* ---------------- Abas ---------------- */
const abas = Array.from(document.querySelectorAll('[role="tab"]'));
function ativarAba(aba, foco = true) {
  abas.forEach((a) => {
    const ativa = a === aba;
    a.setAttribute('aria-selected', String(ativa));
    a.tabIndex = ativa ? 0 : -1;
    document.getElementById(a.getAttribute('aria-controls')).hidden = !ativa;
  });
  if (foco) aba.focus();
}
abas.forEach((aba, i) => {
  aba.addEventListener('click', () => ativarAba(aba));
  aba.addEventListener('keydown', (e) => {
    let j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % abas.length;
    if (e.key === 'ArrowLeft') j = (i - 1 + abas.length) % abas.length;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = abas.length - 1;
    if (j !== null) { e.preventDefault(); ativarAba(abas[j]); }
  });
});
function irPara(idAba) {
  ativarAba(document.getElementById(idAba), false);
  $('#simulador').scrollIntoView();
}

/* ---------------- Validação ---------------- */
function limparErro(el) {
  el.removeAttribute('aria-invalid');
  const msg = el.parentElement.querySelector('.erro');
  if (msg) msg.remove();
}
function marcarErro(el, texto) {
  el.setAttribute('aria-invalid', 'true');
  const msg = document.createElement('span');
  msg.className = 'erro';
  msg.id = `${el.id}-erro`;
  msg.textContent = texto;
  el.setAttribute('aria-describedby', msg.id);
  el.parentElement.appendChild(msg);
}
/** Lê um campo numérico e valida limites. Retorna NaN e marca o erro se inválido. */
function numero(id, { min = -Infinity, max = Infinity, inteiro = false, minExclusivo = false } = {}) {
  const el = document.getElementById(id);
  limparErro(el);
  const v = lerNumero(el.value);
  let erro = null;
  if (Number.isNaN(v)) erro = 'Digite um número válido.';
  else if (inteiro && !Number.isInteger(v)) erro = 'Digite um número inteiro.';
  else if (minExclusivo ? v <= min : v < min) erro = minExclusivo ? `Deve ser maior que ${formatarNumero(min)}.` : `O mínimo é ${formatarNumero(min, Number.isInteger(min) ? 0 : 1)}.`;
  else if (v > max) erro = `O máximo é ${formatarNumero(max, Number.isInteger(max) ? 0 : 1)}.`;
  if (erro) { marcarErro(el, erro); return NaN; }
  return v;
}
function hora(id) {
  const el = document.getElementById(id);
  limparErro(el);
  if (Number.isNaN(horaParaMin(el.value))) { marcarErro(el, 'Informe o horário no formato HH:MM.'); return null; }
  return el.value;
}
function focarPrimeiroErro(form) {
  const el = form.querySelector('[aria-invalid="true"]');
  if (el) el.focus();
  return Boolean(el);
}
const lista = (itens) => (itens.length ? `<ul class="alertas">${itens.map((t) => `<li>${escaparHTML(t)}</li>`).join('')}</ul>` : '');
const numeroBloco = (rotulo, valor, classe = '') => `<div class="numero"><span class="rotulo">${escaparHTML(rotulo)}</span><span class="valor ${classe}">${escaparHTML(valor)}</span></div>`;

/* ---------------- 1. Cobertura ---------------- */
$('#form-cobertura').addEventListener('submit', (e) => {
  e.preventDefault();
  const n = numero('cob-n', { min: 1, max: 500, inteiro: true });
  const pico = numero('cob-pico', { min: 1, max: 500, inteiro: true });
  const abre = hora('cob-abre');
  const fecha = hora('cob-fecha');
  if (focarPrimeiroErro(e.target)) return;
  const dias = Number($('#cob-dias').value);
  const escalaAtual = $('#cob-escala').value;
  const fase = document.querySelector('input[name="cob-fase"]:checked').value;
  const r = calcularCobertura({ n, pico, dias, abre, fecha, escalaAtual, fase });

  const situacao = r.diferenca < 0
    ? `Faltam ${formatarNumero(-r.diferenca)} turnos por semana: estimativa de ${r.contratacoes} contratação(ões).`
    : `Sobram ${formatarNumero(r.diferenca)} turnos por semana (${formatarPct((r.diferenca / r.necessidade) * 100, 0)} de folga).`;
  $('#r-cobertura').innerHTML = `
    <div class="cartao destaque">
      <h3>Impacto <span class="nivel ${r.nivel}">${r.nivel}</span></h3>
      <p>${escaparHTML(situacao)}</p>
      <div class="numeros">
        ${numeroBloco('Turnos necessários por semana', formatarNumero(r.necessidade))}
        ${numeroBloco('Capacidade em 5x2', formatarNumero(r.capacidade5x2))}
        ${numeroBloco('Capacidade em 6x1 (hoje)', formatarNumero(r.capacidade6x1))}
        ${numeroBloco('Diferença em 5x2', formatarNumero(r.diferenca), r.diferenca < 0 ? 'negativo' : '')}
      </div>
      <p class="nota">Turno de ${formatarHoras(r.duracaoTurno)} · ${r.turnosPorDia} turno(s) por dia para ${formatarHoras(r.horasDia)} de funcionamento. O cálculo supõe o pico durante todo o horário e não considera férias, faltas e afastamentos.</p>
      ${lista(r.alertas)}
      <div class="acoes-resultado">
        <button type="button" class="botao pequeno" id="cob-para-escala">Montar a escala com ${n} pessoas</button>
        <button type="button" class="botao pequeno secundario" id="cob-para-custo">Calcular o custo</button>
      </div>
    </div>`;
  $('#cob-para-escala').addEventListener('click', () => {
    $('#esc-n').value = n;
    $('#esc-jornada').value = fase === '40' ? '8' : '8.4';
    $('#esc-abre').value = abre;
    $('#esc-fecha').value = fecha;
    irPara('aba-escala');
  });
  $('#cob-para-custo').addEventListener('click', () => { $('#cus-n').value = n; irPara('aba-custo'); });

  diagnostico.cobertura = `${n} empregados, pico de ${pico}, ${dias} dias por semana, ${abre}–${fecha}, escala atual ${escalaAtual === 'nsei' ? 'não informada' : escalaAtual}, fase de ${fase} h. Impacto ${r.nivel}: ${situacao}`;
  atualizarMensagem();
});

/* ---------------- 2. Custo ---------------- */
$('#form-custo').addEventListener('submit', (e) => {
  e.preventDefault();
  const n = numero('cus-n', { min: 1, max: 10000, inteiro: true });
  const salario = numero('cus-sal', { min: 0, minExclusivo: true, max: 1e7 });
  const jornadaAtual = numero('cus-jor', { min: 0, minExclusivo: true, max: 44 });
  const adicionalExtra = numero('cus-ext', { min: 0, max: 300 });
  const encargos = numero('cus-enc', { min: 0, max: 300 });
  const extrasAtuais = numero('cus-extras', { min: 0, max: 2 });
  if (focarPrimeiroErro(e.target)) return;
  const { folhaAtual, fases } = calcularCusto({ n, salario, jornadaAtual, adicionalExtra, encargos, extrasAtuais });

  const cartaoFase = (f) => {
    const titulo = `Fase de ${f.alvo} h`;
    if (f.semReducao) {
      return `<div class="cartao fase"><h4>${titulo}</h4><p>Sem redução obrigatória: a jornada atual já é de ${formatarNumero(jornadaAtual, 1)} h ou menos. Os 2 dias de repouso semanal continuam obrigatórios.</p></div>`;
    }
    let escolha;
    if (!f.extrasDentroDoLimite) escolha = `<div class="escolha inviavel">Horas extras inviáveis: seriam ${formatarHoras(f.extrasPorDia)} por dia, acima do limite de 2 h (CLT, art. 59). Contratar ${f.contratar} pessoa(s) custa ${formatarMoeda(f.custoContratar)} por mês.</div>`;
    else if (f.melhor === 'empate') escolha = '<div class="escolha">Custos equivalentes.</div>';
    else escolha = `<div class="escolha">Menor custo: <strong>${f.melhor === 'extras' ? 'horas extras' : `contratar ${f.contratar} pessoa(s)`}</strong>, cerca de ${formatarMoeda(f.anual)} por ano.</div>`;
    return `<div class="cartao fase">
      <h4>${titulo}</h4>
      <dl>
        <dt>Redução por pessoa</dt><dd>${formatarHoras(f.reducao)} por semana</dd>
        <dt>Capacidade perdida</dt><dd>${formatarPct(f.capacidadePerdida)} · ${formatarNumero(f.horasMes)} h/mês</dd>
        <dt>Valor da hora (divisor ${f.divisorAtual} → ${f.divisorNovo})</dt><dd>${formatarMoeda(f.horaAtual)} → ${formatarMoeda(f.horaNova)}</dd>
        <dt>Aumento da hora</dt><dd>${formatarPct(f.aumentoHora)}</dd>
        <dt>Cobrir com horas extras</dt><dd>${formatarMoeda(f.custoExtras)}/mês</dd>
        <dt>Horas extras por dia</dt><dd>${formatarHoras(f.extrasPorDia)}</dd>
        <dt>Contratar ${f.contratar} pessoa(s)</dt><dd>${formatarMoeda(f.custoContratar)}/mês</dd>
      </dl>
      ${escolha}
    </div>`;
  };

  const alertas = [];
  if (fases.some((f) => !f.semReducao)) alertas.push('Hora extra usada todo mês para repor a jornada reduzida tende a ser questionada como descumprimento da EC 141. Trate-a como solução temporária.');
  alertas.push('Reflexos das horas extras habituais (repouso, férias, 13º, FGTS) estão aproximados pelo percentual de encargos. Custos de admissão, exames e treinamento não estão incluídos.');
  alertas.push('Os divisores 210 e 200 seguem a regulamentação noticiada pelo governo federal. Convenção mais favorável prevalece.');

  $('#r-custo').innerHTML = `
    <div class="cartao destaque">
      <h3>Comparação de custos</h3>
      <div class="numeros">
        ${numeroBloco('Folha atual com encargos', `${formatarMoeda(folhaAtual)}/mês`)}
        ${numeroBloco('Salário mensal', `${formatarMoeda(salario)} (mantido)`)}
      </div>
      <div class="fases">${fases.map(cartaoFase).join('')}</div>
      ${lista(alertas)}
    </div>`;

  const resumoFase = (f) => (f.semReducao ? `${f.alvo} h: sem redução` : `${f.alvo} h: horas extras ${formatarMoeda(f.custoExtras)}/mês${f.extrasDentroDoLimite ? '' : ' (acima de 2 h/dia)'} ou contratar ${f.contratar} por ${formatarMoeda(f.custoContratar)}/mês`);
  diagnostico.custo = `${n} empregados, salário médio ${formatarMoeda(salario)}, jornada atual ${formatarNumero(jornadaAtual, 1)} h, adicional ${formatarNumero(adicionalExtra)}%, encargos ${formatarNumero(encargos)}%. ${fases.map(resumoFase).join('; ')}.`;
  atualizarMensagem();
});

/* ---------------- 3. Escala ---------------- */
const corpoDias = $('#esc-dias');
corpoDias.innerHTML = DIAS.map((d, i) => `
  <tr>
    <th scope="row">${d}</th>
    <td><input type="checkbox" id="esc-ab-${i}" ${i < 6 ? 'checked' : ''} aria-label="${d}: abre"></td>
    <td><input type="number" id="esc-min-${i}" min="0" max="500" step="1" value="${i < 6 ? 3 : 2}" aria-label="${d}: mínimo de pessoas"></td>
  </tr>`).join('');

$('#form-escala').addEventListener('submit', (e) => {
  e.preventDefault();
  const n = numero('esc-n', { min: 1, max: 500, inteiro: true });
  const abre = hora('esc-abre');
  const fecha = hora('esc-fecha');
  const abertos = DIAS.map((_, i) => $(`#esc-ab-${i}`).checked);
  const minimos = DIAS.map((_, i) => (abertos[i] ? numero(`esc-min-${i}`, { min: 0, max: 500, inteiro: true }) : 0));
  if (focarPrimeiroErro(e.target)) return;
  const erroDias = $('#esc-erro');
  erroDias.textContent = '';
  const nomes = $('#esc-nomes').value.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 500);
  const modo = document.querySelector('input[name="esc-modo"]:checked').value;
  const jornada = Number($('#esc-jornada').value);
  const semanas = Number($('#esc-semanas').value);
  const esc = montarEscala({ n, nomes, modo, abre, fecha, jornada, abertos, minimos, semanas });
  if (esc.erro) { erroDias.textContent = esc.erro; return; }
  ultimaEscala = esc;
  renderEscala(esc, abertos, minimos);
  const domingosLivres = esc.linhas.filter((l) => l.semanas.some((s) => abertos[DOMINGO] && !s[DOMINGO])).length;
  diagnostico.escala = `${n} pessoas disponíveis, ${abertos.filter(Boolean).length} dias abertos, mínimos ${DIAS.filter((_, i) => abertos[i]).map((d) => `${d} ${minimos[DIAS.indexOf(d)]}`).join(', ')}, ${modo === 'turnos' ? `${esc.grupos.length} turno(s)` : 'cobertura por dia'}, jornada ${formatarHoras(jornada)}. Necessárias ${esc.necessario} pessoas${esc.extra ? `: faltam ${esc.extra}` : ': equipe suficiente'}.${abertos[DOMINGO] && esc.semanas === 3 ? ` ${domingosLivres} de ${esc.linhas.length} com domingo livre em 3 semanas.` : ''}`;
  atualizarMensagem();
});

function renderEscala(esc, abertos, minimos) {
  const nSem = esc.semanas;
  const cabDias = Array.from({ length: nSem }, (_, k) => DIAS.map((d, i) => `<th scope="col"${i === 0 && k > 0 ? ' class="semana-inicio"' : ''}>${d}${nSem > 1 ? `<br><small>S${k + 1}</small>` : ''}</th>`).join('')).join('');
  const celula = (trab, i, k) => {
    const cls = [];
    if (i === 0 && k > 0) cls.push('semana-inicio');
    if (!abertos[i]) { cls.push('fechado'); return `<td class="${cls.join(' ')}">—</td>`; }
    cls.push(trab ? 'T' : 'F');
    return `<td class="${cls.join(' ')}">${trab ? 'T' : 'F'}</td>`;
  };
  let corpo = '';
  let rodape = '';
  esc.grupos.forEach((g, j) => {
    const turno = g.turno ? `Turno ${minParaHora(g.turno.inicio)}–${minParaHora(g.turno.fim)}` : null;
    if (turno) corpo += `<tr class="grupo"><th colspan="${1 + 7 * nSem}" scope="rowgroup">${turno}</th></tr>`;
    esc.linhas.filter((l) => l.grupo === j).forEach((l) => {
      corpo += `<tr${l.novo ? ' class="novo"' : ''}><td>${escaparHTML(l.nome)}</td>${l.semanas.map((s, k) => s.map((t, i) => celula(t, i, k)).join('')).join('')}</tr>`;
    });
    const cob = Array.from({ length: nSem }, (_, k) => DIAS.map((_, i) => {
      if (!abertos[i]) return `<td class="fechado${i === 0 && k > 0 ? ' semana-inicio' : ''}">—</td>`;
      const c = esc.linhas.filter((l) => l.grupo === j && l.semanas[k][i]).length;
      return `<td class="${c < minimos[i] ? 'falta' : ''}${i === 0 && k > 0 ? ' semana-inicio' : ''}">${c}/${minimos[i]}</td>`;
    }).join('')).join('');
    rodape += `<tr><td>Presentes/mínimo${turno ? ` (${turno.replace('Turno ', '')})` : ''}</td>${cob}</tr>`;
  });

  const porTurno = esc.grupos.length > 1 ? ` (${esc.G} por turno, em ${esc.grupos.length} turnos)` : '';
  const resumo = esc.extra
    ? `São necessárias ${esc.necessario} pessoas${porTurno}. Faltam ${esc.extra}: as linhas "Novo colaborador" mostram onde entrariam.`
    : `A equipe é suficiente: o mínimo é de ${esc.necessario} pessoas${porTurno}, e você tem ${esc.linhas.length}.`;
  $('#r-escala').innerHTML = `
    <div class="cartao destaque">
      <h3>Escala sugerida</h3>
      <p>${escaparHTML(resumo)}</p>
      <div class="grade-rolagem">
        <table class="grade">
          <caption>T = trabalho · F = folga · — = fechado</caption>
          <thead><tr><th scope="col">Pessoa</th>${cabDias}</tr></thead>
          <tbody>${corpo}</tbody>
          <tfoot>${rodape}</tfoot>
        </table>
      </div>
      ${lista(esc.alertas)}
      <div class="acoes-resultado">
        <button type="button" class="botao pequeno" id="btn-csv">Baixar planilha (CSV)</button>
      </div>
      <p class="nota">Sugestão automática. Confira com férias, afastamentos, intervalo para refeição e a norma coletiva da empresa antes de aplicar.</p>
    </div>`;
  $('#btn-csv').addEventListener('click', baixarCSV);
}

function baixarCSV() {
  if (!ultimaEscala) return;
  const blob = new Blob([exportarCSV(ultimaEscala)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'escala-5x2.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------------- 4. Prazos ---------------- */
function renderPrazos() {
  const hoje = new Date();
  const marcos = gerarMarcos(hoje);
  const proximo = marcos.find((m) => m.situacao.dias >= 0);
  $('#r-prazos').innerHTML = marcos.map((m) => {
    const cls = m.situacao.dias < 0 ? 'passado' : (m === proximo ? 'proximo' : '');
    return `<li class="${cls}">
      <span class="data">${formatarData(m.data)}</span><span class="situacao">${escaparHTML(m.situacao.texto)}</span>${m.fonte === 'secundaria' ? '<span class="fonte">fonte secundária</span>' : ''}
      <h3>${escaparHTML(m.titulo)}</h3>
      <p>${escaparHTML(m.texto)}</p>
    </li>`;
  }).join('');
  if (proximo) {
    $('#contagem-abertura').textContent = `Próximo marco: ${proximo.titulo.toLowerCase()} em ${formatarData(proximo.data)} (${proximo.situacao.texto.toLowerCase()}).`;
    diagnostico.prazos = `Próximo marco: ${proximo.titulo} em ${formatarData(proximo.data)}.`;
  }
}

/* ---------------- 5. Construção civil ---------------- */
const selUF = $('#cct-uf');
const selPiso = $('#cct-piso');
selUF.innerHTML = CONVENCOES.map((c) => `<option value="${c.uf}">${escaparHTML(c.estado)} (${c.uf})</option>`).join('');
selUF.value = 'AC';

function renderConvencao() {
  const c = porUF(selUF.value);
  if (!c) return;
  const h = new Date();
  const hojeISO = `${h.getFullYear()}-${String(h.getMonth() + 1).padStart(2, '0')}-${String(h.getDate()).padStart(2, '0')}`;
  const vigente = vigenteEm(c, hojeISO);
  const dataBR = (iso) => iso.split('-').reverse().join('/');
  selPiso.innerHTML = c.pisos.map((p, i) => `<option value="${i}">${escaparHTML(p.funcao)} · ${formatarMoeda(p.valor)}</option>`).join('');
  const linhasPiso = c.pisos.map((p) => `<tr><td>${escaparHTML(p.funcao)}</td><td>${formatarMoeda(p.valor)}</td><td>${formatarMoeda(horaPorDivisor(p.valor, 220))}</td><td>${formatarMoeda(horaPorDivisor(p.valor, 210))}</td><td>${formatarMoeda(horaPorDivisor(p.valor, 200))}</td></tr>`).join('');
  $('#r-convencao').innerHTML = `
    <div class="cartao destaque">
      <h3>${escaparHTML(c.abrangencia)} <span class="etiqueta${vigente ? '' : ' encerrada'}">${vigente ? 'vigente' : 'vigência encerrada'}</span></h3>
      <dl class="ficha">
        <dt>Registro no MTE</dt><dd>${escaparHTML(c.registro)}</dd>
        <dt>Vigência</dt><dd>${dataBR(c.inicio)} a ${dataBR(c.fim)}</dd>
        <dt>Hora extra</dt><dd>${escaparHTML(c.adicionalTexto)}</dd>
        <dt>Jornada na convenção</dt><dd>${escaparHTML(c.jornadaAnterior)}</dd>
        <dt>Banco de horas</dt><dd>${escaparHTML(c.bancoHoras)}</dd>
        <dt>12x36</dt><dd>${escaparHTML(c.doze36)}</dd>
      </dl>
      <div class="grade-rolagem">
        <table class="tabela">
          <caption class="visualmente-oculto">Pisos e valor da hora por divisor</caption>
          <thead><tr><th scope="col">Função</th><th scope="col">Piso mensal</th><th scope="col">Hora (44 h, ÷220)</th><th scope="col">Hora (42 h, ÷210)</th><th scope="col">Hora (40 h, ÷200)</th></tr></thead>
          <tbody>${linhasPiso}</tbody>
        </table>
      </div>
      <h3>Cláusulas que perdem efeito em 16/12/2026</h3>
      ${lista(c.clausulasAfetadas)}
      ${c.avisos.length ? `<h3>Atenção</h3>${lista(c.avisos)}` : ''}
      <p class="nota">O piso mensal não pode ser reduzido (EC 141, art. 2º, parágrafo único). Fonte: convenção registrada no Sistema Mediador do MTE.</p>
    </div>`;
  diagnostico.convencao = `Construção civil ${c.uf} (${c.registro}), adicional de hora extra ${c.adicionalExtra}%.`;
  atualizarMensagem();
}
selUF.addEventListener('change', renderConvencao);
$('#form-convencao').addEventListener('submit', (e) => {
  e.preventDefault();
  const c = porUF(selUF.value);
  const p = c.pisos[Number(selPiso.value)];
  $('#cus-sal').value = formatarNumero(p.valor, 2);
  $('#cus-ext').value = String(c.adicionalExtra);
  const origem = $('#cus-origem');
  origem.hidden = false;
  origem.textContent = `Salário e adicional preenchidos com a convenção de ${c.estado}: ${p.funcao}.`;
  irPara('aba-custo');
  $('#cus-n').focus();
});

/* ---------------- Envio ---------------- */
const btnWhats = $('#btn-whatsapp');
function atualizarMensagem() {
  const texto = montarMensagem(diagnostico);
  $('#previa-mensagem').textContent = texto;
  const link = linkWhatsApp(CONFIG.whatsapp, texto);
  if (link) { btnWhats.href = link; btnWhats.hidden = false; } else btnWhats.hidden = true;
}
$('#btn-copiar').addEventListener('click', async () => {
  const texto = montarMensagem(diagnostico);
  const status = $('#status-copia');
  try {
    await navigator.clipboard.writeText(texto);
    status.textContent = 'Resumo copiado.';
  } catch {
    status.textContent = 'Não foi possível copiar automaticamente. Selecione o texto do resumo e copie.';
  }
});

/* ---------------- Inicialização ---------------- */
$('#rodape-revisao').textContent = CONFIG.revisao;
$('#rodape-oab').textContent = CONFIG.oab;
renderPrazos();
renderConvencao();
delete diagnostico.convencao; // só entra no resumo quando o usuário escolhe uma convenção
atualizarMensagem();
