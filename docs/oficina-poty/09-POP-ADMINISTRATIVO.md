# POP-09 — ADMINISTRATIVO DA OFICINA

**Oficina Poty** · Procedimento Operacional Padrão · v1.0

O Administrativo é o **dono do papel, do prazo e do número**: garante que toda OS vira
documento, todo custo vira lançamento, toda compra vira registro rastreável — sem isso
o PCM mede errado e a direção decide no escuro.

---

## 1. Escopo

- Documentação e arquivo de OS, checklists e formulários (F-01 a F-07).
- Requisição de compra formal (peça, serviço de terceiro, insumo) e acompanhamento de prazo.
- Fechamento administrativo de custo por equipamento (consolidação, não apuração técnica).
- Apoio a contratos com fornecedores/terceiros (retífica, injeção, borracharia externa).
- Controle de ponto/frequência da equipe da oficina e escala de DDS.
- Faturamento e prestação de contas à direção/cliente (quando aplicável).
- Arquivo físico e digital com prazo de guarda.

**Fora do escopo:** diagnóstico técnico, prioridade de OS, decisão de reformar × substituir
— isso é do Encarregado, PCM e Engenharia. O Administrativo registra e cobra prazo, não decide técnica.

### 1.1 Papéis administrativos (referência SEST/SENAT — *Como Gerenciar Oficinas Mecânicas*)

Na Oficina Poty as funções abaixo podem estar concentradas em uma única pessoa
(Administrativo), mas os papéis são distintos e devem ser reconhecíveis na rotina:

| Papel | Responsabilidade principal |
|---|---|
| **Caixa** | Recebe pagamentos (dinheiro, cartão, boleto), confere forma de pagamento antes de dar baixa. |
| **Secretária/Recepção administrativa** | Atende telefone e fornecedores, agenda, encaminha correspondência e cobranças. |
| **Almoxarife** (interface com o Administrativo) | Garante peça disponível sem excesso de estoque; toda saída de peça é vinculada a uma OS — o Administrativo audita esse vínculo no fechamento de custo. |

> Não confundir com o PCM (dono da OS e do plano preventivo) nem com o Encarregado
> (dono da rotina técnica) — ver `02-POP-PCM.md` e `00-PLANO-DE-ACAO.md`.

---

## 2. Planejamento de tempo (rotina)

### Diária

| Horário | Atividade | Saída |
|---|---|---|
| 07:00 | Receber do PCM as OS abertas no dia anterior (físico ou sistema) | Lote do dia protocolado |
| 07:15 | Conferir se OS fechadas ontem têm todos os campos obrigatórios (peça, hora, causa) | Lista de pendências devolvida ao PCM |
| 09:00 | Lançar requisições de compra pendentes (peça sem estoque, serviço de terceiro) | Pedido de compra emitido |
| 10:30 | Cobrar fornecedor com prazo vencido ou vencendo em 48 h | Atualização de previsão de chegada |
| 13:30 | Digitalizar/arquivar formulários do dia anterior (checklist, DDS, quase-acidente) | Arquivo do dia fechado |
| 15:00 | Consolidar custo das OS fechadas no dia (peça + mão de obra + terceiro) | Planilha/sistema atualizado |
| 16:45 | Repassar ao PCM o resumo do dia: OS pendente de documento, compra parada, contrato vencendo | Pauta para o fechamento do dia |

### Semanal

- **Segunda 08:00** — receber a programação da semana (PCM) e abrir pasta/lote da semana.
- **Quarta** — revisão de requisições em aberto > 3 dias sem resposta do fornecedor; escalar.
- **Sexta 14:30** — fechar a apuração de custo semanal por equipamento e enviar ao PCM
  antes da reunião de indicadores das 15:00 (item 06-INDICADORES.md).
- **Sexta** — conferir frequência/ponto da semana e pendências de assinatura (DDS, checklist).

### Mensal

