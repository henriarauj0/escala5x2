# Organizador de Escala, Design Técnico

## Interface

| Símbolo | Assinatura | Retorno | Observação |
|---------|-----------|---------|------------|
| `montarGrupo` | `(total, abertos[7], minimos[7])` | `{padroes: boolean[7][], cobertura[7]}` | `true` = trabalha |
| `tamanhoMinimo` | `(abertos, minimos)` | `int` | até 500 |
| `gerarTurnos` | `(abreMin, fechaMin, jornadaH)` | `{inicio, fim}[]` | minutos desde 00:00 |
| `montarEscala` | `({n, nomes[], modo, abre, fecha, jornada, abertos[7], minimos[7], semanas})` | `{grupos[], linhas[], necessario, extra, alertas[]}` | `semanas` ∈ {1, 3} |
| `rodizioDomingos` | `(padroes)` | `padroes[semana][pessoa]` | permutação por grupo |
| `maiorSequencia` | `(dias: boolean[])` | `int` | sequência circular |
| `exportarCSV` | `(escala)` | `string` | começa com BOM |

## Fluxo Principal
1. Validar dias abertos e mínimos.
2. Modo dia: um grupo; modo turnos: `gerarTurnos` e um grupo por turno.
3. G = `tamanhoMinimo`; necessário = G × grupos; distribuir pessoas reais e "Novo colaborador k".
4. `montarGrupo` gera os padrões semanais de cada grupo.
5. Se domingo aberto e 3 semanas: `rodizioDomingos` testa deslocamentos e ordenações e escolhe o que dá domingo livre a todos com a menor sequência máxima.
6. Alertas e renderização da grade (T, F, —) com a linha de cobertura.

## Fluxos Alternativos
- **Cobertura de domingo igual ao grupo inteiro:** impossível dar domingo livre; alerta sugere aumentar o grupo.
- **n maior que o necessário:** pessoas extras entram nos grupos em rodízio; cobertura passa do mínimo.

## Dependências
- `escaparHTML`, `campoCSV`, `horaParaMin`, `minParaHora`, `cruzaNoturno` (`js/calculos.js`).

## Decisões de Design Identificadas

| Decisão | Evidência | Confiança |
|---------|-----------|-----------|
| Guloso mantido por ser ótimo na prática | teste de 19.994 casos | 🟢 |
| Rodízio por permutação de padrões | preserva a cobertura diária por construção | 🟢 |
| Limite de 6 dias seguidos como alerta | jurisprudência trabalhista sobre repouso após o 7º dia | 🟡 |

## Estado Interno
Nenhum. A última escala fica em memória para o CSV.

## Riscos e Lacunas
- 🟡 Redação vigente da Lei 10.101/2000, art. 6º.
- 🟡 Escala gerada é sugestão; exige conferência com férias, afastamentos e norma coletiva.
