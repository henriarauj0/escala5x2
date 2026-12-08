# Conteúdo e Avisos

> Gerado pelo Redator (Reversa) em 2026-12-08 · nível essencial · origem no legado: seções "o que muda", linha do tempo e perguntas frequentes. Texto reescrito do zero.

## Visão Geral
Textos de orientação que explicam a EC 141/2026, a escala 5x2 e os limites do simulador.

## Responsabilidades
- Apresentar o que muda, com as datas e as normas.
- Responder perguntas frequentes, incluindo as da construção civil.
- Exibir o aviso de que a simulação é estimativa e não substitui consulta.

## Regras de Negócio
- Toda norma citada traz o dispositivo e o link oficial. 🟢
- Informação de fonte secundária é marcada como tal. 🟢
- Data da última revisão jurídica visível no rodapé (`CONFIG.revisao`). 🟢
- Linguagem sóbria, sem promessa de resultado (publicidade da advocacia). 🟡

## Requisitos Funcionais

| ID | Requisito | Prioridade | Critério de Aceite |
|----|-----------|-----------|-------------------|
| RF-01 | Seção "O que muda" | Must | Cita arts. 2º, 3º, 4º, 6º e 7º da EC |
| RF-02 | Perguntas frequentes em `<details>` | Must | Navegáveis por teclado |
| RF-03 | Aviso legal em cada resultado e no rodapé | Must | Visível |
| RF-04 | Marca do escritório nos SVGs enviados | Must | Logo no topo e no rodapé |

## Critérios de Aceitação

```gherkin
Dado a página carregada
Quando o usuário chegar ao rodapé
Então vê a marca, a data de revisão e o aviso de simulação educativa
```

## Prioridade (MoSCoW)

| Requisito | MoSCoW | Justificativa |
|-----------|--------|---------------|
| RF-01 a RF-04 | Must | Contexto jurídico obrigatório |

## Rastreabilidade de Código

| Arquivo | Função / Classe | Cobertura |
|---------|-----------------|-----------|
| `index.html` | seções `#o-que-muda`, `#perguntas`, rodapé | 🟢 |
