# Análise de código — Simulador de Escala 5x2 (legado)

> Gerado pelo Arqueólogo (Reversa) em 2026-12-08 · nível **essencial** (dicionário de dados e fluxos em texto neste arquivo).
> Fonte: scripts embutidos na página https://www.palazzi.com.br/simulador-de-escala-5x2/ (captura de 08/12/2026).
> As fórmulas abaixo foram reescritas em notação própria. O código de terceiros não foi copiado.

Escala: 🟢 CONFIRMADO · 🟡 INFERIDO · 🔴 LACUNA

---

## 0. Utilitários transversais

| Função (descrição) | Comportamento | Confiança |
|---|---|---|
| Leitura numérica | Aceita formato brasileiro: `1.234,56` → 1234.56; `1.234` (milhar sem vírgula) → 1234; vazio → 0; texto inválido → `NaN` | 🟢 |
| Formatação monetária | `R$ 1.234,56` (2 casas, ponto de milhar, vírgula decimal) | 🟢 |
| Percentual | 1 casa decimal com vírgula: `4,8%` | 🟢 |
| Escape de HTML | Troca `& < > "` antes de inserir nomes digitados na grade | 🟢 |
| Campo CSV seguro | Aspas duplas em todo campo; aspas internas duplicadas; prefixa `'` se o texto começar com `= + - @` (evita fórmula no Excel) | 🟢 |
| Hora em minutos | `"HH:MM"` → minutos; formatação inversa normaliza para 0–1439 | 🟢 |
| Diagnóstico global | Cada ferramenta grava um texto-resumo em `window.pfEscDiag.<ferramenta>`, enviado junto com o formulário de contato | 🟢 |

---

## 1. Módulo `cobertura`

**Entradas:** `n` (funcionários CLT, inteiro de 1 a 500), `pico` (pessoas simultâneas no pico, inteiro de 1 a 500), `dias` (1 a 7), `abre`, `fecha` (HH:MM), `escalaAtual` ∈ {6x1, 5x2, 12x36, turnos, nsei}, `tipoNegocio` (só entra no texto do diagnóstico). 🟢

**Algoritmo** 🟢
```
duração = fecha − abre (em minutos; se ≤ 0, soma 1440 → atravessa a meia-noite)
horasDia = duração / 60
turnosPorDia = max(1, teto(horasDia / 8))
turnosNecessários = pico × dias × turnosPorDia       (turnos de 8 h por semana)
capacidade5x2 = n × 5 ; capacidade6x1 = n × 6
diferença = capacidade5x2 − turnosNecessários
contratações = diferença < 0 ? teto(−diferença / 5) : 0
nível = diferença < 0 → "Alto"
        diferença / turnosNecessários < 0,15 → "Moderado"
        senão → "Baixo"
```

**Alertas condicionais** 🟢: pico maior que a equipe; funcionamento nos 7 dias (rodízio de folgas); horário maior que 8 h (turnos sobrepostos); escala atual 12x36 (média mensal, decreto); já 5x2 (impacto vem da redução de horas); "não sei" (mapear antes).

**Navegação** 🟢: o resultado oferece ir para "custo" ou para o "organizador", levando `n` para o organizador.

**Fragilidades observadas**
- Usa turnos de 8 h mesmo na fase de 42 h, quando o turno-padrão é de 8h24. 🟢
- Considera o pico durante todo o horário de funcionamento, o que superestima a necessidade. 🟡 (o próprio legado avisa que é simplificação)
- Não considera férias, faltas, afastamentos nem intervalo para refeição. 🟢

---

## 2. Módulo `custo`

**Entradas:** `n` (1 a 10.000), `sal` (> 0), `atual` (0 < atual ≤ 44, padrão 44), `ext` (% de hora extra, ≥ 0, padrão 50), `enc` (% de encargos, ≥ 0, padrão 70). 🟢

