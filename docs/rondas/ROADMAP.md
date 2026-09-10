# Roadmap

## Entregue no MVP

- Autenticação (NextAuth Credentials + JWT), matriz de permissões ADMIN/GESTOR/SEGURANCA.
- Modelo de dados completo (Company, Unit, User, PatrolPoint, QrCode, PatrolRecord, Occurrence,
  AuditLog, Shift) via Prisma/PostgreSQL.
- CRUD funcional de Empresas, Unidades, Vigilantes e Pontos de Ronda (com captura de geolocalização
  no cadastro do ponto).
- Geração, exibição, download e regeneração de QR Code por ponto.
- Leitura de QR Code pela câmera (html5-qrcode) + captura de GPS no navegador do vigilante.
- Validação de ronda 100% no backend: QR válido, unidade, distância Haversine, raio, duplicidade
  (60s), acurácia de GPS — com todos os status definidos no enum `PatrolStatus`.
- Log de auditoria de rondas (toda tentativa vira `PatrolRecord`) e log de ações administrativas
  (`AuditLog`: login/logout, criação de ponto, geração de QR, bloqueio de usuário).
- Dashboard com contadores por papel, histórico de rondas (geral para ADMIN/GESTOR, próprio para
  SEGURANCA) com status coloridos.
- PWA básico (manifest.json, viewport configurado) — instalável no celular.

## Próximas etapas (fora do escopo do MVP)

- **Escalas avançadas**: hoje `Shift` é um cadastro simples (nome + horário); falta vincular
  vigilante ↔ escala ↔ dia da semana e usar isso para detectar `OUT_OF_SEQUENCE`.
- **Fotos na ronda**: `PatrolPoint.requirePhoto` e `Occurrence.photoUrl` já existem no schema;
  falta o fluxo de upload (ex.: para storage S3/Cloudinary) e exibição no histórico.
- **Ocorrências completas**: tela de registro de ocorrência pelo vigilante (categoria, descrição,
  foto, localização) — modelo já existe (`Occurrence`), UI é stub.
- **Relatórios avançados**: módulo `src/reports/` está com estrutura pronta para receber geração
  de PDF/Excel de rondas por período, por unidade, taxa de conformidade etc.
- **QR dinâmico/rotativo** com expiração curta, para reforçar o antifraude.
- **Detecção `SUSPECTED_FRAUD`**: heurísticas de velocidade implausível e padrões suspeitos
  (ver `ANTIFRAUDE.md`).
- **Notificações em tempo real** (ex.: WebSocket/push) para gestor quando uma ronda falha.
- **Filtros avançados no histórico** (por período, por status, por unidade) — hoje é uma listagem
  simples das últimas 200 rondas.
- **Testes automatizados** (unitários para `patrolService`/`haversine`, e2e para o fluxo de
  login e leitura de QR).
