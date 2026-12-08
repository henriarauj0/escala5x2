import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  lerNumero, formatarMoeda, formatarHoras, horaParaMin, escaparHTML, campoCSV, cruzaNoturno,
  calcularCobertura, calcularCusto, montarGrupo, tamanhoMinimo, limiteInferior, gerarTurnos,
  montarEscala, maiorSequencia, exportarCSV, somarMeses, situacaoMarco, gerarMarcos, formatarData,
  normalizarWhatsApp, montarMensagem, linkWhatsApp, DOMINGO,
} from '../js/calculos.js';
import { CONVENCOES, vigenteEm, porUF } from '../js/convencoes.js';

const perto = (a, b, eps = 0.005) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);

test('utilitários', () => {
  assert.equal(lerNumero('1.234,56'), 1234.56);
  assert.equal(lerNumero('1.234'), 1234);
  assert.equal(lerNumero('8.4'), 8.4);
  assert.equal(lerNumero(''), 0);
  assert.ok(Number.isNaN(lerNumero('abc')));
  assert.equal(formatarMoeda(136000), 'R$ 136.000,00');
  assert.equal(formatarHoras(8.4), '8h24');
  assert.equal(formatarHoras(8), '8h');
  assert.equal(horaParaMin('07:30'), 450);
  assert.ok(Number.isNaN(horaParaMin('25:00')));
  assert.equal(escaparHTML('<b>"x"</b>'), '&lt;b&gt;&quot;x&quot;&lt;/b&gt;');
  assert.equal(campoCSV('=SOMA(A1)'), '"\'=SOMA(A1)"');
  assert.equal(campoCSV('a"b'), '"a""b"');
});

test('noturno', () => {
  assert.equal(cruzaNoturno(horaParaMin('08:00'), horaParaMin('16:00')), false);
  assert.equal(cruzaNoturno(horaParaMin('14:00'), horaParaMin('22:24')), true);
  assert.equal(cruzaNoturno(horaParaMin('22:00'), horaParaMin('06:00')), true);
  assert.equal(cruzaNoturno(horaParaMin('05:00'), horaParaMin('13:00')), false);
  assert.equal(cruzaNoturno(horaParaMin('04:30'), horaParaMin('12:30')), true);
});

test('cobertura TT-01: Moderado na fase 42', () => {
  const r = calcularCobertura({ n: 8, pico: 3, dias: 6, abre: '08:00', fecha: '18:00', fase: '42' });
  assert.equal(r.turnosPorDia, 2);
  assert.equal(r.necessidade, 36);
  assert.equal(r.capacidade5x2, 40);
  assert.equal(r.diferenca, 4);
  assert.equal(r.nivel, 'Moderado');
});

test('cobertura TT-02: Alto na fase 40', () => {
  const r = calcularCobertura({ n: 5, pico: 3, dias: 7, abre: '08:00', fecha: '18:00', fase: '40' });
  assert.equal(r.necessidade, 42);
  assert.equal(r.diferenca, -17);
  assert.equal(r.contratacoes, 4);
  assert.equal(r.nivel, 'Alto');
});

test('cobertura TT-03: madrugada', () => {
  const r = calcularCobertura({ n: 10, pico: 1, dias: 5, abre: '22:00', fecha: '06:00', fase: '40' });
  assert.equal(r.horasDia, 8);
  assert.equal(r.turnosPorDia, 1);
  assert.ok(r.alertas.some((a) => a.includes('22 h e 5 h')));
});

test('custo: oráculo do legado', () => {
  const { folhaAtual, fases: [f42, f40] } = calcularCusto({ n: 40, salario: 2000, jornadaAtual: 44, adicionalExtra: 50, encargos: 70 });
  perto(folhaAtual, 136000);
  assert.equal(f42.horasMes, 400);
  perto(f42.capacidadePerdida, 4.545, 0.01);
  perto(f42.horaAtual, 9.0909);
  perto(f42.horaNova, 9.5238);
  perto(f42.aumentoHora, 4.76, 0.01);
  perto(f42.custoExtras, 9714.29);
  assert.equal(f42.contratar, 2);
  perto(f42.custoContratar, 6800);
  assert.equal(f42.melhor, 'contratar');
  perto(f42.anual, 81600);
  assert.equal(f42.divisorNovo, 210);
  assert.equal(f40.horasMes, 800);
  perto(f40.horaNova, 10);
  perto(f40.custoExtras, 20400);
  assert.equal(f40.contratar, 4);
  perto(f40.custoContratar, 13600);
  perto(f40.anual, 163200);
  assert.equal(f40.divisorNovo, 200);
});

