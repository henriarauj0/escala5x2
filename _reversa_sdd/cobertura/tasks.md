# Cobertura, Tarefas de Implementação

## Pré-requisitos
- [x] Utilitários `lerNumero` e `horaParaMin` definidos (`js/calculos.js`).

## Tarefas
- [x] T-01, Implementar `calcularCobertura` com duração do turno por fase
  - Origem no legado: aba cobertura, cálculo de turnos
  - Critério de pronto: oráculos TT-01 e TT-02
  - Confiança: 🟢
- [x] T-02, Implementar `cruzaNoturno` e os alertas
  - Origem no legado: não existe (correção L7)
  - Critério de pronto: TT-03
  - Confiança: 🟢
- [x] T-03, Formulário, validação, renderização e resumo
  - Origem no legado: formulário 1
  - Critério de pronto: teste visual
  - Confiança: 🟢

## Tarefas de Teste
- [x] TT-01, 8 pessoas, pico 3, 6 dias, 08–18, fase 42 → Moderado, diferença 4
- [x] TT-02, 5 pessoas, pico 3, 7 dias, 08–18, fase 40 → Alto, 4 contratações
- [x] TT-03, 22:00–06:00 → 8 h e alerta noturno

## Ordem Sugerida
1. T-01 e T-02 (funções puras e testes), depois T-03.

## Lacunas Pendentes (🔴)
Nenhuma.
