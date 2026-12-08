# Domínio — Escala 5x2 e redução de jornada (EC 141/2026)

> Gerado pelo Detetive (Reversa) em 2026-12-08 · nível essencial (glossário + regras principais).
> Sem histórico Git no legado (página de terceiros): não há ADRs retroativos. 🔴
> Textos normativos conferidos no Planalto nesta sessão, salvo quando marcado como fonte secundária.

Escala: 🟢 CONFIRMADO (código do legado ou texto oficial) · 🟡 INFERIDO / fonte secundária · 🔴 LACUNA

---

## 1. Glossário

| Termo | Significado no simulador |
|---|---|
| Escala 5x2 | Cinco dias de trabalho e dois de repouso por semana. Os dois repousos não precisam ser consecutivos nem cair no fim de semana. |
| Escala 6x1 | Seis dias de trabalho e um de repouso. Incompatível com o novo inciso XV a partir de 16/12/2026, salvo o regime compensatório coletivo do § 2º. |
| 12x36 | Doze horas de trabalho seguidas de trinta e seis de descanso (CLT, art. 59-A). Continua possível, desde que a média mensal respeite o novo teto (decreto, fonte secundária). |
| Jornada normal | Duração do trabalho sem horas extras: limite de 8 h por dia e, na etapa final, 40 h por semana. |
| Fase 1 / Fase 42 h | De 16/12/2026 a 15/12/2027: teto de 42 h semanais e 2 dias de repouso. |
| Fase 2 / Fase 40 h | A partir de 16/12/2027: teto de 40 h semanais e 8 h diárias. |
| Divisor | Número de horas mensais usado para achar o valor da hora: 220 (44 h), 210 (42 h), 200 (40 h). |
| Cobertura mínima | Quantidade de pessoas que precisa estar presente num dia ou num turno. |
| Turno | Faixa de horário fixa de um colaborador (ex.: 08:00–16:24). |
| Norma coletiva | Convenção (CCT) ou acordo coletivo (ACT) de trabalho. |
| CCT de referência | Convenção da construção civil carregada como predefinição (AC, RO, PB, RN). |

---

## 2. Regras normativas que o simulador precisa respeitar

### R1 — Calendário da transição 🟢
EC 141/2026, art. 6º: "I - 2 (dois) meses após a publicação desta Emenda Constitucional, a duração do trabalho normal não excederá a 42 (quarenta e duas) horas semanais; II - 1 (um) ano após o decurso do prazo de que trata o inciso I deste artigo, a duração do trabalho normal não excederá a 40 (quarenta) horas semanais." ([Planalto](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm))
Publicação em 16/10/2026 → **16/12/2026** (42 h e 2 repousos, art. 10, I) e **16/12/2027** (40 h).

### R2 — Limite diário de 8 h e a exceção das 8h24 🟢/🟡
CF, art. 7º, XIII (redação da EC 141): "duração do trabalho normal não superior a 8 (oito) horas diárias e 40 (quarenta) horas semanais, facultada a compensação de horários e a redução da jornada, mediante acordo ou convenção coletiva de trabalho". 🟢
42 h em 5 dias exige 8h24 por dia, acima das 8 h. A EC, art. 7º, permite que a norma coletiva amplie a jornada diária durante a fase de 42 h. 🟢
A liminar do STF de 12/11/2026 (ADIs 8041 e 8042) teria autorizado as 8h24 em 5 dias **sem** norma coletiva até 15/12/2027. 🟡 fonte secundária, decisão pendente de julgamento no Plenário.
**Consequência no simulador:** toda grade com 8h24 mostra o aviso "depende da liminar do STF ou de norma coletiva". Distribuição com algum dia acima de 8h24 exige norma coletiva.

### R3 — Dois dias de repouso 🟢
CF, art. 7º, XV: "repouso semanal remunerado de 2 (dois) dias, um dos quais preferencialmente aos domingos". Vigência em 16/12/2026.
§ 2º: norma coletiva pode, "excepcionalmente", fixar regime que assegure "na média, 2 (dois) dias de repouso semanal remunerado dentro do mês-calendário, garantido o gozo de pelo menos 1 (um) dos dias dentro do período máximo de 1 (uma) semana de trabalho".
**Consequência:** nenhuma linha da grade pode ter mais de 5 dias de trabalho na semana. O modelo 6x1 só aparece como alerta (depende de norma coletiva com média mensal).

