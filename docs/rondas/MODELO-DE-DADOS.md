# Modelo de Dados

Schema completo em `prisma/schema.prisma`. Resumo das entidades e relacionamentos:

## Entidades

- **Company** — empresa cliente. 1:N com `Unit` e `User`.
- **Unit** — unidade/filial de uma empresa. 1:N com `User`, `PatrolPoint`, `Shift`, `PatrolRecord`.
- **User** — usuário do sistema. `role`: `ADMIN | GESTOR | SEGURANCA`. Opcionalmente vinculado a
  `Company`/`Unit`. Campos `active`/`blocked` controlam acesso.
- **PatrolPoint** — ponto de ronda físico. Pertence a uma `Unit`. Guarda `latitude`, `longitude`,
  `radiusMeters` (raio de tolerância), `order` (sequência), `active`, `requirePhoto`.
- **QrCode** — token opaco (`token` único) vinculado a um `PatrolPoint`. Pode ser regenerado
  (o anterior é desativado, não removido, preservando histórico).
- **PatrolRecord** — cada tentativa de leitura de ronda (válida ou não). Guarda coordenadas
  capturadas e cadastradas, distância calculada, acurácia do GPS, dispositivo/IP e o `status`
  (enum `PatrolStatus`). É o log de auditoria das rondas.
- **Occurrence** — ocorrência registrada pelo vigilante (categoria, descrição, foto opcional,
  localização). Estrutura pronta; fluxo de UI é stub no MVP.
- **AuditLog** — log de ações sensíveis do sistema (login/logout, criação de pontos, QR, etc.),
  com `previousData`/`newData` em JSON.
- **Shift** — escala simplificada (nome, início, fim) por unidade. Stub para evolução futura.

## Relacionamentos principais

```
Company 1───N Unit 1───N PatrolPoint 1───N QrCode
Company 1───N User (GESTOR/SEGURANCA)
Unit    1───N User (SEGURANCA)
PatrolPoint 1───N PatrolRecord N───1 User (guard)
User (guard) 1───N Occurrence
User 1───N AuditLog
```

## Enum PatrolStatus

| Status | Significado |
|---|---|
| VALIDATED | Ronda validada com sucesso |
| OUT_OF_RANGE | Fora do raio permitido do ponto |
| INVALID_QR | QR inexistente, inativo, ou de outra unidade |
| GPS_UNAVAILABLE | Coordenadas ausentes/ inválidas |
| LOW_ACCURACY | Acurácia do GPS acima do limite aceitável (100m) |
| OUT_OF_SEQUENCE | Reservado para validação de sequência de pontos (roadmap) |
| DUPLICATE | Mesmo vigilante + mesmo ponto em menos de 60s |
| SUSPECTED_FRAUD | Reservado para heurísticas antifraude futuras |

## created_at / updated_at / created_by / status

- Todas as entidades principais têm `createdAt`; as que sofrem atualização (`Company`, `Unit`,
  `User`, `PatrolPoint`, `Shift`) têm `updatedAt`.
- `PatrolPoint` e `QrCode` guardam `createdBy` (id do usuário que criou/gerou).
- `status`/`active`/`blocked` modelam o ciclo de vida onde aplicável (`User.active/blocked`,
  `Company.active`, `Unit.active`, `PatrolPoint.active`, `QrCode.active`, `PatrolRecord.status`).