- Fechamento de custo consolidado do mês por equipamento e por centro de custo.
- Conferência de contratos de terceiros: vigência, reajuste, SLA cumprido.
- Relatório administrativo mensal para a direção: custo, prazo médio de compra, pendências de documento.
- Arquivo morto: mover documentação do mês fechado há mais de 90 dias (ver item 7 — prazo de guarda).
- Inventário de documentos obrigatórios da frota (licenciamento, seguro, certificação de equipamento).

> **Regra de tempo:** nenhuma tarefa administrativa do dia atrasa o fechamento das 16:30 do
> Encarregado/PCM (item 5 do `00-PLANO-DE-ACAO.md`). Se faltar tempo, prioridade é
> **documentar OS fechada e cobrar prazo de compra crítica** — o resto espera o dia seguinte.

---

## 3. Fluxograma administrativo

```
[1] RECEBIMENTO
    ├─ OS fechada pelo PCM (peça, hora, causa)
    ├─ Formulário de campo (checklist, DDS, quase-acidente, requisição — F-01 a F-07)
    └─ Pedido de compra sinalizado (peça em falta / serviço de terceiro)
              ↓
[2] CONFERÊNCIA — campos obrigatórios completos? Sim/Não
              ↓                              ↓ Não
[3] PROTOCOLO E ARQUIVO              [3b] DEVOLVE AO PCM/MECÂNICO
    (numerar, digitalizar, salvar)        (pendência registrada, prazo de 24h)
              ↓
[4] LANÇAMENTO
    ├─ Custo da OS (peça + mão de obra + terceiro) → planilha/sistema
    └─ Requisição de compra → pedido formal com fornecedor e prazo
              ↓
[5] ACOMPANHAMENTO — prazo do fornecedor cumprido? Sim/Não
              ↓                              ↓ Não
[6] RECEBIMENTO DA PEÇA/SERVIÇO       [6b] COBRANÇA FORMAL
    (confere nota × pedido)               (registrar atraso, escalar em 48h)
              ↓
[7] CONSOLIDAÇÃO — custo por equipamento, por centro de custo, por período
              ↓
[8] RELATO — resumo diário ao Encarregado/PCM, relatório semanal e mensal à direção
              ↓
[9] ARQUIVO FINAL — guarda conforme prazo (item 7), arquivo morto após 90 dias do fechamento
```

**Regra inegociável:** *documento sem conferência não é lançado.* Toda pendência (item 3b)
tem prazo de 24h com o responsável nomeado — não fica "no ar".

---

## 4. Procedimentos por atividade

### 4.1 Requisição de compra

1. Receber a solicitação (peça em falta do almoxarifado ou serviço de terceiro pedido pela Engenharia/PCM).
2. Conferir se há cotação prévia ou fornecedor homologado; se não houver, cotar com no mínimo 2 fornecedores.
3. Emitir pedido de compra com: item, quantidade, equipamento/OS vinculada, prazo solicitado, valor.
4. Registrar prazo de entrega prometido e criar alerta de acompanhamento.
5. Ao receber, conferir nota fiscal × pedido × item físico antes de liberar para o almoxarifado.
6. Vincular o custo final à OS de origem — **nenhuma compra fica sem OS ou centro de custo**.

### 4.2 Fechamento de custo

1. Puxar todas as OS fechadas no período pelo PCM.
2. Conferir peça (valor da nota) + mão de obra (horas apontadas × custo/hora) + terceiro (nota/contrato).
3. Lançar por equipamento e por centro de custo (obra/frente de serviço).
4. Sinalizar ao PCM qualquer OS fechada sem custo completo — devolve para complementar, não estima.
5. Consolidar em planilha/sistema e liberar para o relatório de indicadores.

### 4.3 Arquivo e documentação

