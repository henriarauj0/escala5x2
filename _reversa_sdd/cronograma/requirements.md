# Cronograma

> Gerado pelo Redator (Reversa) em 2026-12-08 · nível essencial · origem no legado: aba "prazos" (`#pf-esc-p-prazos`).

## Visão Geral
Mostra as datas da transição da EC 141/2026 e quantos dias faltam para cada uma.

## Responsabilidades
- Calcular os marcos a partir da publicação (16/10/2026).
- Indicar a situação de cada marco em relação à data de hoje.
- Distinguir marcos da Constituição de marcos de fonte secundária.

## Regras de Negócio
- Publicação: 16/10/2026. 🟢
- 16/12/2026: 42 h, 2 dias de repouso e perda de efeito das cláusulas coletivas incompatíveis (EC, arts. 3º, 6º, I, e 10). 🟢
- Cerca de 16/03/2027: fim dos 90 dias para renegociar normas coletivas, contados de 16/12/2026 (liminar do STF). 🟡
- 16/10/2027: prazo para aditivos com a Administração Pública (EC, art. 9º). 🟢 O texto informa que a liminar teria encurtado esse prazo, sem fixar data, porque o termo inicial não foi confirmado. 🟡 [Revisão]
- 15/12/2027: fim da permissão provisória de 8h24 sem norma coletiva (liminar do STF). 🟡
- 16/12/2027: 40 h semanais (EC, art. 6º, II). 🟢
- Somar meses mantém o dia, limitado ao último dia do mês. 🟢
- Situação: "Já ocorreu", "Hoje", "Falta 1 dia" ou "Faltam N dias". 🟢

## Requisitos Funcionais

| ID | Requisito | Prioridade | Critério de Aceite |
|----|-----------|-----------|-------------------|
| RF-01 | Listar os 6 marcos em ordem | Must | Datas acima |
| RF-02 | Selo "fonte secundária" nos marcos da liminar | Must | Marcos 🟡 têm o selo |
| RF-03 | Contagem regressiva | Must | Em 08/12/2026, faltam 8 dias para 16/12/2026 |
| RF-04 | Resumo para o WhatsApp | Should | Próximo marco no resumo |

## Critérios de Aceitação

```gherkin
Dado hoje = 08/12/2026
Quando abrir a aba Prazos
Então 16/10/2026 aparece como "Já ocorreu" e 16/12/2026 como "Faltam 8 dias"

Dado 31/01/2027
Quando somar 1 mês
Então o resultado é 28/02/2027
```

## Prioridade (MoSCoW)

| Requisito | MoSCoW | Justificativa |
|-----------|--------|---------------|
| RF-01, RF-02, RF-03 | Must | Correção L8 |
| RF-04 | Should | Contato |

## Rastreabilidade de Código

| Arquivo | Função / Classe | Cobertura |
|---------|-----------------|-----------|
| `js/calculos.js` | `somarMeses`, `somarDias`, `gerarMarcos`, `situacaoMarco` | 🟢 |
