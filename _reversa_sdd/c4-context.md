# C4 — Contexto

> Gerado pelo Arquiteto (Reversa) em 2026-12-08.

```mermaid
flowchart LR
  cliente["👤 Cliente do escritório<br/>(empresário, RH, gestor de obra)"]
  sim["Simulador de Escala 5x2<br/>site estático · HTML, CSS e JS"]
  wa["WhatsApp<br/>(serviço externo)"]
  vercel["Vercel<br/>(hospedagem estática)"]
  adv["⚖️ Escritório<br/>henrique araujo advogado"]

  cliente -- "preenche cenários e lê resultados (HTTPS)" --> sim
  vercel -- "serve os arquivos" --> sim
  sim -- "abre link wa.me com o resumo (clique do cliente)" --> wa
  wa -- "mensagem" --> adv
```

O simulador não tem servidor próprio, banco de dados nem coleta de dados. A única saída de informação é o link do WhatsApp, que só é acionado pelo próprio cliente. 🟢
