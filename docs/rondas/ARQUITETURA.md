# Arquitetura — Sistema de Rondas (Vigilância Patrimonial com QR Code + GPS)

## Visão geral

MVP funcional de um sistema de rondas de segurança patrimonial. Vigilantes leem QR Codes fixados
em pontos de ronda com a câmera do celular; o sistema captura a geolocalização do navegador e
valida no **backend** se o vigilante está fisicamente dentro do raio permitido do ponto.

## Stack

- **Next.js 14 (App Router)** + TypeScript (strict) — front-end e back-end no mesmo projeto
  (Server Components, Server Actions e Route Handlers).
- **Tailwind CSS** para estilização, com PWA simples (manifest.json).
- **Prisma ORM + PostgreSQL** (postgres-first; fallback SQLite documentado no README para dev
  sem Postgres disponível).
- **NextAuth.js** (Credentials Provider, sessão JWT) para autenticação. Senhas com hash `bcryptjs`.
- **qrcode** para gerar as imagens de QR Code (admin/gestor). **html5-qrcode** para ler QR pela
  câmera do navegador (vigilante).
- **Geolocation API** do navegador para captura de lat/lng; **Haversine** calculado sempre no
  servidor para validar a distância real ao ponto cadastrado.

## Decisões de design

1. **Nunca confiar no frontend.** Toda validação de ronda (QR válido, unidade, raio, duplicidade,
   acurácia de GPS) é recalculada e decidida no backend (`src/patrol/patrolService.ts`), chamado
   pela rota `POST /api/patrol/submit`.
2. **QR Code é só um token opaco.** O QR não carrega latitude/longitude nem qualquer dado sensível
   — apenas um token aleatório de 48 caracteres hex, associado a um `PatrolPoint` no banco.
3. **Toda tentativa gera um registro.** Sucesso ou falha, cada leitura grava um `PatrolRecord` com
   o status correspondente — funcionando como trilha de auditoria de rondas.
4. **Camadas finas e nomeadas por responsabilidade:**
   - `services/` — regras de negócio "transversais" (auth).
   - `patrol/` — regra de negócio específica do domínio de rondas.
   - `geolocation/` — cálculo geográfico puro (Haversine), sem dependência de banco.
   - `qr/` — geração/validação de token de QR.
   - `repositories/` — camada fina sobre o Prisma Client (uma função por consulta usada nas
     páginas), facilita trocar de ORM/fonte de dados no futuro.
   - `permissions/` — matriz de autorização por papel (RBAC simples).
   - `audit/` — log de ações sensíveis.
   - `reports/` — stub preparado para relatórios avançados (próxima etapa).

## Estrutura de pastas

```
src/
  app/                  rotas Next.js (App Router)
    (auth)/login/
    (admin)/            dashboard, empresas, unidades, vigilantes, pontos, histórico (ADMIN/GESTOR)
    (seguranca)/         área do vigilante (leitura de QR, histórico próprio)
    api/                 rotas de API (NextAuth, submissão de ronda)
  components/            componentes de UI reutilizáveis
  services/               authService (hash/verify de senha, login/logout)
  repositories/           acesso a dados via Prisma
  database/               client singleton do Prisma + seed
  auth/                   configuração do NextAuth + helper de sessão
  permissions/            matriz de permissões (RBAC)
  patrol/                 patrolService — validação de ronda (regra central)
  geolocation/            haversine.ts
  qr/                     qrService — geração/validação de token
  reports/                stub de relatórios
  audit/                  auditService — grava AuditLog
```

## Fluxo de request de uma leitura de ronda

```
Vigilante (câmera + GPS)
  → POST /api/patrol/submit { token, lat, lng, accuracy }
  → getCurrentUser() valida sessão (NextAuth)
  → can.submitPatrolRead() valida papel (SEGURANCA)
  → patrolService.submitPatrolRead()
      1. usuário bloqueado? rejeita
      2. QR existe/ativo/ponto ativo? senão INVALID_QR
      3. QR pertence à unidade do vigilante? senão INVALID_QR
      4. coordenadas válidas? senão GPS_UNAVAILABLE
      5. distância Haversine(servidor) entre capturado e cadastrado
      6. mesmo guarda+ponto < 60s? DUPLICATE
      7. accuracy > 100m? LOW_ACCURACY (registra, não valida)
      8. distância > radiusMeters? OUT_OF_RANGE
      9. senão: VALIDATED
  → grava PatrolRecord com status final (sempre, mesmo em erro)
  → retorna { status, message, distanceMeters }
```

Veja detalhes em `FLUXO-QRCODE-GPS.md` e `ANTIFRAUDE.md`.
