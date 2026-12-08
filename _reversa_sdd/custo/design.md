# Custo, Design Técnico

## Interface

| Símbolo | Assinatura | Retorno | Observação |
|---------|-----------|---------|------------|
| `calcularCusto` | `({n, salario, jornadaAtual, adicionalExtra, encargos, extrasAtuais = 0})` | `{folhaAtual, fases: ResultadoFase[2]}` | percentuais em número (50 = 50%) |
| `ResultadoFase` | — | `{alvo, reducao, semReducao, divisorAtual, divisorNovo, horaAtual, horaNova, aumentoHora, horasMes, capacidadePerdida, extrasPorDia, extrasDentroDoLimite, custoExtras, contratar, custoContratar, melhor, anual}` | `melhor` ∈ {`"extras"`, `"contratar"`, `null`} |

## Fluxo Principal
1. Ler campos no formato brasileiro.
2. Calcular a folha e, para 42 e 40, cada `ResultadoFase`.
3. Renderizar dois cartões lado a lado (um embaixo do outro no celular).
4. Exibir alertas: limite de 2 h/dia, habitualidade, reflexos não incluídos, custos de admissão não incluídos.

## Fluxos Alternativos
- **Jornada atual ≤ alvo:** cartão "sem redução obrigatória" com a lembrança dos 2 dias de repouso.
- **Empate de custos:** `melhor = "extras"` não é recomendado; em empate, mostra "custos equivalentes".

## Dependências
- `convencoes` (opcional), para pré-preencher salário e adicional.

## Decisões de Design Identificadas

| Decisão | Evidência | Confiança |
|---------|-----------|-----------|
| Divisor = jornada × 5 | legado e decreto (fonte secundária) | 🟡 |
| Encargos como percentual único informado pelo usuário | legado | 🟢 |

## Estado Interno
Nenhum.

## Riscos e Lacunas
- 🟡 Encargos simplificados num percentual; reflexos de horas extras habituais em repouso, férias e 13º não são calculados à parte.
