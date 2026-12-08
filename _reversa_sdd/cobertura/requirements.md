# Cobertura

> Gerado pelo Redator (Reversa) em 2026-12-08 · nível essencial · origem no legado: aba "cobertura" (`#pf-esc-p-cobertura`).

## Visão Geral
Estima se a equipe atual consegue manter o horário de funcionamento da empresa quando cada pessoa trabalha no máximo 5 dias por semana, e quantas contratações faltariam.

## Responsabilidades
- Calcular os turnos semanais necessários e a capacidade da equipe em 5x2.
- Classificar o impacto (Alto, Moderado, Baixo) e estimar contratações.
- Emitir alertas sobre os pontos jurídicos do cenário.

## Regras de Negócio
- Duração do turno conforme a fase: 8h24 (fase de 42 h) ou 8 h (fase de 40 h). Corrige L1 do legado, que usava 8 h sempre. 🟢
- Turnos por dia = máximo entre 1 e o teto de (horas de funcionamento ÷ duração do turno). 🟢
- Horário que atravessa a meia-noite soma 24 h à duração. 🟢
- Turnos necessários por semana = pico × dias abertos × turnos por dia. 🟢
- Capacidade em 5x2 = funcionários × 5. Capacidade em 6x1 = funcionários × 6 (comparação). 🟢
- Contratações = teto(falta ÷ 5) quando a capacidade é menor que a necessidade. 🟢
- Impacto Alto se faltar capacidade; Moderado se a folga for menor que 15% da necessidade; Baixo nos demais casos. 🟢
- O cálculo supõe o pico durante todo o horário e ignora férias, faltas e afastamentos. O resultado diz isso. 🟡

## Requisitos Funcionais

| ID | Requisito | Prioridade | Critério de Aceite |
|----|-----------|-----------|-------------------|
| RF-01 | Calcular turnos, capacidade, diferença, contratações e nível | Must | Oráculos de `tasks.md` passam |
| RF-02 | Escolher a fase (42 h ou 40 h) | Must | Mudar a fase muda a duração do turno |
| RF-03 | Alertas: pico maior que a equipe, abertura nos 7 dias, horário maior que o turno, escala atual 12x36, já em 5x2, "não sei", trabalho entre 22 h e 5 h, jornada de 8h24 dependente de liminar ou norma coletiva | Must | Cada condição gera o alerta correspondente |
| RF-04 | Levar o número de funcionários para o organizador | Should | Botão preenche o campo da aba Escala |
| RF-05 | Gravar resumo para o botão de WhatsApp | Must | Resumo aparece no painel de contato |

## Requisitos Não Funcionais

| Tipo | Requisito inferido | Evidência | Confiança |
|------|--------------------|-----------|-----------|
| Validação | n e pico inteiros de 1 a 500; dias de 1 a 7; horas válidas | legado, aba cobertura | 🟢 |
| Testabilidade | Cálculo em função pura, sem DOM | `architecture.md` | 🟢 |

## Critérios de Aceitação

```gherkin
Dado 8 funcionários, pico 3, 6 dias, das 08:00 às 18:00, fase 42 h
Quando calcular
Então turnos por dia = 2, necessidade = 36, capacidade 5x2 = 40, diferença = 4, nível Moderado

Dado 5 funcionários, pico 3, 7 dias, das 08:00 às 18:00, fase 40 h
Quando calcular
Então necessidade = 42, capacidade = 25, faltam 17 turnos, contratações = 4, nível Alto

Dado horário das 22:00 às 06:00
Quando calcular
Então a duração é de 8 h e aparece o alerta de trabalho noturno

Dado pico igual a 0 ou texto inválido
Quando calcular
Então nada é calculado e o campo exibe a mensagem de erro
```

## Prioridade (MoSCoW)

| Requisito | MoSCoW | Justificativa |
|-----------|--------|---------------|
| RF-01, RF-02, RF-03 | Must | Núcleo da ferramenta e correções L1, L5 e L7 |
| RF-05 | Must | Alimenta o contato |
| RF-04 | Should | Conveniência |

## Rastreabilidade de Código

| Arquivo | Função / Classe | Cobertura |
|---------|-----------------|-----------|
| `js/calculos.js` | `calcularCobertura` | 🟢 |
| `js/app.js` | `renderCobertura` | 🟢 |