test('custo: sem redução e limite de horas extras', () => {
  const r40 = calcularCusto({ n: 10, salario: 2000, jornadaAtual: 40 });
  assert.ok(r40.fases.every((f) => f.semReducao));
  const r42 = calcularCusto({ n: 10, salario: 2000, jornadaAtual: 42 });
  assert.equal(r42.fases[0].semReducao, true);
  assert.equal(r42.fases[1].reducao, 2);
  const limite = calcularCusto({ n: 10, salario: 2000, jornadaAtual: 44, extrasAtuais: 1.5 });
  assert.equal(limite.fases[1].extrasDentroDoLimite, false);
  assert.equal(limite.fases[1].melhor, 'contratar');
  assert.equal(limite.fases[0].extrasDentroDoLimite, true);
});

test('organizador TT-01: seg–sáb mínimo 3 → grupo 4', () => {
  const abertos = [true, true, true, true, true, true, false];
  const minimos = [3, 3, 3, 3, 3, 3, 0];
  assert.equal(tamanhoMinimo(abertos, minimos), 4);
  const { padroes, cobertura } = montarGrupo(4, abertos, minimos);
  assert.ok(padroes.every((p) => p.filter(Boolean).length === 5));
  assert.ok(cobertura.slice(0, 6).every((c) => c >= 3));
});

test('organizador TT-02: guloso atinge o limite inferior em cenários aleatórios', () => {
  let semente = 42;
  const rnd = () => { semente = (semente * 1103515245 + 12345) % 2147483648; return semente / 2147483648; };
  for (let t = 0; t < 2000; t++) {
    const abertos = Array.from({ length: 7 }, () => rnd() < 0.8);
    if (!abertos.some(Boolean)) abertos[0] = true;
    const minimos = abertos.map((a) => (a ? Math.floor(rnd() * 12) : 0));
    const g = tamanhoMinimo(abertos, minimos);
    assert.equal(g, limiteInferior(abertos, minimos));
    const { padroes } = montarGrupo(g, abertos, minimos);
    assert.ok(padroes.every((p) => p.filter(Boolean).length <= 5));
  }
});

test('organizador TT-03: turnos sobrepostos', () => {
  const t = gerarTurnos(horaParaMin('07:00'), horaParaMin('22:00'), 8);
  assert.deepEqual(t, [{ inicio: 420, fim: 900 }, { inicio: 840, fim: 1320 }]);
  const curto = gerarTurnos(horaParaMin('08:00'), horaParaMin('16:00'), 8.4);
  assert.equal(curto.length, 1);
});

test('organizador TT-04: rodízio de domingos em 3 semanas', () => {
  const abertos = Array(7).fill(true);
  const minimos = Array(7).fill(2);
  const e = montarEscala({ n: 3, modo: 'dia', abertos, minimos, semanas: 3, jornada: 8 });
  assert.equal(e.G, 3);
  assert.equal(e.todosComDomingo, true);
  for (let k = 0; k < 3; k++) {
    for (let d = 0; d < 7; d++) {
      const c = e.linhas.filter((l) => l.semanas[k][d]).length;
      assert.ok(c >= 2, `semana ${k + 1}, dia ${d}: ${c}`);
    }
  }
  e.linhas.forEach((l) => {
    assert.ok(l.semanas.some((s) => !s[DOMINGO]));
    l.semanas.forEach((s) => assert.ok(s.filter(Boolean).length <= 5));
  });
});

