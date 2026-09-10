# Matriz de Permissões

Implementada em `src/permissions/permissions.ts` (objeto `can`) e aplicada tanto nas Server
Actions/Route Handlers (obrigatório) quanto na UI (para ocultar opções, apenas conveniência).

| Ação | ADMIN | GESTOR | SEGURANCA |
|---|---|---|---|
| Ver dashboard geral (todas empresas) | ✅ | ❌ (só sua company) | ❌ |
| CRUD de Empresas (`Company`) | ✅ | ❌ | ❌ |
| CRUD de Unidades (`Unit`) | ✅ | ✅ (só da própria company) | ❌ |
| Cadastrar/bloquear Vigilantes (`User` role SEGURANCA) | ✅ | ✅ (só da própria company) | ❌ |
| Cadastrar/editar Pontos de Ronda (coordenadas, raio) | ✅ | ✅ (só das próprias unidades) | ❌ |
| Gerar/regenerar QR Code | ✅ | ✅ | ❌ |
| Ler QR Code e enviar ronda (`POST /api/patrol/submit`) | ❌ | ❌ | ✅ |
| Ver histórico de todas as rondas | ✅ | ✅ (só da própria company) | ❌ |
| Ver histórico das próprias rondas | — | — | ✅ |
| Ver `AuditLog` | ✅ | ❌ | ❌ |
| Bloquear/desbloquear usuário | ✅ | ✅ (só da própria company) | ❌ |

## Regras de escopo

- **ADMIN**: sem filtro — enxerga todas as empresas, unidades, usuários e registros.
- **GESTOR**: toda consulta é filtrada por `companyId = user.companyId` (helper
  `scopeFilterFor`). Tentar operar sobre uma unidade de outra empresa é rejeitado no backend
  (ex.: `createGuardAction`, `createPatrolPointAction` validam `unit.companyId === user.companyId`).
- **SEGURANCA**: só pode ler os próprios `PatrolRecord` (`scopeFilterFor` retorna
  `{ guardId: user.id }`); não tem acesso a nenhuma rota de escrita administrativa. Leituras de
  ronda só são aceitas para pontos da própria unidade (validado em `patrolService`).

Toda verificação é feita no servidor (Server Actions e Route Handlers) — nunca apenas escondendo
botões na interface.