### R4 — Irredutibilidade e valor da hora 🟢/🟡
EC 141, art. 2º: a redução se aplica aos contratos em vigor "sem qualquer redução salarial nominal, proporcional ou de qualquer outra espécie", inclusive dos pisos (parágrafo único). 🟢
Divisor 210 (42 h) e 200 (40 h), ressalvada norma mais favorável: Decreto 13.173/2026, segundo a [Agência Gov](https://agenciagov.ebc.com.br/noticias/202611/estamos-humanizanso-o-mundo-do-trabalho-diz-lula-ao-regulamentar-o-fim-da-escala-6x1). 🟡
**Consequência:** hora normal = salário mensal ÷ divisor. Para quem recebe por hora (horista), o valor da hora sobe na mesma proporção.

### R5 — Hora extra 🟢
CLT, art. 59, caput: horas extras "em número não excedente de duas". § 1º: "A remuneração da hora extra será, pelo menos, 50% (cinquenta por cento) superior à da hora normal." ([Planalto, CLT](https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm))
**Consequência:** o cenário "cobrir com horas extras" deve verificar se a reposição cabe em 2 h por dia. Se não couber, a opção aparece como inviável. Se couber mas for permanente, aparece o alerta de que a hora extra habitual para compensar a redução é juridicamente arriscada.

### R6 — Trabalho noturno 🟢
CLT, art. 73: acréscimo de "20 % (vinte por cento), pelo menos, sobre a hora diurna"; § 1º: "A hora do trabalho noturno será computada como de 52 minutos e 30 segundos"; § 2º: noturno é o trabalho "entre as 22 horas de um dia e as 5 horas do dia seguinte".
**Consequência:** turnos que cruzam a faixa de 22 h às 5 h recebem alerta.

### R7 — Descanso entre jornadas 🟢
CLT, art. 66: "Entre 2 (duas) jornadas de trabalho haverá um período mínimo de 11 (onze) horas consecutivas para descanso."
**Consequência:** turno fixo de até 13 h garante as 11 h. O simulador valida isso.

### R8 — Domingo 🟢/🟡
CLT, art. 67: o descanso semanal "deverá coincidir com o domingo, no todo ou em parte", salvo conveniência pública ou necessidade imperiosa do serviço. 🟢
Comércio: Lei 10.101/2000, art. 6º, parágrafo único, exige que o repouso coincida com o domingo "pelo menos uma vez no período máximo de três semanas". 🟡 A página oficial mostra mais de uma redação e não deixa claro qual está em vigor.
**Consequência:** quando a empresa abre aos domingos, o simulador oferece um rodízio de 3 semanas e conta quantos domingos livres cada pessoa tem.

### R9 — Remuneração do repouso e faltas 🟢
Lei 605/1949, art. 6º: "Não será devida a remuneração quando, sem motivo justificado, o empregado não tiver trabalhado durante toda a semana anterior, cumprindo integralmente o seu horário de trabalho."
**Consequência:** aparece apenas como texto informativo. O simulador não calcula faltas.

### R10 — Cláusulas coletivas incompatíveis 🟢
EC 141, art. 3º: após 2 meses, "ficarão sem efeito as cláusulas de convenções e acordos coletivos de trabalho sobre duração do trabalho e do repouso semanal remunerado incompatíveis".
Prazo de 90 dias para renegociar, contado de 16/12/2026 (liminar do STF): 🟡.

### R11 — Casos especiais 🟢
- Diploma de nível superior e remuneração de 2,5 vezes o teto do RGPS ou mais: fora do controle de jornada, mantidos os 2 repousos (EC, art. 8º).
- MEI, ME e EPP: regras gerais até eventual lei complementar (EC, art. 5º).
- Contratos com a Administração Pública: aditivo de reequilíbrio em até 1 ano da publicação, ou seja, até 16/10/2027 (EC, art. 9º). Redução para 180 dias pela liminar: 🟡.

### R12 — Jornada já de 40 h ou menos 🟢
EC, art. 4º: não há redução proporcional, mas valem os 2 dias de repouso.

---

## 3. Regras implícitas extraídas do legado e veredito

| # | Regra do legado | Veredito | Correção no simulador novo |
|---|---|---|---|
| L1 | Turnos de 8 h para dimensionar a cobertura, em qualquer fase | 🟡 Simplificação aceitável | Usar a jornada diária da fase escolhida (8h24 ou 8 h) |
| L2 | Capacidade de 5 turnos por pessoa | 🟢 Coerente com R3 | Manter |
| L3 | Divisor = jornada × 5 | 🟢 Coerente com R4 | Manter e mostrar o divisor usado |
| L4 | Cobrir a redução com horas extras sem limite | 🔴 Ignora R5 | Checar o limite de 2 h/dia e alertar sobre hora extra habitual |
| L5 | 8h24 apresentadas como regra | 🔴 Ignora a instabilidade de R2 | Aviso de dependência da liminar ou de norma coletiva |
| L6 | Grade de uma semana fixa | 🟡 Insuficiente quando abre aos domingos | Rodízio de 3 semanas (R8) |
| L7 | Sem alerta de trabalho noturno | 🔴 Ignora R6 | Alerta quando o turno cruza 22 h–5 h |
| L8 | Cronograma sem o prazo de 90 dias e sem 15/12/2027 | 🟡 | Incluir como marcos marcados "fonte secundária" |
| L9 | Formulário grava dados num serviço externo | Decisão de produto | Botão de WhatsApp com o resumo, sem armazenamento |
| L10 | Sem normas coletivas | Lacuna de produto | Predefinições da construção civil (seção 4) |

---

## 4. Predefinições da construção civil (CCTs lidas na íntegra)

> As convenções foram enviadas pelo usuário e lidas nesta sessão. As cláusulas de jornada de 44 h perdem efeito em 16/12/2026 (R10). Os demais valores continuam válidos até o fim de cada vigência.

| Campo | Acre | Rondônia (interior) | Paraíba (João Pessoa) | Rio Grande do Norte |
|---|---|---|---|---|
| Registro | AC000025/2026 | RO000134/2026 | PB000557/2025 | RN000053/2026 (termo aditivo) |
| Vigência | 01/04/2026 – 28/02/2027 | 01/05/2026 – 30/04/2027 | 01/01/2025 – 31/12/2026 | 01/10/2025 – 30/09/2027 |
| Adicional de hora extra | Não fixa → 50% (CLT, art. 59, § 1º) | 60% (seg. a sáb.) | 80% | 60% (seg. a sáb.); 120% (dom. e feriados) |
| Jornada na CCT | 44 h; opção 9 h seg.–qui. + 8 h sex. | 44 h de segunda a sexta | 44 h: 9 h ter.–qui.; 8 ou 9 h seg./sex. | 44 h de segunda a sábado (recomenda opção seg.–sex.) |
| 12x36 | Vigias e outros necessários | Agentes patrimoniais e de portaria (acordo individual) | Vigias noturnos | Autorizado |
| Banco de horas | Não regula | 12 meses; sáb. = 1,6 h; dom. = 2 h | Não regula | 180 dias; máx. 10 h/dia e 50 h/semana; saldo pago com 60% |
| Menor piso | R$ 1.735,00 (vigia) | R$ 1.820,00 (Grupo I) | R$ 1.624,22 (valores de 2025) 🔴 | R$ 1.645,66 (servente e vigia) |
| Piso do profissional qualificado | R$ 2.620,00 | R$ 2.274,00 (Grupo III) | R$ 2.177,53 (2025) 🔴 | R$ 1.949,15 |
| Mestre de obras | R$ 3.980,00 | R$ 3.247,00 | — | R$ 3.148,77 |

🔴 **Paraíba:** os pisos de 2026 seguem o índice do salário mínimo de 2026, que a convenção não traz em valor. O simulador mostra os valores de 2025 com aviso.

**Cláusulas que perdem efeito em 16/12/2026 (R10)**
- AC: cl. 18 (44 h) e cl. 19, § 4º (9 h seg.–qui. + 8 h sex.; 4 h extras a 100% por feriado no sábado compensado).
- RO: cl. 15 (44 h seg.–sex.); a equivalência de 1,6 h por hora de sábado precisa ser revista.
- PB: cl. 24 (distribuição de 9 h e 44 h).
- RN: cl. 21 (44 h seg.–sáb.) e a tabela de valores por hora calculada com divisor 220.

---

## 5. Lacunas 🔴 para validação humana

1. Situação atual da liminar do STF (referendo, revogação ou mérito).
2. Texto oficial do Decreto 13.173/2026 e da portaria do MTE: só foram lidos em fontes secundárias.
3. Pisos da Paraíba para 2026.
4. Número de WhatsApp do escritório.
