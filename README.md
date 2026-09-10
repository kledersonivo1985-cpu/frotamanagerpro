# Sistema de Rondas — Vigilância Patrimonial (QR Code + GPS)

MVP funcional de rondas de segurança: vigilante lê um QR Code fixado em um ponto de ronda,
o app captura a geolocalização do navegador, e o **backend** valida se ele está realmente dentro
do raio permitido daquele ponto (distância calculada por Haversine no servidor).

Documentação completa em [`docs/rondas/`](docs/rondas/):
ARQUITETURA, MODELO-DE-DADOS, FLUXO-AUTENTICACAO, FLUXO-QRCODE-GPS, MATRIZ-PERMISSOES,
ANTIFRAUDE, ROADMAP.

## Stack

Next.js 14 (App Router) + TypeScript · Tailwind CSS · Prisma + PostgreSQL · NextAuth.js
(Credentials/JWT) · `qrcode` (gerar) + `html5-qrcode` (ler) · Geolocation API + Haversine no
backend.

## Banco de dados: PostgreSQL (padrão) ou SQLite (fallback de dev)

O `prisma/schema.prisma` é **Postgres-first** (`provider = "postgresql"`). Assim o projeto foi
desenvolvido e testado neste ambiente (com Postgres local).

Se você não tiver PostgreSQL disponível para rodar localmente, é possível usar SQLite apenas
para dev: edite `prisma/schema.prisma` trocando `provider = "postgresql"` por
`provider = "sqlite"` no bloco `datasource db`, e use `DATABASE_URL="file:./dev.db"` no `.env`.
Rode `npx prisma migrate dev` novamente após a troca. **Não faça isso em produção** — o schema
commitado deve continuar apontando para Postgres.

## Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env
# edite DATABASE_URL (Postgres) e gere um NEXTAUTH_SECRET forte, ex:
# openssl rand -base64 32

# 3. Criar o banco e aplicar o schema
npx prisma migrate dev --name init

# 4. Popular com dados de teste (1 admin, 1 gestor, 1 segurança, 1 empresa, 1 unidade, 2 pontos)
npm run seed

# 5. Rodar em desenvolvimento
npm run dev
# abre em http://localhost:3000 — redireciona para /login
```

### Credenciais de teste (criadas pelo seed)

| Papel | E-mail | Senha |
|---|---|---|
| ADMIN | admin@rondas.com | admin123 |
| GESTOR | gestor@rondas.com | gestor123 |
| SEGURANCA | seguranca@rondas.com | seguranca123 |

### Build de produção

```bash
npm run build
npm run start
```

## Fluxos principais

- **ADMIN/GESTOR** (`/dashboard`, `/companies`, `/units`, `/guards`, `/points`, `/historico`):
  cadastro de empresas (só ADMIN), unidades, vigilantes e pontos de ronda (com botão "capturar
  minha localização atual"), geração/download de QR Code por ponto, histórico geral de rondas.
- **SEGURANCA** (`/seguranca`): tela inicial com "LER QR CODE" (abre a câmera, lê o QR, captura
  GPS, envia para validação) e "HISTÓRICO" das próprias rondas.

A leitura de ronda usa a câmera do dispositivo — em produção precisa rodar sobre **HTTPS**
(exigência do navegador para `getUserMedia`/Geolocation fora de `localhost`).

## Estrutura de pastas

Ver detalhes em [`docs/rondas/ARQUITETURA.md`](docs/rondas/ARQUITETURA.md).

## Segurança

- Nenhum segredo é commitado; `.env` está no `.gitignore`, use `.env.example` como referência.
- Senhas de usuário: hash bcrypt (nunca texto puro).
- `NEXTAUTH_SECRET` só é lido no servidor.
- Toda regra de validação de ronda roda no backend, não confia em nada calculado no cliente.
