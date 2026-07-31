# POP-03 — ENGENHARIA DE MANUTENÇÃO

**Oficina Poty** · Procedimento Operacional Padrão · v1.0

A Engenharia não apaga incêndio. A Engenharia **elimina a causa do incêndio**.
Enquanto o mecânico resolve o problema de hoje e o PCM organiza a semana,
a Engenharia trabalha o horizonte de 30 a 365 dias.

---

## 1. Entregas fixas

| Frequência | Entrega |
|---|---|
| Semanal | Parecer técnico nas OS P1 e nas falhas repetidas |
| Mensal | Análise de causa raiz dos **top 5 equipamentos em custo** e dos **top 5 em parada** |
| Mensal | Atualização da matriz FMEA da frota |
| Trimestral | Revisão dos intervalos de preventiva com base no histórico real |
| Trimestral | Parecer **reformar × substituir × alugar** dos equipamentos críticos |
| Sob demanda | Especificação técnica de peça, óleo, pneu e serviço terceirizado |

## 2. Critério de acionamento

A Engenharia é acionada obrigatoriamente quando:

- A mesma falha se repete no mesmo equipamento em **≤ 30 dias** (retrabalho).
- A mesma falha aparece em **3 ou mais equipamentos** da mesma família.
- Uma OS P1 envolve risco à vida, dano ambiental ou parada de frente crítica.
- O custo mensal de um equipamento ultrapassa **o dobro da média da sua família**.
- A disponibilidade de um equipamento fica **< 85% por dois meses seguidos**.
- Há proposta de compra, reforma ou motor novo acima do limite de alçada.

## 3. Análise de causa raiz — método dos 5 porquês + FMEA

**Passo 1 — Coletar:** OS históricas, peças aplicadas, horímetro, checklists, relato do operador e do mecânico, fotos.

**Passo 2 — 5 Porquês** até chegar em causa sistêmica (procedimento, especificação, operação ou projeto).
Se a resposta final for "o mecânico errou", a análise está incompleta — pergunte por que o erro foi possível.

**Passo 3 — FMEA:** `RPN = Severidade × Ocorrência × Detecção` (cada fator de 1 a 10).

| RPN | Classificação | Prazo de ação |
|---|---|---|
| > 150 | Crítico | Ação imediata, com plano formal |
| 100–150 | Alto | Plano na programação do mês |
| < 100 | Monitorar | Acompanhar no indicador |

**Passo 4 — Ação:** toda análise fecha com ação em uma destas quatro categorias:

1. **Procedimento** — alterar o POP, o checklist ou o plano preventivo.
2. **Especificação** — trocar peça, óleo, filtro ou fornecedor.
3. **Treinamento** — capacitar mecânico ou operador.
4. **Ativo** — reformar, substituir ou aposentar o equipamento.

**Passo 5 — Verificação:** reavaliar o indicador em 60 dias. Sem queda na recorrência, a causa raiz estava errada — refazer.

## 4. Decisão reformar × substituir

Avaliar com números, não com opinião:

```
Custo acumulado de manutenção nos últimos 12 meses
─────────────────────────────────────────────────── × 100
        Valor de mercado do equipamento
```

| Resultado | Leitura | Recomendação |
|---|---|---|
| < 20% | Saudável | Manter e seguir plano preventivo |
| 20–40% | Atenção | Reformar itens críticos, reavaliar em 6 meses |
| 40–60% | Crítico | Reforma geral com orçamento fechado **ou** substituição |
| > 60% | Inviável | Substituir/alugar; equipamento consome mais que vale |

Considerar também: disponibilidade, idade, horas acumuladas, existência de peça no mercado
e criticidade para a obra.

## 5. Comparativo preventiva × corretiva (padrão de justificativa)

Toda recomendação da Engenharia à direção deve trazer o número:

```
Custo da falha não programada = peça emergencial + mão de obra extra
                              + hora parada da frente de serviço
                              + risco (acidente, multa, dano ambiental)

Custo da preventiva          = peça + mão de obra programada + parada planejada

Economia = Corretiva − Preventiva
ROI (%)  = Economia / Preventiva × 100
```

Sem esse cálculo a recomendação vira opinião e é derrubada pela urgência da obra.

## 6. Padronização técnica

A Engenharia mantém e publica:

- **Tabela de lubrificantes** por família de equipamento (SAE, API, intervalo).
- **Tabela de pneus** homologados: medida, índice de carga/velocidade, pressão de trabalho.
- **Tabela de filtros** com códigos originais e equivalentes aprovados.
- **Torques críticos** por equipamento (roda, cabeçote, sapata, coroa).
- **Lista de fornecedores homologados** por tipo de serviço (retífica, injeção, hidráulica, usinagem).

Peça equivalente só entra na frota com **aprovação escrita da Engenharia**. Barato que quebra em 2 meses é caro.

## 7. Relatório técnico — estrutura obrigatória

```
1. Identificação: equipamento, prefixo, horímetro/km, data, responsável
2. Status geral: OK | ACEITÁVEL | CRÍTICO
3. Indicadores: MTBF, MTTR, disponibilidade do período
4. Análise por sistema: especificado × medido × desvio × causa
5. FMEA resumida: modo → efeito → RPN → ação
6. Vida remanescente e previsão de próxima intervenção
7. Impacto financeiro: preventiva × corretiva × ROI
8. Plano de ação priorizado: imediato (24 h) / curto (7 dias) / médio (30 dias)
9. Data da próxima inspeção
```
