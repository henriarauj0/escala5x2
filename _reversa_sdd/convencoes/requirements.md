# Convenções da Construção Civil

> Gerado pelo Redator (Reversa) em 2026-12-08 · nível essencial · unit nova (não existe no legado; correção L10). Fonte: CCTs enviadas pelo usuário e lidas na íntegra.

## Visão Geral
Oferece predefinições das convenções coletivas da construção civil de AC, RO, PB e RN: adicional de hora extra, pisos, vigência e cláusulas de jornada que perdem efeito em 16/12/2026.

## Responsabilidades
- Exibir os dados de cada convenção com registro e vigência.
- Recalcular o valor da hora dos pisos com os divisores 220, 210 e 200.
- Pré-preencher a aba Custo com o piso escolhido e o adicional da convenção.
- Listar as cláusulas incompatíveis com a EC 141 (art. 3º).

## Regras de Negócio
- AC (AC000025/2026, 01/04/2026 a 28/02/2027): convenção não fixa adicional → 50% (CLT, art. 59, § 1º). 🟢
- RO (RO000134/2026, 01/05/2026 a 30/04/2027): 60%; banco de horas de 12 meses. 🟢
- PB (PB000557/2025, até 31/12/2026): 80%; pisos de 2026 = pisos de 2025 × índice do salário mínimo de 2026 (R$ 1.518,00 → R$ 1.621,00, Decreto 12.797/2025, +6,79%), conforme a cláusula 3ª, parágrafo único. 🟡 [Revisão: era 🔴; o valor é cálculo do simulador, não consta da convenção]
- RN (RN000053/2026, 01/10/2025 a 30/09/2027): 60% de segunda a sábado e 120% aos domingos e feriados; banco de 180 dias. 🟢
- Piso mensal não pode ser reduzido (EC 141, art. 2º, parágrafo único); só o valor da hora sobe. 🟢
- Convenção fora da vigência na data de hoje recebe o aviso "vigência encerrada". 🟢

## Requisitos Funcionais

| ID | Requisito | Prioridade | Critério de Aceite |
|----|-----------|-----------|-------------------|
| RF-01 | Seletor de UF com os 4 estados | Must | Trocar UF troca o cartão |
| RF-02 | Tabela de pisos com hora a 220, 210 e 200 | Must | R$ 2.620,00 → 11,91 / 12,48 / 13,10 |
| RF-03 | Cláusulas que perdem efeito | Must | Lista por UF |
| RF-04 | Botão "usar no cálculo de custo" | Should | Preenche salário e adicional e abre a aba Custo |
| RF-05 | Aviso de vigência e de valores de 2025 (PB) | Must | Avisos visíveis |

## Critérios de Aceitação

```gherkin
Dado a UF Acre e o piso do profissional qualificado
Quando escolher "usar no cálculo de custo"
Então a aba Custo recebe salário 2.620,00 e adicional 50

Dado a UF Paraíba
Quando abrir o cartão
Então aparece o aviso de que os pisos de 2026 foram calculados pelo índice do salário mínimo
```

## Prioridade (MoSCoW)

| Requisito | MoSCoW | Justificativa |
|-----------|--------|---------------|
| RF-01, RF-02, RF-03, RF-05 | Must | Diferencial pedido |
| RF-04 | Should | Integração |

## Rastreabilidade de Código

| Arquivo | Função / Classe | Cobertura |
|---------|-----------------|-----------|
| `js/convencoes.js` | `CONVENCOES`, `vigenteEm`, `horaPorDivisor` | 🟢 |
| `js/app.js` | `renderConvencao` | 🟢 |
