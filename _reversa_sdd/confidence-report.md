# Relatório de Confiança — escala5x2

> Gerado pelo Revisor (Reversa) em 2026-12-08 · nível essencial (versão simplificada).
> Contagem feita sobre as afirmações marcadas nas specs, sem contar os cabeçalhos "Lacunas Pendentes (🔴)".

## Resumo Geral

| Nível | Quantidade | Percentual |
|-------|-----------|------------|
| 🟢 CONFIRMADO | 89 | 77% |
| 🟡 INFERIDO   | 26 | 22% |
| 🔴 LACUNA     | 1 | 1% |
| **Total**     | 116 | 100% |

**Confiança geral:** cerca de 88% (🟢 + metade dos 🟡).

## Por Spec

| Spec | 🟢 | 🟡 | 🔴 | Confiança |
|------|----|----|-----|-----------|
| `cobertura/` | 15 | 3 | 0 | 92% |
| `custo/` | 17 | 4 | 0 | 90% |
| `organizador/` | 17 | 7 | 0 | 85% |
| `cronograma/` | 12 | 5 | 0 | 85% |
| `convencoes/` | 10 | 4 | 0 | 86% |
| `contato/` | 10 | 0 | 1 | 91% |
| `conteudo/` | 8 | 3 | 0 | 86% |

## Apontamentos da revisão cruzada (próprios)

1. **custo × domínio (R5):** a checagem do limite de 2 h extras por dia era inócua, porque a redução máxima (44 → 40) dá 0,8 h por dia. Corrigido: a spec passou a somar as horas extras que a empresa já pratica (campo opcional).
2. **cronograma × domínio (R11):** a redução do prazo de aditivos pela liminar não tinha termo inicial confirmado. Mantido como texto 🟡, sem data calculada.
3. **cobertura × organizador:** as duas usam a mesma jornada diária por fase (8h24 ou 8 h). Consistente.
4. **custo × convencoes:** o adicional de domingo do RN (120%) não entra no cálculo de custo, que usa um único adicional. Registrado como limitação no texto do resultado.
5. **organizador:** o rodízio de domingos pode criar sequências longas na virada de semana. A spec já exige checagem de 6 dias seguidos com alerta. Mantido 🟡.
6. Todas as units de `surface.json` foram geradas; `convencoes` é unit nova aprovada pelo usuário.

## Lacunas Pendentes 🔴

### contato
- **Número de WhatsApp do escritório** — não informado. Ver `questions.md#pergunta-1`.

### transversal (domínio)
- **Situação da liminar do STF (ADIs 8041 e 8042)** e texto oficial do Decreto 13.173/2026 — lidos em fonte secundária. Ver `questions.md#pergunta-3`.

## Recomendações

- [ ] Informar o número de WhatsApp em `js/config.js` antes de divulgar o link.
- [ ] Revisar o conteúdo jurídico a cada decisão do Plenário do STF e atualizar `CONFIG.revisao`.
- [ ] Atualizar `js/convencoes.js` ao fim de cada vigência (PB em 31/12/2026, AC em 28/02/2027).

## Histórico de Reclassificações

| De | Para | Afirmação | Evidência |
|----|------|-----------|-----------|
| 🟢 | 🟢 (corrigida) | Limite de 2 h extras por dia | `custo/requirements.md`, regra das horas extras |
| — | 🟡 | Prazo de aditivos encurtado pela liminar | `cronograma/requirements.md` |
| 🔴 | 🟡 | Pisos da PB em 2026 | Decreto 12.797/2025 (salário mínimo de R$ 1.621,00) aplicado pela cláusula 3ª, parágrafo único |
