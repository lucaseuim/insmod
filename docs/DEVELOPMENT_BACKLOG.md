# Backlog técnico executável

## Prioridade 0 — Fundação de engine
- [ ] Confirmar no ambiente do desenvolvedor/editor se a engine alvo e o SDK estão instalados.
- [ ] Criar o projeto completo da engine escolhida, com versão e renderer fixados em metadados.
- [ ] Importar os scripts de sobrevivente e atmosfera, atualizar APIs conforme a versão e compilar.
- [ ] Criar uma cena inicial com personagem, câmera, chão, colisões e luz.

## Prioridade 1 — Primeiro loop contra IA
- [ ] Implementar máquina de estados do antagonista: Patrol, Investigate, Chase, Search e Return.
- [ ] Implementar sensores de visão (cone + obstáculos) e audição baseada em eventos.
- [ ] Implementar stamina, esconderijo, item de objetivo e saída.
- [ ] Testar vitória, captura, perda de linha de visão e reinício.

## Prioridade 2 — Prova de arte de Praça Sete
- [ ] Reunir e versionar referências fotográficas/geográficas licenciadas.
- [ ] Criar quarteirão representativo com fachadas e calçadas modeladas, materiais PBR e marcos identificáveis.
- [ ] Implementar iluminação noturna e reflexos sem sacrificar leitura do jogador.
- [ ] Capturar a cena dentro do runtime e comparar ângulos com as referências.

## Prioridade 3 — Rede e plataformas
- [ ] Escolher modelo de autoridade do servidor e tecnologia de rede.
- [ ] Criar teste de dois clientes com sincronização verificável.
- [ ] Medir pacote, memória e frame time nos alvos Web/Android/iOS.
- [ ] Só então iniciar backend de salas e publicação.

## Regra
Uma caixa só pode ser marcada concluída com commit e evidência (teste, log, build ou captura real). A presença de scripts ou documentação não significa funcionalidade pronta.
