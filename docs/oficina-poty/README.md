# Oficina Poty — Manual Operacional

Plano de ação, procedimentos operacionais padrão (POP), indicadores e código de conduta
da oficina da Construtora Poty.

| Arquivo | Conteúdo | Público |
|---|---|---|
| [`00-PLANO-DE-ACAO.md`](00-PLANO-DE-ACAO.md) | Diagnóstico, metas, RACI, fluxo mestre, rotina, prioridades, regras de ouro | Direção e liderança |
| [`01-POP-MECANICO.md`](01-POP-MECANICO.md) | Turno, bloqueio, execução, teste, padrões técnicos, escalonamento | Mecânicos e afins |
| [`02-POP-PCM.md`](02-POP-PCM.md) | OS, plano preventivo, programação, backlog, indicadores | PCM |
| [`03-POP-ENGENHARIA.md`](03-POP-ENGENHARIA.md) | Causa raiz, FMEA, reformar × substituir, padronização técnica | Engenharia |
| [`04-POP-AUXILIAR-ALMOXARIFADO.md`](04-POP-AUXILIAR-ALMOXARIFADO.md) | Rotina do auxiliar, 5S, entrada/saída de peça, curva ABC | Auxiliares e almoxarifado |
| [`05-CODIGO-CONDUTA.md`](05-CODIGO-CONDUTA.md) | Segurança, EPI, patrimônio, convivência, gradação de consequências | Todos |
| [`06-INDICADORES.md`](06-INDICADORES.md) | Painel de KPIs, quadro de gestão à vista, ritual diário/semanal/mensal | Encarregado, PCM, direção |
| [`07-CHECKLISTS.md`](07-CHECKLISTS.md) | F-01 a F-07: checklist, OS, requisição, liberação, DDS, quase-acidente, horímetro | Campo |
| [`08-CRONOGRAMA-90-DIAS.md`](08-CRONOGRAMA-90-DIAS.md) | Implantação em 3 fases, marcos, recursos, fatores críticos | Direção e liderança |
| [`09-POP-ADMINISTRATIVO.md`](09-POP-ADMINISTRATIVO.md) | Planejamento de tempo, fluxograma, compras, custo, arquivo, contratos | Administrativo da oficina |

## Manual único para impressão

```bash
pip install markdown
python3 build-manual.py
```

Gera `MANUAL-OFICINA-POTY.html`. Abrir no navegador e usar **Ctrl+P → Salvar como PDF**
(A4). Inclui capa, sumário, todas as seções e o pôster das regras de ouro para a parede.

## Ordem de implantação

1. Ler o `00-PLANO-DE-ACAO.md` e validar as premissas com o encarregado.
2. Ajustar metas e quadro de pessoal à realidade da obra.
3. Executar o `08-CRONOGRAMA-90-DIAS.md` fase a fase — Fase 1 pode rodar em papel.
4. Migrar os registros para o FrotaManager Pro na Fase 3, depois que a rotina estiver de pé.
