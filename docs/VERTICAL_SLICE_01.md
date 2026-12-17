# Vertical Slice 01 — Praça Sete: primeira perseguição

## Objetivo
Definir uma fatia pequena, testável e fiel ao jogo pretendido: uma pessoa controla um sobrevivente em terceira pessoa; um antagonista controlado por IA patrulha, percebe ruídos/visão e inicia perseguição; o sobrevivente pode correr, esconder-se e completar um objetivo simples para escapar.

## Limite desta entrega
Este documento é especificação de implementação, não uma alegação de que a fase já existe. O repositório ainda não contém um projeto completo de engine (não há `*.uproject`, `ProjectSettings/ProjectVersion.txt`, cenas/níveis ou configuração de pacotes), nem executável de jogo.

## Cenário
- Primeiro recorte: Praça Sete, com o obelisco como marco visual e vias de conexão.
- Escala humana e navegação coerente; quarteirão representativo, não a cidade inteira.
- Arte final: fachadas e calçadas com geometria, materiais PBR, iluminação noturna, sombras e reflexos; blockout só para validar escala e fluxo.
- O cenário deve ser construído com referências verificáveis. As imagens conceituais existentes não substituem levantamento geográfico.

## Loop jogável
1. Iniciar a partida e receber objetivo claro.
2. Explorar o quarteirão e localizar um item/ação que ajude a escapar.
3. O antagonista patrulha e investiga estímulos; visão bloqueada por paredes/obstáculos.
4. Ao detectar o jogador, perseguir a última posição conhecida, sem onisciência.
5. O sobrevivente administra stamina, quebra linha de visão e usa esconderijo.
6. Concluir objetivo e alcançar saída; falhar resulta em captura e opção de reiniciar.

## Requisitos funcionais de aceite
- Movimento third-person com câmera orbitável e colisão estável.
- Sprint consome stamina; recuperação ocorre ao caminhar/parar.
- IA com estados Patrol, Investigate, Chase, Search e Return.
- Percepção por distância, cone de visão, obstrução e ruído; perda de visão leva à última posição conhecida.
- Um esconderijo funcional com entrada/saída e regra explícita de detecção.
- Um objetivo interativo e uma condição de vitória/derrota.
- Interface mínima: objetivo, stamina, estado da partida e interação contextual.
- Áudio direcional para passos, alerta e proximidade do antagonista.
- Teste automatizado ou reproduzível para cada transição crítica.

## Fora do primeiro recorte
Multiplayer online, editor de personagens, três mapas completos, bots de sobreviventes, progressão, loja e publicação pública. Esses itens só entram depois de validar a experiência central e a arquitetura de engine.

## Portões de qualidade
1. **Engine:** escolher somente após abrir projeto executável e comparar prova técnica nos alvos Web/Android/iOS; documentar versão e renderer.
2. **Jogabilidade:** jogar do início ao fim com controles comuns; não usar screenshots para substituir teste.
3. **IA:** comprovar linha de visão bloqueada, investigação da última posição e recuperação de navegação.
4. **Arte:** capturas reais do jogo em execução, com build, dispositivo/perfil e resolução identificados.
5. **Desempenho:** medir frame time, memória e temperatura em hardware-alvo; não prometer FPS sem medição.
6. **Web:** validar carregamento e controles em navegador; multiplayer exige serviço de rede separado.

## Próxima ação técnica
Inspecionar o ambiente de desenvolvimento disponível para confirmar se é possível criar/compilar projeto Unreal ou Unity. O estado atual do GitHub, por si só, não fornece editor de engine nem runtime para produzir capturas verdadeiras. Não criar imagens conceituais como se fossem capturas do jogo.
