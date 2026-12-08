# Organizador de Escala

> Gerado pelo Redator (Reversa) em 2026-12-08 · nível essencial · origem no legado: aba "escala" (`#pf-esc-p-escala`).

## Visão Geral
Monta uma sugestão de escala 5x2 que atende a cobertura mínima de cada dia (ou de cada turno), com rodízio de domingos em 3 semanas quando a empresa abre aos domingos.

## Responsabilidades
- Calcular o menor grupo de pessoas que atende os mínimos diários.
- Distribuir os dias de trabalho (no máximo 5 por pessoa por semana).
- Gerar turnos sobrepostos quando o horário excede a jornada diária.
- Gerar rodízio de 3 semanas com ao menos um domingo livre por pessoa.
- Exportar a grade em CSV.

## Regras de Negócio
- Cada pessoa trabalha min(5, dias abertos) dias por semana (CF, art. 7º, XV, redação da EC 141). 🟢
- Alocação gulosa: cada pessoa ocupa os dias de maior falta; empate resolvido por rodízio ((dia + pessoa) mod 7). 🟢
- Grupo mínimo = menor tamanho que cobre todos os dias. Na prática é igual a max(maior mínimo, teto(soma dos mínimos ÷ dias trabalhados)), verificado em 19.994 cenários. 🟢
- Modo por turnos: se o horário L excede a jornada S, nt = teto(L ÷ S) turnos de S horas com inícios igualmente espaçados entre a abertura e (fechamento − S). Cada turno é um grupo com o mesmo mínimo. 🟢
- Jornada diária: 8h24 (fase 42 h) ou 8 h (fase 40 h). Com 8h24 aparece o aviso de dependência da liminar do STF ou de norma coletiva. 🟡
- Pessoas a mais são distribuídas em rodízio entre os grupos; faltando pessoas, a grade inclui "Novo colaborador k". 🟢
- Domingo aberto: as semanas 2 e 3 permutam os padrões da semana 1 dentro de cada grupo, preservando a cobertura de cada dia, de modo que cada pessoa tenha ao menos um domingo livre em 3 semanas, quando a cobertura de domingo permite (Lei 10.101/2000, art. 6º, parágrafo único). 🟡 (redação vigente da lei não confirmada)
- A rotação é checada para não ultrapassar 6 dias seguidos de trabalho, contando a virada de semana; se ultrapassar, aparece alerta. 🟡
- Turno que toca a faixa de 22 h às 5 h gera alerta de adicional noturno e hora reduzida (CLT, art. 73). 🟢
- Intervalo para refeição não é modelado; o resultado avisa. 🟢

## Requisitos Funcionais

| ID | Requisito | Prioridade | Critério de Aceite |
|----|-----------|-----------|-------------------|
| RF-01 | Montar grade semanal por dia | Must | Nenhuma linha com mais de 5 "T"; cobertura ≥ mínimo |
| RF-02 | Calcular grupo mínimo e contratações | Must | Igual ao limite inferior nos testes aleatórios |
| RF-03 | Modo por turnos com sobreposição | Must | 07:00–22:00 com 8 h → 2 turnos (07–15 e 14–22) |
| RF-04 | Rodízio de 3 semanas aos domingos | Should | Toda pessoa tem ≥ 1 domingo livre quando possível |
| RF-05 | Alertas noturno, 8h24, 6 dias seguidos e refeição | Must | Condições disparam os alertas |
| RF-06 | Exportar CSV seguro | Should | BOM, `;`, campos entre aspas, prefixo `'` em `= + - @` |
| RF-07 | Nomes opcionais, escapados no HTML | Must | `<b>` digitado aparece como texto |

## Requisitos Não Funcionais

| Tipo | Requisito inferido | Evidência | Confiança |
|------|--------------------|-----------|-----------|
| Desempenho | n até 500 sem travar | legado | 🟢 |
| Segurança | Escape de HTML e proteção de CSV | legado | 🟢 |

## Critérios de Aceitação

```gherkin
Dado segunda a sábado abertos com mínimo 3 e domingo fechado
Quando montar a escala por dia
Então o grupo mínimo é 4 e cada pessoa trabalha 5 dias

Dado os 7 dias abertos com mínimo 2
Quando montar a escala com 3 semanas
Então cada pessoa tem pelo menos 1 domingo livre nas 3 semanas e a cobertura diária é mantida em todas as semanas

Dado nenhum dia aberto
Quando montar
Então aparece a mensagem "Marque ao menos um dia de funcionamento"
```

## Prioridade (MoSCoW)

| Requisito | MoSCoW | Justificativa |
|-----------|--------|---------------|
| RF-01, RF-02, RF-03, RF-05, RF-07 | Must | Núcleo e correções L6 e L7 |
| RF-04, RF-06 | Should | Ganho prático para o cliente |

## Rastreabilidade de Código

| Arquivo | Função / Classe | Cobertura |
|---------|-----------------|-----------|
| `js/calculos.js` | `montarGrupo`, `tamanhoMinimo`, `gerarTurnos`, `montarEscala`, `rodizioDomingos`, `maiorSequencia`, `exportarCSV` | 🟢 |
| `js/app.js` | `renderEscala` | 🟢 |