**Algoritmo** 🟢
```
folhaAtual = n × sal × (1 + enc/100)
para cada fase alvo ∈ {42, 40}:
  r = max(0, atual − alvo)                       (horas semanais a reduzir por pessoa)
  se r = 0 → "sem redução obrigatória nesta fase"
  efetivo = min(atual, alvo)
  horaAtual = sal / (atual × 5)                  (divisor = jornada × 5: 220, 210, 200)
  horaNova  = sal / (efetivo × 5)
  aumentoHora = horaNova / horaAtual − 1
  horasMês = n × r × 5
  capacidadePerdida% = r / atual × 100
  custoHorasExtras = horasMês × horaNova × (1 + ext/100) × (1 + enc/100)
  contratar = teto(n × r / efetivo)
  custoContratar = contratar × sal × (1 + enc/100)
  menorCusto = min(custoHorasExtras, custoContratar) ; anual = menorCusto × 12
```

**Exemplo de referência (oráculo para testes)** 🟢 calculado com as fórmulas acima
`n=40, sal=2.000, atual=44, ext=50, enc=70`
- Folha atual: R$ 136.000,00
- Fase 42 h: capacidade perdida 4,5% (400 h/mês); hora R$ 9,09 → R$ 9,52 (+4,8%); horas extras R$ 9.714,29/mês; contratar 2 = R$ 6.800,00/mês (menor custo); anual R$ 81.600,00
- Fase 40 h: capacidade perdida 9,1% (800 h/mês); hora R$ 9,09 → R$ 10,00 (+10,0%); horas extras R$ 20.400,00/mês; contratar 4 = R$ 13.600,00/mês (menor custo); anual R$ 163.200,00

**Fragilidades observadas**
- Cobrir com horas extras toda a redução pressupõe até 2 h extras por dia, o que precisa respeitar o limite legal de horas extras diárias. O legado não checa esse limite. 🟢
- Hora extra habitual para repor a jornada reduzida tende a ser questionada como fraude à redução. O legado mostra essa opção sem alerta. 🟡
- Contratação sem custo de admissão, treinamento ou exames. O legado avisa em nota. 🟢

---

## 3. Módulo `organizador`

**Entradas:** `n` (1 a 500), nomes (opcional, um por linha), modo ∈ {dia, turnos}, `abre`, `fecha`, `jornadaDiária` ∈ {8, 8.4}, e para cada dia da semana (Seg…Dom): aberto (sim/não) e cobertura mínima (inteiro de 0 a 500). Padrão: Seg–Sáb abertos com 3 pessoas; domingo fechado (2). 🟢

**Algoritmo de montagem (por grupo)** 🟢
```
diasTrab = min(5, nº de dias abertos)
para cada colaborador i:
  ordena os dias abertos pela falta de cobertura (maior falta primeiro);
  empate: rodízio pelo índice do colaborador ((dia + i) mod 7)
  marca os diasTrab primeiros como "Trabalho" e incrementa a cobertura
```
**Tamanho mínimo do grupo** 🟢: aumenta o grupo de 1 em 1 até cobrir todos os dias (limite 500).

**Verificação de otimalidade (teste desta sessão)** 🟢: em 19.994 cenários aleatórios, o tamanho encontrado foi sempre igual ao limite inferior teórico `max(maior mínimo diário, teto(soma dos mínimos / diasTrab))`. O algoritmo é ótimo na prática para cobertura por dia.

**Modo por turnos** 🟢
```
L = horas de funcionamento ; S = jornada diária (8 ou 8,4)
se L ≤ S → 1 turno (abre–fecha)
senão nt = teto(L/S) turnos de S horas, com inícios espaçados igualmente
      entre "abre" e "fecha − S" (turnos sobrepostos)
cada turno é um grupo independente com o mesmo tamanho mínimo G
total necessário = G × nº de turnos
```
Sobra de pessoas (quando `n` é maior que o necessário) é distribuída em rodízio entre os grupos. Faltando pessoas, a grade inclui "Novo colaborador k". 🟢

