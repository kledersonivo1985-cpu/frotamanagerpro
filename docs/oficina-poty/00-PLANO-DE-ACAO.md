# PLANO DE AÇÃO — OFICINA POTY

**Cliente:** Construtora Poty
**Elaboração:** K Soluções Comerciais
**Versão:** 1.0 | **Vigência:** revisão trimestral
**Escopo:** oficina central, frota rodoviária e linha amarela, equipe própria e apoio

---

## 0. Premissas do diagnóstico

Este plano assume o cenário típico encontrado na oficina hoje. Se algum item já estiver
resolvido, marque como concluído e siga para o próximo — não retrabalhe.

| # | Premissa | Consequência |
|---|---|---|
| P1 | Manutenção majoritariamente **corretiva** (quebra → conserto) | Custo alto, disponibilidade baixa, sem previsibilidade |
| P2 | **OS aberta e não fechada**, ou serviço feito sem OS | Não existe histórico confiável por equipamento |
| P3 | **PCM informal** — plano de preventiva na cabeça de uma pessoa | Preventiva perde para a urgência do dia |
| P4 | **Sem indicador** de disponibilidade, MTBF, MTTR ou backlog | Não se gerencia o que não se mede |
| P5 | Almoxarifado **sem controle de saída vinculado à OS** | Peça some, custo não chega no equipamento |
| P6 | Comportamento reativo: **quem grita mais alto é atendido primeiro** | Prioridade definida por pressão, não por criticidade |

> **Enquadramento:** os pontos P1–P6 são falha de **governança**, não falha técnica.
> A equipe sabe consertar. O que falta é rotina, registro e cobrança.

---

## 1. Objetivo

Transformar a oficina de **centro de conserto** em **centro de disponibilidade**:
o equipamento certo, funcionando, no dia em que a obra precisa dele.

## 2. Metas (90 dias)

| Indicador | Hoje (referência) | Meta 90 dias | Meta 180 dias |
|---|---|---|---|
| Disponibilidade física da frota | não medido | ≥ 88% | ≥ 92% |
| % de OS preventivas sobre o total | < 20% | ≥ 50% | ≥ 70% |
| Cumprimento do plano preventivo (PMP) | não medido | ≥ 80% | ≥ 90% |
| MTTR (tempo médio de reparo) | não medido | ≤ 8 h | ≤ 6 h |
| Backlog de OS abertas > 15 dias | desconhecido | ≤ 10 OS | ≤ 5 OS |
| Retrabalho (mesma falha em ≤ 30 dias) | não medido | ≤ 8% | ≤ 5% |
| OS com apontamento de peça e mão de obra | < 50% | 100% | 100% |
| Checklist diário do operador entregue | esporádico | ≥ 95% | ≥ 98% |

**Fórmulas oficiais (ABNT NBR 5462):**

```
MTBF = horas trabalhadas do equipamento / nº de falhas
MTTR = horas de parada em reparo / nº de reparos
Disponibilidade = MTBF / (MTBF + MTTR) × 100
PMP = OS preventivas executadas no prazo / OS preventivas programadas × 100
```

---

## 3. Estrutura e responsabilidades (RACI)

| Atividade | Encarregado Oficina | PCM | Engenharia | Mecânico | Auxiliar/Almox. | Operador |
|---|---|---|---|---|---|---|
| Checklist diário do equipamento | I | I | — | — | — | **R** |
| Abertura de OS | A | **R** | I | C | — | C |
| Programação semanal | C | **R** | C | I | I | I |
| Execução do serviço | **A** | I | C | **R** | C | — |
| Apontamento de horas e peças | A | C | — | **R** | **R** | — |
| Liberação/entrega do equipamento | **R** | I | C | C | — | C |
| Análise de falha crônica / FMEA | C | C | **R** | C | — | I |
| Compra e reposição de estoque | C | C | I | — | **R** | — |
| Indicadores e reunião semanal | C | **R** | A | I | I | I |
| Disciplina, EPI e 5S | **R** | I | I | C | C | C |

**R** = executa · **A** = aprova/responde · **C** = consultado · **I** = informado

### Quadro mínimo recomendado
- 1 Encarregado de Oficina (dono da rotina e da disciplina)
- 1 Analista/Auxiliar de PCM (dono da OS e do plano)
- 1 Engenharia/Consultoria técnica (pode ser part-time — dono da causa raiz)
- Mecânicos divididos por especialidade: **motor/linha amarela**, **elétrica/hidráulica**, **borracharia/lubrificação**
- 1 Auxiliar de almoxarifado (dono da peça)

---

## 4. Fluxo mestre da oficina

```
[1] DEMANDA
    ├─ Checklist do operador (defeito apontado)
    ├─ Plano preventivo (PCM dispara por hora/km)
    └─ Parada em campo (emergência)
              ↓
[2] ABERTURA DE OS (PCM) — nº, equipamento, horímetro/hodômetro, tipo, prioridade
              ↓
[3] TRIAGEM (Encarregado + PCM) — diagnóstico rápido, peça disponível? Sim/Não
              ↓                                  ↓ Não
[4] PROGRAMAÇÃO                          [4b] AGUARDANDO PEÇA
    (data, mecânico, tempo previsto)          (status visível no quadro)
              ↓
[5] EXECUÇÃO (Mecânico) — apontar início, peças usadas, horas, fim
              ↓
[6] INSPEÇÃO DE QUALIDADE (Encarregado) — teste funcional antes de liberar
              ↓
[7] LIBERAÇÃO — assinatura do operador, equipamento sai testado e limpo
              ↓
[8] FECHAMENTO DA OS (PCM) — custo consolidado, causa registrada
              ↓
[9] ANÁLISE (Engenharia) — falha repetida? entra no FMEA e vira preventiva
```