test('organizador: rodízio preserva cobertura e checa sequência em vários cenários', () => {
  let semente = 7;
  const rnd = () => { semente = (semente * 1103515245 + 12345) % 2147483648; return semente / 2147483648; };
  let semDomingo = 0;
  for (let t = 0; t < 300; t++) {
    const abertos = Array(7).fill(true);
    const minimos = abertos.map(() => 1 + Math.floor(rnd() * 6));
    const e = montarEscala({ n: 0, modo: 'dia', abertos, minimos, semanas: 3, jornada: 8 });
    for (let k = 0; k < 3; k++) {
      for (let d = 0; d < 7; d++) {
        assert.ok(e.linhas.filter((l) => l.semanas[k][d]).length >= minimos[d]);
      }
    }
    if (!e.todosComDomingo) semDomingo += 1;
    if (e.maiorSeq > 6) assert.ok(e.alertas.some((a) => a.includes('OJ 410')));
  }
  assert.ok(semDomingo < 300);
});

test('organizador: falta de pessoas e escape de nomes', () => {
  const abertos = [true, true, true, true, true, false, false];
  const minimos = [2, 2, 2, 2, 2, 0, 0];
  const e = montarEscala({ n: 1, nomes: ['<b>Ana</b>'], abertos, minimos });
  assert.equal(e.extra, 1);
  assert.equal(e.linhas[1].nome, 'Novo colaborador 1');
  assert.equal(e.linhas[0].nome, '<b>Ana</b>');
  assert.equal(montarEscala({ n: 1, abertos: Array(7).fill(false), minimos: Array(7).fill(0) }).erro, 'Marque ao menos um dia de funcionamento.');
});

test('maiorSequencia', () => {
  assert.equal(maiorSequencia([true, true, true, true, true, false, false]), 5);
  assert.equal(maiorSequencia([false, true, true, true, true, true, true, true, true, false]), 8);
  assert.equal(maiorSequencia([true, true, false, true, true, true, true]), 6);
});

test('CSV TT-05', () => {
  const abertos = [true, true, true, true, true, false, false];
  const e = montarEscala({ n: 1, nomes: ['=SOMA(A1)'], abertos, minimos: [1, 1, 1, 1, 1, 0, 0] });
  const csv = exportarCSV(e);
  assert.equal(csv.charCodeAt(0), 0xfeff);
  assert.ok(csv.includes('"\'=SOMA(A1)"'));
  assert.ok(csv.includes(';'));
});

test('cronograma', () => {
  assert.equal(formatarData(somarMeses(new Date(Date.UTC(2027, 0, 31)), 1)), '28/02/2027');
  const hoje = new Date(2026, 11, 8);
  const m = gerarMarcos(hoje);
  assert.deepEqual(m.map((x) => formatarData(x.data)), ['16/10/2026', '16/12/2026', '16/03/2027', '16/10/2027', '15/12/2027', '16/12/2027']);
  assert.equal(m[0].situacao.texto, 'Já ocorreu');
  assert.equal(m[1].situacao.texto, 'Faltam 8 dias');
  assert.equal(situacaoMarco(new Date(Date.UTC(2026, 11, 9)), hoje).texto, 'Falta 1 dia');
  assert.equal(m.filter((x) => x.fonte === 'secundaria').length, 2);
});

test('WhatsApp', () => {
  assert.equal(normalizarWhatsApp('55 (68) 99999-0000'), '5568999990000');
  assert.equal(normalizarWhatsApp('(68) 99999-0000'), '5568999990000');
  assert.equal(normalizarWhatsApp('123'), null);
  assert.equal(normalizarWhatsApp(''), null);
  const msg = montarMensagem({ custo: 'x' });
  assert.ok(msg.includes('*Custo:* x'));
  assert.ok(!msg.includes('Cobertura'));
  assert.equal(montarMensagem({ custo: 'y'.repeat(3000) }).length, 1500);
  assert.equal(linkWhatsApp('', 'oi'), null);
  assert.equal(linkWhatsApp('68999990000', 'olá mundo'), 'https://wa.me/5568999990000?text=ol%C3%A1%20mundo');
});

test('convenções', () => {
  assert.equal(CONVENCOES.length, 4);
  CONVENCOES.forEach((c) => {
    assert.ok(c.registro && c.inicio && c.fim && c.adicionalExtra >= 50 && c.pisos.length);
  });
  assert.equal(vigenteEm(porUF('AC'), '2027-03-01'), false);
  assert.equal(vigenteEm(porUF('AC'), '2026-12-08'), true);
  const pb = porUF('PB');
  perto(pb.pisos[0].valor, 1734.43, 0.01);
  perto(porUF('AC').pisos[2].valor / 210, 12.48, 0.01);
});
