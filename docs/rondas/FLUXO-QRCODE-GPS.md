# Fluxo de Leitura de QR Code + Validação por GPS

## Cadastro do ponto (ADMIN/GESTOR)

1. Em `/points`, o gestor cadastra um `PatrolPoint` informando unidade, nome, raio (metros) e
   coordenadas — pode clicar em **"Capturar minha localização atual"**, que usa
   `navigator.geolocation.getCurrentPosition` no navegador para preencher lat/lng automaticamente
   (o gestor deve estar fisicamente no local ao cadastrar).
2. Ao salvar (`createPatrolPointAction`), o backend cria o ponto e imediatamente gera um
   `QrCode` com um token opaco aleatório (`crypto.randomBytes(24).toString("hex")`).
3. A imagem do QR é renderizada com a lib `qrcode` (`renderQrCodeImage`) e pode ser baixada/
   impressa para fixar no local físico do ponto.
4. É possível gerar um novo QR a qualquer momento (`generateNewQrAction`): o token anterior é
   desativado (`active=false`), não apagado — preserva o histórico de `PatrolRecord` antigos.

## Leitura pelo vigilante

1. Em `/seguranca/ler-qr`, o botão abre a câmera via `html5-qrcode`.
2. Ao decodificar o QR, o app obtém o **token opaco** (nenhum dado de localização está no QR).
3. Em seguida chama `navigator.geolocation.getCurrentPosition` para capturar lat/lng/accuracy
   do dispositivo.
4. Envia `POST /api/patrol/submit { token, lat, lng, accuracy }`.

## Validação no backend (`src/patrol/patrolService.ts`)

Ordem de verificação (a primeira que falhar decide o status final e é a única gravada):

1. **Usuário bloqueado** → rejeita antes de qualquer consulta.
2. **QR existe, está ativo e o ponto está ativo** → senão `INVALID_QR`.
3. **QR pertence à unidade do vigilante** (quando o vigilante tem unidade fixa) → senão
   `INVALID_QR`.
4. **Coordenadas válidas** (`hasValidCoordinates`) → senão `GPS_UNAVAILABLE`.
5. **Distância Haversine** entre `(lat, lng)` enviados e `(latitude, longitude)` cadastrados no
   ponto — **sempre recalculada no servidor**, nunca aceita a distância do cliente.
6. **Duplicidade**: mesmo `guardId` + `patrolPointId` com um `PatrolRecord` criado nos últimos
   60 segundos → `DUPLICATE`.
7. **Acurácia do GPS** (`accuracy`) acima de 100 metros → `LOW_ACCURACY` (a tentativa é
   registrada, mas não conta como válida).
8. **Distância > `radiusMeters` do ponto** → `OUT_OF_RANGE` (a resposta informa quantos metros
   faltam).
9. Se passou em tudo → `VALIDATED`.

Em **todos** os casos um `PatrolRecord` é criado com o status resultante — essa tabela é, por si
só, o log de auditoria de rondas (sucesso e falha).

## Resposta ao vigilante

A tela mostra "LOCALIZAÇÃO VALIDADA" (verde) quando `VALIDATED`, ou a mensagem específica do
motivo de falha (ex.: "fora da área, faltam 42m") em qualquer outro status.
