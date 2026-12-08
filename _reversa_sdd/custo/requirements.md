# Custo

> Gerado pelo Redator (Reversa) em 2026-12-08 · nível essencial · origem no legado: aba "custo" (`#pf-esc-p-custo`).

## Visão Geral
Compara, para as fases de 42 h e 40 h, o custo mensal de repor as horas perdidas com horas extras e o custo de contratar, sem reduzir salário.

## Responsabilidades
- Calcular a folha atual, o novo valor da hora e as horas perdidas por mês.
- Comparar horas extras e contratação e apontar o menor custo.
- Alertar sobre os limites e os riscos jurídicos das horas extras.

## Regras de Negócio
- Folha atual = n × salário × (1 + encargos). 🟢
- Redução por pessoa = máximo entre 0 e (jornada atual − alvo). Sem redução quando a jornada atual já é menor ou igual ao alvo (EC 141, art. 4º). 🟢
- Divisor = jornada × 5 (220, 210, 200). Hora atual = salário ÷ divisor atual; hora nova = salário ÷ divisor efetivo. Salário nominal não muda (EC 141, art. 2º). 🟢 / divisores 🟡 (decreto lido em fonte secundária)
- Horas perdidas por mês = n × redução × 5. 🟢
- Custo das horas extras = horas perdidas × hora nova × (1 + adicional) × (1 + encargos). 🟢
- Contratações = teto(n × redução ÷ jornada efetiva); custo = contratações × salário × (1 + encargos). 🟢
- Horas extras por dia = horas extras já praticadas por dia (campo opcional, padrão 0) + redução ÷ 5. Se a soma passar de 2 h, a opção é inviável (CLT, art. 59). 🟢 [Revisão: a redução sozinha nunca passa de 0,8 h/dia; o limite só é atingido somado às extras que a empresa já pratica]
- Hora extra usada de forma permanente para repor a redução recebe alerta de risco. 🟡
- O adicional pode vir de uma convenção da construção civil (unit `convencoes`). 🟢

## Requisitos Funcionais

| ID | Requisito | Prioridade | Critério de Aceite |
|----|-----------|-----------|-------------------|
| RF-01 | Calcular as duas fases com as fórmulas acima | Must | Oráculo do legado passa |
| RF-02 | Mostrar o divisor usado em cada fase | Must | Texto "divisor 210" e "divisor 200" |
| RF-03 | Checar o limite de 2 h extras por dia e alertar sobre a habitualidade | Must | Alerta presente quando há redução |
| RF-04 | Aceitar adicional e salário vindos da aba Construção civil | Should | Botão "usar no cálculo" preenche os campos |
| RF-05 | Gravar resumo para o WhatsApp | Must | Resumo com menor custo de cada fase |

## Requisitos Não Funcionais

| Tipo | Requisito inferido | Evidência | Confiança |
|------|--------------------|-----------|-----------|
| Validação | n de 1 a 10.000; salário > 0; 0 < jornada ≤ 44; adicional e encargos ≥ 0; extras já praticadas de 0 a 2 h | legado + revisão | 🟢 |
| Formato | Valores em R$ com 2 casas e percentuais com 1 casa | legado | 🟢 |

## Critérios de Aceitação

```gherkin
Dado n=40, salário 2.000, jornada 44, adicional 50%, encargos 70%
Quando calcular
Então folha atual = R$ 136.000,00
E na fase 42 h: 400 h/mês, hora 9,09 → 9,52, horas extras R$ 9.714,29, contratar 2 por R$ 6.800,00
E na fase 40 h: 800 h/mês, hora 9,09 → 10,00, horas extras R$ 20.400,00, contratar 4 por R$ 13.600,00

Dado jornada atual de 40 h
Quando calcular
Então as duas fases mostram "sem redução obrigatória"
```

## Prioridade (MoSCoW)

| Requisito | MoSCoW | Justificativa |
|-----------|--------|---------------|
| RF-01, RF-02, RF-03, RF-05 | Must | Núcleo e correção L4 |
| RF-04 | Should | Integração com as CCTs |

## Rastreabilidade de Código

| Arquivo | Função / Classe | Cobertura |
|---------|-----------------|-----------|
| `js/calculos.js` | `calcularCusto` | 🟢 |
| `js/app.js` | `renderCusto` | 🟢 |