**Saídas** 🟢: grade T/F/— por pessoa, linha de cobertura por grupo (verde se atinge o mínimo), linha do mínimo, contagem de quem folga no domingo, aviso de contratação ou de suficiência, exportação CSV (`escala-5x2.csv`, separador `;`, com BOM).

**Fragilidades observadas**
- Grade de uma única semana fixa. Não gera rodízio de domingos. 🟢
- Turnos que passam das 22 h não recebem alerta de adicional noturno nem de hora noturna reduzida. 🟢
- Não considera intervalo para refeição. O legado avisa. 🟢
- O descanso de 11 h entre jornadas fica garantido de forma implícita, porque o turno é fixo e tem no máximo 8h24. 🟡

---

## 4. Módulo `cronograma`

**Entrada:** data de publicação (padrão 16/10/2026). 🟢

**Algoritmo** 🟢
```
somarMeses(d, m): mesmo dia no mês alvo, limitado ao último dia do mês
marcos = [
  publicação,
  publicação + 2 meses   → 5x2 e 42 h; cláusulas coletivas incompatíveis perdem efeito,
  publicação + 12 meses  → prazo de aditivos com a Administração Pública,
  (publicação + 2 meses) + 12 meses → 40 h
]
ordena por data; status = "Já ocorreu" | "Falta 1 dia" | "Faltam N dias" (em relação a hoje)
```
Com a data padrão: 16/10/2026, 16/12/2026, 16/10/2027 e 16/12/2027. 🟢

**Fragilidades observadas**
- Não inclui o prazo de 90 dias para renegociar normas coletivas, contado de 16/12/2026, que vem da liminar do STF (fonte secundária). 🟡
- Não inclui 15/12/2027, data-limite da permissão provisória de 8h24 sem norma coletiva. 🟡

---

## 5. Módulo `contato`

🟢 Formulário com nome, telefone, e-mail, empresa, mensagem, caixa LGPD obrigatória, campo oculto anti-robô e opção de anexar o diagnóstico. Envia JSON a um serviço externo de formulários e dispara eventos de conversão. Validações: campos obrigatórios, e-mail com `@` e ponto, telefone com ao menos 10 dígitos.

**Decisão para o simulador novo:** substituir por botão de WhatsApp (`https://wa.me/<número>?text=<resumo>`), sem coleta nem armazenamento de dados. 🟢 (decisão do usuário)

---

## 6. Módulo `conteudo`

🟢 Textos estáticos: 8 pontos de adequação, linha do tempo 44 h → 42 h → 40 h, 5 perguntas frequentes, avisos de "simulação educativa". No simulador novo, o conteúdo será **reescrito** e ampliado com as regras da construção civil.

---

## 7. Resumo de dados (essencial)

| Entidade | Campos principais | Origem |
|---|---|---|
| CenarioCobertura | tipoNegocio, dias, abre, fecha, n, pico, escalaAtual | formulário 1 |
| ResultadoCobertura | turnosNecessarios, capacidade5x2, capacidade6x1, diferenca, contratacoes, nivel, alertas[] | cálculo |
| CenarioCusto | n, salario, jornadaAtual, adicionalExtra, encargos | formulário 2 |
| ResultadoFase | alvo, reducao, horaAtual, horaNova, horasMes, capacidadePerdida, custoExtras, contratar, custoContratar, melhor | cálculo |
| CenarioEscala | n, nomes[], modo, abre, fecha, jornadaDiaria, dias[7]{aberto, minimo} | formulário 3 |
| Escala | linhas[]{nome, turno, trabalho[7]}, cobertura[grupo][7], extra, domingosLivres | cálculo |
| Marco | data, titulo, texto, status | cálculo |
| Diagnostico | cobertura, custo, escala, prazos (textos) | todas as ferramentas |
