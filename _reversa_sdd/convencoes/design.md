# Convenções da Construção Civil, Design Técnico

## Interface

| Símbolo | Assinatura | Retorno | Observação |
|---------|-----------|---------|------------|
| `CONVENCOES` | — | `Convencao[]` | `{uf, estado, abrangencia, registro, inicio, fim, adicionalExtra, adicionalDomingo, jornadaAnterior, bancoHoras, doze36, pisos: {funcao, valor}[], clausulasAfetadas: string[], avisos: string[]}` |
| `vigenteEm` | `(conv, data)` | `boolean` | datas ISO |
| `horaPorDivisor` | `(salario, divisor)` | `number` | |

## Fluxo Principal
1. A aba lê `CONVENCOES` e monta o seletor.
2. O cartão mostra os dados, a tabela de pisos e as cláusulas afetadas.
3. O botão copia piso e adicional para a aba Custo.

## Dependências
- `custo` (destino do pré-preenchimento).

## Decisões de Design Identificadas

| Decisão | Evidência | Confiança |
|---------|-----------|-----------|
| Dados num módulo estático, fáceis de atualizar | `architecture.md` | 🟢 |
| Só os principais pisos de cada CCT | evita tabela longa | 🟡 |

## Riscos e Lacunas
- 🟡 Pisos da PB em 2026 calculados pelo índice do salário mínimo (conferir com a folha de dezembro de 2025).
- 🟡 Atualização periódica: cada vigência termina numa data diferente.
