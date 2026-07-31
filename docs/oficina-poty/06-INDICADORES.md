# INDICADORES E RITUAL DE GESTÃO — OFICINA POTY

---

## 1. Painel oficial

| Indicador | Fórmula | Meta | Frequência | Dono |
|---|---|---|---|---|
| **Disponibilidade física** | `MTBF / (MTBF + MTTR) × 100` | ≥ 92% | Semanal | PCM |
| **MTBF** | `horas trabalhadas / nº de falhas` | ≥ 500 h (linha amarela) | Mensal | PCM |
| **MTTR** | `horas em reparo / nº de reparos` | ≤ 6 h | Semanal | PCM |
| **% Preventiva** | `OS preventivas / total de OS × 100` | ≥ 70% | Mensal | PCM |
| **PMP** — cumprimento do plano | `preventivas no prazo / programadas × 100` | ≥ 90% | Semanal | PCM |
| **Backlog** | OS abertas não concluídas | ≤ 5 acima de 15 dias | Semanal | Encarregado |
| **Retrabalho** | `OS com mesma falha em ≤30 d / total × 100` | ≤ 5% | Mensal | Engenharia |
| **Custo por equipamento** | `(peça + MO + terceiro) / km ou hora` | Referência por família | Mensal | PCM |
| **Atendimento de requisição** | `atendidas de imediato / total × 100` | ≥ 85% | Mensal | Almoxarifado |
| **Acuracidade de estoque** | `itens corretos / itens contados × 100` | ≥ 95% | Mensal | Almoxarifado |
| **Checklist entregue** | `checklists recebidos / equipamentos ativos × 100` | ≥ 95% | Semanal | PCM |
| **Acidentes / quase-acidentes** | Contagem absoluta | 0 acidentes | Mensal | Encarregado |

### Classificação de referência (ABNT NBR 5462)

| MTBF | Leitura |
|---|---|
| > 1000 h | Excelente |
| 500–1000 h | Bom |
| 100–500 h | Aceitável |
| ≤ 100 h | Crítico — acionar Engenharia |

| Disponibilidade | Ação |
|---|---|
| ≥ 95% | Manter |
| 90–95% | Monitorar de perto |
| < 90% | Intervenção urgente |

---

## 2. Quadro de gestão à vista

Quadro físico na entrada da oficina, atualizado **todo dia às 16:30** pelo PCM.
Se o quadro está desatualizado, a rotina caiu — é o primeiro sintoma.

```
┌──────────────────────────────────────────────────────────────────────┐
│  OFICINA POTY — GESTÃO À VISTA          Atualizado: __/__/____ 16:30 │
├───────────────────────────┬──────────────────────────────────────────┤
│ DISPONIBILIDADE DA FROTA  │  ____%      Meta 92%     ▲/▼             │
│ EQUIPAMENTOS PARADOS      │  ____ de ____                            │
│ OS ABERTAS                │  P1:__  P2:__  P3:__  P4:__              │
│ AGUARDANDO PEÇA           │  ____ OS   (previsão mais antiga: __/__) │
│ PREVENTIVAS DA SEMANA     │  Programadas ___  Executadas ___  PMP __%│
│ DIAS SEM ACIDENTE         │  ______                                  │
├───────────────────────────┴──────────────────────────────────────────┤
│ TOP 3 EQUIPAMENTOS EM ATENÇÃO                                        │
│  1. ______________  motivo: __________________  ação: ______________ │
│  2. ______________  motivo: __________________  ação: ______________ │
│  3. ______________  motivo: __________________  ação: ______________ │
├──────────────────────────────────────────────────────────────────────┤
│ QUADRO DE OS POR STATUS (cartões coloridos)                          │
│  [A PROGRAMAR] [PROGRAMADA] [EM EXECUÇÃO] [AGUARDA PEÇA] [CONCLUÍDA] │
└──────────────────────────────────────────────────────────────────────┘
```

Código de cor dos cartões: 🔴 P1 · 🟠 P2 · 🟡 P3 · 🟢 P4

---

## 3. Ritual de gestão

### 3.1 Diário — 16:30, 15 minutos, em pé, no quadro
**Participantes:** Encarregado, PCM, líderes de equipe.
1. O que fechou hoje.
2. O que travou e por quê (peça, mão de obra, decisão).
3. O que entra amanhã.
4. Alguma condição insegura identificada?

### 3.2 Semanal — sexta 15:00, 30 minutos
**Participantes:** Encarregado, PCM, Engenharia, Almoxarifado, representante da obra.
1. Indicadores da semana × meta.
2. Backlog: OS acima de 7 e de 15 dias, com plano para cada uma.
3. Programação da semana seguinte e confirmação de peças.
4. Top 3 equipamentos em atenção.
5. Reconhecimento da semana.
6. **Ata de 5 linhas** publicada no quadro — quem, o quê, até quando.

### 3.3 Mensal — direção, 1 hora
**Pauta fixa:**
1. Disponibilidade da frota e evolução dos últimos 6 meses.
2. Custo de manutenção por equipamento e por família (R$/h e R$/km).
3. Preventiva × corretiva.
4. Análises de causa raiz concluídas e ganhos obtidos.
5. Decisões pendentes: reformar × substituir, contratações, investimento em ferramenta.
6. Riscos: peça crítica em falta, equipamento sem reserva, gargalo de mão de obra.

---

## 4. Como apurar sem sistema completo (fase de transição)

Enquanto o FrotaManager Pro não estiver com 100% dos dados, usar planilha única com quatro abas —
**nunca planilhas paralelas por pessoa**:

| Aba | Conteúdo mínimo |
|---|---|
| `EQUIPAMENTOS` | Prefixo, modelo, família, ano, plano preventivo, horímetro atual |
| `OS` | Nº, equipamento, tipo, prioridade, abertura, início, fim, horas MO, causa, status |
| `PECAS` | Nº OS, item, qtd, valor unitário, fornecedor, data |
| `MEDICOES` | Data, equipamento, horímetro/hodômetro, origem da leitura |

Com essas quatro abas se calcula **todos** os indicadores acima. Migrar para o sistema
depois que a rotina de registro já estiver funcionando — sistema não cria disciplina,
sistema **amplifica** a disciplina que já existe.

---

## 5. Regra de honestidade do dado

- Indicador maquiado é pior que indicador ruim: destrói a confiança e esconde o problema real.
- Se o dado não existe, publicar **"não medido"** — nunca estimar e apresentar como real.
- Toda meta não atingida vem acompanhada de **causa** e **ação**, não de justificativa.
