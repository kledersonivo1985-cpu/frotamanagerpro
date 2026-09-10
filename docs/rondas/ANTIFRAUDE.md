# Antifraude

O sistema assume que o cliente (navegador/celular do vigilante) é **não confiável**. Todas as
defesas abaixo rodam no backend.

## Defesas implementadas no MVP

1. **QR é só um token opaco.** Não é possível "fabricar" uma leitura válida sem escanear o QR
   físico real, pois o token não carrega coordenadas — mesmo que alguém fotografe/copie o texto
   do QR, ainda precisa estar fisicamente perto do ponto para a distância bater.
2. **Distância recalculada sempre no servidor** (Haversine), nunca aceita o valor computado no
   app do vigilante.
3. **Raio de tolerância configurável por ponto** (`radiusMeters`) — compensa imprecisão normal
   de GPS sem abrir brecha grande demais.
4. **Rejeição por baixa acurácia de GPS** (`accuracy > 100m`): útil contra GPS mockado de forma
   grosseira ou sinal ruim indoor; a tentativa é registrada como `LOW_ACCURACY` mas não conta
   como ronda válida.
5. **Anti-duplicidade**: bloqueia leituras repetidas do mesmo ponto pelo mesmo vigilante em menos
   de 60 segundos (`DUPLICATE`) — evita "ronda em rajada" sem se deslocar entre pontos.
6. **QR vinculado à unidade do vigilante**: um vigilante não pode validar ronda em ponto de outra
   unidade que não é a sua (`INVALID_QR`).
7. **Bloqueio de usuário** (`User.blocked`): usuário bloqueado é impedido de registrar qualquer
   ronda antes mesmo de qualquer outra validação.
8. **Toda tentativa fica registrada**, válida ou não — dá visibilidade ao gestor de tentativas
   suspeitas (muitos `OUT_OF_RANGE`/`INVALID_QR` do mesmo vigilante, por exemplo).

## Reservado para próximas etapas (roadmap)

- **`OUT_OF_SEQUENCE`**: validar que os pontos são lidos na ordem cadastrada (`PatrolPoint.order`)
  dentro de uma janela de tempo esperada.
- **`SUSPECTED_FRAUD`**: heurísticas como velocidade implausível entre dois pontos consecutivos
  (deslocamento impossível no tempo decorrido), padrões repetidos de coordenadas idênticas
  (indício de GPS spoofing fixo), ou muitos `LOW_ACCURACY`/`OUT_OF_RANGE` seguidos.
- **Exigência de foto no ponto** (`PatrolPoint.requirePhoto` já existe no schema, fluxo de upload
  ainda não implementado).
- **QR dinâmico/rotativo** (token com expiração curta) para dificultar reprodução de QR
  fotografado remotamente.
