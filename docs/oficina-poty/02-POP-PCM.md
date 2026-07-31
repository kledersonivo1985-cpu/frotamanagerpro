# POP-02 — PCM (PLANEJAMENTO E CONTROLE DE MANUTENÇÃO)

**Oficina Poty** · Procedimento Operacional Padrão · v1.0

O PCM é o **dono da OS e do plano preventivo**. Não executa serviço: planeja, programa, controla e mede.

---

## 1. Rotina diária

| Horário | Atividade |
|---|---|
| 06:50 | Presença no DDS |
| 07:00 | Entregar as OS do dia ao Encarregado, já com mecânico sugerido e tempo previsto |
| 07:10 | Receber e conferir os **checklists dos operadores**; todo defeito apontado vira OS no mesmo dia |
| 09:00 | Atualizar status das OS em andamento (executando / aguardando peça / aguardando terceiro) |
| 11:00 | Rodar alerta de preventivas: equipamentos que atingem o horímetro/km nos próximos 7 dias |
| 14:00 | Cobrar fornecedor das peças pendentes; atualizar previsão de chegada nas OS travadas |
| 16:30 | Fechar OS concluídas do dia (custo, causa, horas) e atualizar o **quadro de gestão à vista** |

## 2. Abertura de OS — campos obrigatórios

Nenhuma OS entra em execução sem estes campos preenchidos:

```
Nº da OS ................ sequencial, sem reaproveitar número
Equipamento ............. prefixo/placa + modelo
Horímetro / Hodômetro ... leitura no momento da abertura (obrigatório)
Data e hora de abertura
Origem .................. checklist operador | plano preventivo | parada em campo | inspeção
Tipo .................... PREVENTIVA | CORRETIVA | PREDITIVA | MELHORIA
Prioridade .............. P1 emergência | P2 urgente | P3 programada | P4 oportunidade
Descrição do defeito .... nas palavras de quem relatou
Solicitante
```

**Fechamento** exige: serviço executado, causa da falha, peças aplicadas (com valor),
horas de mão de obra por mecânico, horímetro de saída, data/hora de liberação.

> OS sem apontamento de mão de obra **não fecha**. Sem isso não existe MTTR nem custo real.

## 3. Plano preventivo

1. Cadastrar, por família de equipamento, os planos do fabricante:
   - Caminhões: por **km** (troca de óleo, filtros, revisão de freio, suspensão).
   - Linha amarela e geradores: por **hora de horímetro** (250 h / 500 h / 1000 h / 2000 h).
   - Itens por **calendário**: extintor, ARLA, bateria, análise de óleo, licenciamento.
2. Coletar horímetro/hodômetro **semanalmente** de toda a frota (fonte: operador, apontador ou telemetria).
3. Disparar a OS preventiva com **antecedência de 10% do intervalo** (ex.: plano de 250 h → abre em 225 h).
4. Programar preventivas para dias de menor demanda da obra, negociando com o encarregado da frente de serviço.
5. **Cancelamento de preventiva não existe** — existe reprogramação com data nova, motivo e aprovação do
   encarregado da obra. Reprogramação acima de 20% do intervalo vira alerta à direção.

## 4. Programação semanal

Toda sexta, montar a semana seguinte:

| Entrada | Fonte |
|---|---|
| Preventivas que vencem na semana | Plano por hora/km |
| Corretivas P2/P3 em backlog | Carteira de OS abertas |
| OS aguardando peça com chegada confirmada | Almoxarifado |
| Serviços de terceiros agendados | Contratos (retífica, injeção, borracharia externa) |

Capacidade = (nº de mecânicos × horas úteis) × 0,75 (fator de perda real).
**Não programar mais do que a capacidade** — programação irreal destrói a credibilidade do PCM.

## 5. Controle de backlog

Backlog = todas as OS abertas ainda não concluídas.

| Faixa | Ação |
|---|---|
| OS aberta > 7 dias | Justificar status na reunião semanal |
| OS aberta > 15 dias | Entra no relatório de pendências para a direção |
| OS aberta > 30 dias | Decisão formal: executar, terceirizar ou cancelar com justificativa |

Classificar sempre o motivo da espera: **mão de obra**, **peça**, **decisão gerencial** ou **equipamento em operação**.

## 6. Indicadores — apuração e publicação

Publicar toda sexta no quadro de gestão à vista e enviar à direção mensalmente:

- Disponibilidade por equipamento e da frota.
- MTBF e MTTR por família.
- % preventiva × corretiva.
- PMP (cumprimento do plano preventivo).
- Backlog por faixa de idade.
- Custo de manutenção por equipamento (R$/km ou R$/h).
- Top 5 equipamentos que mais consumiram no mês.

## 7. Interface com o FrotaManager Pro

| Dado | Origem | Destino |
|---|---|---|
| Cadastro de equipamento e plano | PCM | Sistema |
| Leitura de horímetro/hodômetro | Operador / telemetria | Sistema |
| OS (abertura, status, fechamento) | PCM | Sistema |
| Requisição de peça | Almoxarifado | Sistema (vinculada à OS) |
| Abastecimento | Posto / comboio | Sistema (com hodômetro) |
| Indicadores | Sistema | Quadro + relatório mensal |

**Regra de qualidade de dado:** abastecimento sem hodômetro, OS sem horímetro e requisição sem OS
são tratados como **anomalia** e corrigidos na mesma semana.

## 8. O que o PCM nunca faz

- Abrir OS depois do serviço executado como rotina (só em emergência, no mesmo turno).
- Aceitar checklist em branco ou assinado sem preenchimento.
- Programar preventiva sem confirmar peça em estoque.
- Fechar OS sem causa da falha registrada.
- Alterar prioridade por pressão verbal sem registro de quem pediu e por quê.
