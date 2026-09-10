# Fluxo de Autenticação

## Provider

NextAuth.js com **Credentials Provider** (e-mail + senha). Sessão em **JWT** (sem tabela de
sessão no banco — mais simples para o MVP e adequado a deploy serverless).

## Login

1. Usuário envia e-mail/senha em `/login` (`signIn("credentials", ...)`).
2. `authOptions.providers[0].authorize()` chama `authenticateUser(email, password)`
   (`src/services/authService.ts`):
   - busca `User` por e-mail;
   - rejeita se não existe, `active=false` ou `blocked=true`;
   - compara a senha com `bcrypt.compare` contra `passwordHash`.
3. Se válido, grava `AuditLog` de ação `LOGIN` e retorna o usuário para o NextAuth.
4. Callback `jwt` grava `id`, `role`, `companyId`, `unitId`, `blocked` no token.
5. Callback `session` expõe esses campos em `session.user` (tipagem estendida em
   `src/types/next-auth.d.ts`).

## Autorização por página

- Server Components chamam `getCurrentUser()` (`src/auth/session.ts`), que lê a sessão do
  NextAuth no servidor.
- Layouts de grupo de rotas (`(admin)/layout.tsx`, `(seguranca)/layout.tsx`) fazem `redirect()`
  se o usuário não está autenticado ou não tem o papel esperado.
- Toda Server Action e Route Handler sensível revalida a sessão e a permissão via
  `src/permissions/permissions.ts` antes de tocar o banco — nunca confia em o que a UI esconde.

## Logout

`signOut()` do NextAuth invalida o JWT no client; o backend não mantém sessão persistida.
Login/logout de ações administrativas sensíveis (criar ponto, mudar coordenadas/raio, gerar QR)
são gravados em `AuditLog` (ver `src/app/(admin)/actions.ts`).

## Segredos

- `NEXTAUTH_SECRET` assina o JWT — nunca exposto ao frontend, lido apenas em `authOptions`
  (código server-only).
- Senha nunca trafega em texto puro além do POST de login sobre HTTPS/TLS em produção; no banco
  fica apenas o hash bcrypt.