1. Todo formulário de campo (F-01 a F-07) é recebido, conferido e numerado no mesmo dia.
2. Digitalizar em até 24h; original físico vai para pasta do mês corrente.
3. Nomear arquivo digital: `AAAA-MM-DD_tipo_equipamento-ou-OS.pdf`.
4. Documentos obrigatórios da frota (licenciamento, seguro, certificação) ficam em pasta própria
   com alerta de vencimento disparado 30 dias antes.

### 4.4 Apoio a contratos de terceiros

1. Manter planilha mestre de contratos ativos: fornecedor, escopo, vigência, SLA, valor.
2. Alertar Encarregado/PCM 30 dias antes do vencimento de cada contrato.
3. Registrar toda ocorrência de SLA não cumprido (atraso, retrabalho) vinculada à OS afetada.

### 4.5 Controle de frequência

1. Conferir presença diária (DDS) e apontamento de horas por mecânico.
2. Divergência entre horas apontadas na OS e frequência do dia é reportada ao Encarregado no mesmo dia.
3. Fechamento mensal de frequência antes da data de corte do RH/folha.

---

## 5. Interface com o FrotaManager Pro

| Dado | Origem | Destino |
|---|---|---|
| Custo consolidado da OS | Administrativo | Sistema (vinculado à OS) |
| Pedido de compra e prazo de entrega | Administrativo | Sistema (vinculado à requisição) |
| Documentos obrigatórios e vencimento | Administrativo | Sistema (alerta 30 dias) |
| Relatório mensal de custo e pendências | Sistema | Direção |
| Contratos de terceiros | Administrativo | Sistema (cadastro de fornecedor) |

---

## 6. Prazo de guarda de documentos

| Documento | Prazo mínimo |
|---|---|
| OS e comprovantes de custo (peça, mão de obra, terceiro) | 5 anos |
| Nota fiscal de compra | conforme legislação fiscal vigente |
| Checklist de equipamento e formulários de campo (F-01 a F-07) | 2 anos |
| Contratos de terceiros | vigência + 5 anos |
| Documentos obrigatórios da frota (licenciamento, seguro) | enquanto o equipamento estiver ativo + 1 ano |

---

## 7. O que o Administrativo nunca faz

- Lançar custo estimado no lugar de custo real comprovado (nota, hora apontada).
- Liberar pagamento ou receber peça sem conferir nota fiscal × pedido.
- Deixar requisição de compra sem prazo e sem acompanhamento.
- Arquivar documento incompleto sem devolver a pendência ao responsável.
- Alterar prioridade, diagnóstico ou decisão técnica — isso não é atribuição do Administrativo.
- Descartar documento antes do prazo de guarda mínimo (item 6).

---

## 8. Indicadores de apoio ao PCM (mão de obra e imobilização)

O Administrativo consolida — não calcula tecnicamente — os índices abaixo a partir do
apontamento de horas nas OS, para alimentar a reunião semanal de indicadores
(`06-INDICADORES.md`). Referência: curso SEST/SENAT *Como Gerenciar Oficinas Mecânicas*.

| Índice | Fórmula | O que mede |
|---|---|---|
| Produtividade (P) | `(SV + SB + SE) / DP × 100` | % do tempo disponível (DP) gasto em serviço no veículo (SV), bancada (SB) e serviços especiais (SE) |
| Improdutividade (I) | `(FS + SO) / DP × 100` | % do tempo perdido por falta de serviço (FS) ou serviços gerais de oficina (SO) |
| Horas perdidas (L) | `FAD / DP × 100` | % de falta, atraso ou dispensa sobre o tempo disponível |
| Rendimento (R) | `(SV + SB + SE) / PV × 100` | Tempo realmente gasto sobre o tempo-padrão previsto (PV) — só aplicável se a oficina usa tempo-padrão |
| Imobilização (I) | `Tempo de imobilização / Tempo previsto × 100` | Quanto tempo o equipamento ficou parado em manutenção acima do previsto |

**Regra:** o Administrativo lança os dados brutos (horas apontadas, tempo de entrada/saída
do equipamento); PCM e Encarregado interpretam o resultado e decidem ação corretiva.
