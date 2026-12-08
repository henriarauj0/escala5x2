# Cronograma, Design Técnico

## Interface

| Símbolo | Assinatura | Retorno | Observação |
|---------|-----------|---------|------------|
| `somarMeses` | `(data: Date, meses)` | `Date` | limita ao fim do mês |
| `somarDias` | `(data, dias)` | `Date` | |
| `gerarMarcos` | `(hoje: Date)` | `{data, titulo, texto, fonte: "constituicao"\|"secundaria", situacao}[]` | publicação fixa |
| `situacaoMarco` | `(data, hoje)` | `string` | compara datas em UTC, sem hora |

## Fluxo Principal
1. Calcular os marcos a partir de 16/10/2026.
2. Ordenar por data e calcular a situação.
3. Renderizar uma linha do tempo vertical, destacando o próximo marco.

## Fluxos Alternativos
- **Todas as datas passadas:** nenhum destaque.

## Dependências
Nenhuma.

## Decisões de Design Identificadas

| Decisão | Evidência | Confiança |
|---------|-----------|-----------|
| Data de publicação fixa (sem campo editável, ao contrário do legado) | EC publicada em 16/10/2026 | 🟢 |
| Datas tratadas em UTC para evitar erro de fuso | prática de implementação | 🟢 |

## Riscos e Lacunas
- 🟡 Os marcos da liminar dependem do julgamento no Plenário do STF.
