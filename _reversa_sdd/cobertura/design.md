# Cobertura, Design Técnico

## Interface

| Símbolo | Assinatura | Retorno | Observação |
|---------|-----------|---------|------------|
| `calcularCobertura` | `({n, pico, dias, abre, fecha, escalaAtual, fase})` | `{horasDia, duracaoTurno, turnosPorDia, necessidade, capacidade5x2, capacidade6x1, diferenca, contratacoes, nivel, alertas[]}` | `abre`/`fecha` em `"HH:MM"`; `fase` ∈ {`"42"`, `"40"`} |
| `cruzaNoturno` | `(inicioMin, fimMin)` | `boolean` | Verdadeiro se o intervalo toca a faixa 22:00–05:00 |

## Fluxo Principal
1. Converter horários em minutos; duração = fecha − abre (+1440 se ≤ 0).
2. Duração do turno = 8,4 h (fase 42) ou 8 h (fase 40).
3. Aplicar as fórmulas de `requirements.md`.
4. Montar alertas na ordem: capacidade, domingo, turnos sobrepostos, 8h24, noturno, escala atual.
5. A interface renderiza indicadores, nível e alertas, e grava o resumo.

## Fluxos Alternativos
- **Entrada inválida:** a interface não chama o cálculo e marca o campo com `aria-invalid`.
- **Funcionamento de 24 h (abre = fecha):** duração de 24 h.

## Dependências
- Nenhuma. A interface usa `lerNumero` e `horaParaMin` de `js/calculos.js`.

## Decisões de Design Identificadas

| Decisão | Evidência | Confiança |
|---------|-----------|-----------|
| Turno conforme a fase | `domain.md` L1 | 🟢 |
| Alerta 8h24 depende de liminar ou norma coletiva | `domain.md` R2 | 🟡 (liminar é fonte secundária) |

## Estado Interno
Nenhum. O resumo textual fica em memória no objeto `diagnostico.cobertura` de `js/app.js`.

## Riscos e Lacunas
- 🟡 O pico considerado em todo o horário superestima a necessidade.