**Regra inegociável:** *sem OS não entra serviço na oficina.* Emergência abre OS retroativa
no mesmo turno — nunca no dia seguinte.

---

## 5. Rotina fixa

### Diária
| Horário | O quê | Quem |
|---|---|---|
| 06:50 | **DDS** (Diálogo Diário de Segurança) — 10 min, tema do dia, presença assinada | Encarregado |
| 07:00 | Distribuição de OS do dia, cada mecânico sai com serviço definido | PCM + Encarregado |
| 07:10 | Conferência de checklists dos operadores; defeitos viram OS na hora | PCM |
| Durante | Apontamento de início/fim de cada serviço | Mecânico |
| 16:30 | **Fechamento do dia**: OS concluídas, pendências, equipamentos parados | Encarregado + PCM |
| 16:45 | 5S da bancada e do pátio — ferramenta guardada, óleo recolhido | Todos |

### Semanal
- **Segunda 07:30 — Reunião de programação (30 min):** carga de trabalho da semana, preventivas programadas, peças a chegar.
- **Sexta 15:00 — Reunião de indicadores (30 min):** disponibilidade, backlog, PMP, top 3 equipamentos problemáticos.
- Inspeção semanal de EPI, extintores, iluminação e pontos de vazamento no pátio.

### Mensal
- Fechamento de custo por equipamento (peça + mão de obra + terceiro).
- Revisão do plano preventivo com base no horímetro real.
- Reunião de engenharia: FMEA dos equipamentos com maior RPN e decisão **reformar × substituir**.
- Inventário rotativo do almoxarifado (curva ABC — 100% dos itens A).

---

## 6. Procedimentos por função

| Documento | Público |
|---|---|
| [`01-POP-MECANICO.md`](01-POP-MECANICO.md) | Mecânicos, eletricistas, borracheiros, lubrificadores |
| [`02-POP-PCM.md`](02-POP-PCM.md) | Planejamento e Controle de Manutenção |
| [`03-POP-ENGENHARIA.md`](03-POP-ENGENHARIA.md) | Engenharia / consultoria técnica |
| [`04-POP-AUXILIAR-ALMOXARIFADO.md`](04-POP-AUXILIAR-ALMOXARIFADO.md) | Auxiliares e almoxarifado |
| [`05-CODIGO-CONDUTA.md`](05-CODIGO-CONDUTA.md) | Toda a equipe |
| [`06-INDICADORES.md`](06-INDICADORES.md) | Encarregado, PCM, direção |
| [`07-CHECKLISTS.md`](07-CHECKLISTS.md) | Formulários de campo |
| [`08-CRONOGRAMA-90-DIAS.md`](08-CRONOGRAMA-90-DIAS.md) | Implantação |
| [`09-POP-ADMINISTRATIVO.md`](09-POP-ADMINISTRATIVO.md) | Administrativo da oficina |

---

## 7. Classificação de prioridade das OS

Prioridade é definida pelo **PCM com o Encarregado**, nunca por pressão de terceiros.

| Cód. | Prioridade | Critério | Prazo de atendimento |
|---|---|---|---|
| **P1** | Emergência | Risco à vida, risco ambiental ou equipamento parado em frente crítica | Imediato |
| **P2** | Urgente | Equipamento parado, sem reserva disponível | ≤ 24 h |
| **P3** | Programada | Preventiva no horímetro, ou corretiva com equipamento operando | Na semana |
| **P4** | Oportunidade | Executar na próxima parada do equipamento | ≤ 30 dias |

Toda OS P1 gera **relatório de ocorrência** e entra automaticamente na análise de causa raiz.

---

## 8. Riscos do plano e contramedida

| Risco | Sinal de alerta | Contramedida |
|---|---|---|
| Preventiva ser canceladas pela produção | PMP < 70% dois meses seguidos | Escalar à direção com custo da corretiva evitada |
| Mecânico não apontar horas | OS fechada sem mão de obra | Apontamento é condição para fechamento; sem apontamento a OS não fecha |
| Falta de peça travar a oficina | Backlog "aguardando peça" > 20% | Estoque mínimo dos itens curva A + contrato com 2 fornecedores |
| Voltar ao "quem grita mais" | OS P1 acima de 20% do total | Auditoria mensal de classificação de prioridade |
| Plano virar papel de gaveta | Reunião semanal cancelada 2× | Reunião é obrigatória; ata de 5 linhas publicada no quadro |

---

## 9. Regras de ouro da Oficina Poty

1. **Sem OS não tem serviço.**
2. **Sem checklist o equipamento não sai do pátio.**
3. **Sem EPI não entra na área.**
4. **Peça só sai do almoxarifado vinculada a uma OS.**
5. **Equipamento só é liberado depois de testado.**
6. **Toda falha repetida vira análise de causa raiz.**
7. **Ferramenta usada é ferramenta guardada.**
8. **Preventiva programada não se cancela — se reprograma com registro.**
