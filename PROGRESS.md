# PROGRESS.md — Registro de progresso

## 2026-12-17 — Sessão inicial de fundação
- Identificada a conta GitHub conectada e os repositórios acessíveis.
- `lucaseuim/insmod` e `lucaseuim/lucaseuim` estavam vazios; nenhum projeto anterior para retomar.
- Selecionado `lucaseuim/insmod` para iniciar a fundação.
- Inspecionado o ZIP `Belo_Horizonte_Referencias_Codex.zip`: três composições conceituais, três recortes por mapa, instruções e verificador.
- Executado localmente `python3 referencias_bh_codex/scripts/verificar_referencias.py`: OK, seis imagens preservadas.
- Inspecionada a imagem PNG do antagonista (186×526, transparência); SHA-256 registrado em REFERENCIAS_VISUAIS.md.
- Criados README.md, AGENTS.md, PLANS.md e REFERENCIAS_VISUAIS.md.
- **Limitação desta sessão:** o conector GitHub usado não permite transferir diretamente os bytes dos PNGs/ZIPs locais para o repositório. Os binários ainda não estão versionados; o índice registra os nomes, hash e resultado de validação. Não afirmar que o Codex já consegue abrir os PNGs dentro do repositório.
- Ainda não configurada engine; não existe cena 3D, lógica de jogo, multiplayer, bots ou build mobile.
- Não houve teste de renderização ou inspeção de capturas de execução nesta sessão.

## 2026-12-17 — Primeiros scripts enviados ao GitHub
- Criado `.github/workflows/validate-project.yml` com verificação dos documentos e detecção explícita da ausência do projeto Unity.
- Criados `Assets/Scripts/Environment/NightAtmosphere.cs`, `Assets/Scripts/Player/SurvivorController.cs` e `Assets/Scripts/World/PracaSeteGreybox.cs`.
- Esses scripts são base técnica inicial: névoa/iluminação, movimento e stamina, e bloco cinza procedural com obelisco/vias. O mapa é placeholder de escala, não arquitetura realista.
- Não foram compilados pelo Unity nem renderizados. Nenhuma screenshot de gameplay existe ainda.
- A workflow não afirma que o build do Unity passou; ela detecta se o projeto ainda está ausente.

## Próximas ações
1. Transferir os PNGs originais para o repositório, sem modificá-los, e executar o verificador na raiz do projeto.
2. Definir engine com base em prova técnica mobile e capacidade real do ambiente.
3. Criar projeto base e cena third-person de teste.
4. Registrar capturas reais e métricas antes de avançar para o mapa completo.

## Riscos e pendências
- A imagem enviada remete a Ghostface, personagem protegido; autorização/licenciamento necessário para uso comercial. Até então, desenvolver antagonista original sem copiar elementos protegidos integralmente.
- Imagens de referência dos mapas são conceituais, não fotos nem levantamentos geográficos.
- O pacote visual não contém engine, código 3D ou cenário jogável.
- Qualidade de referência GTA V é uma meta estética; desempenho mobile e hardware disponível podem impor compromissos que devem ser medidos, não presumidos.


## 2026-12-17 — Reforço de direção artística
- Usuário reiterou que o requisito é gráfico 3D realista.
- Atualizado AGENTS.md para tornar o realismo cinematográfico obrigatório e limitar blockout a uso técnico interno.
- Atualizado PLANS.md com gate visual de aprovação para o primeiro vertical slice.
- Sem alteração de engine ou alegação de captura executável; a aparência final ainda não está implementada/validada.


## 2026-12-17 — Referência de gameplay esclarecida
- Usuário esclareceu que a inspiração é **Halloween: The Game**.
- Consultada a página oficial/loja: descreve sandbox assimétrico 1v4, um jogador como assassino, sobreviventes que alertam autoridades e resgatam moradores, NPCs reativos e Unreal Engine 5. Fonte: https://store.steampowered.com/app/3219630/Halloween/
- Atualizado AGENTS.md, PLANS.md e README.md: gameplay passa a seguir esse modelo de sandbox assimétrico, preservando Belo Horizonte e identidade própria.
- UE5 passa a ser candidata prioritária pela referência de qualidade e gameplay; nenhuma engine foi validada em build mobile ainda.


## 2026-12-17 — Escopo de publicação confirmado
- Usuário confirmou que quer que o jogo seja criado e publicado em um site para jogar via navegador.
- README, PLANS e AGENTS atualizados com entrega Web jogável + builds Android/iOS separadas.
- Nenhum site foi publicado nesta sessão: ainda não existe build Web executável, cena Unity/Unreal compilada ou backend multiplayer.
- GitHub Pages pode servir arquivos estáticos de uma build Web, mas hospedagem do servidor multiplayer é componente separado.

## 2026-12-17 — Revisão da publicação do site
- Confirmado que a conta consegue ler e escrever no repositório e que os arquivos HTML/CSS/JS estão presentes.
- A API informa uma branch padrão com nome não convencional. A workflow de publicação anterior escutava somente main e master; portanto, não havia evidência de que disparasse nessa branch.
- Ainda não há confirmação de Pages ativado, deployment ou URL live.
- Página atual é institucional/placeholder; ainda não há WebGL/Unreal/Unity build. O botão de jogar permanece desativado corretamente.
- Próxima correção: ajustar gatilho do workflow para qualquer branch e validar o deploy pelo GitHub Actions. Partidas online exigirão backend separado.

 
## 2026-12-18 — Demo Web jogável (primeiro loop de jogo)
- Atualizada a página `site/index.html` para incorporar uma área de jogo com HUD, controles e instruções.
- Implementado em `site/app.js` um protótipo 2D de navegador: movimento com teclado/toque, colisão com obstáculos, perseguidor que segue o jogador, coleta de três fusíveis, saída, limite de tempo, lanterna e reinício.
- Atualizado `site/styles.css` para área de jogo responsiva e comandos touch.
- O protótipo é funcional em canvas 2D, mas não é a versão 3D realista, não contém multiplayer e não foi testado em dispositivo/navegador nesta sessão.
- Próxima etapa: testar execução real em navegador e então substituir a IA simples por percepção com obstáculos/estados e avançar o mapa 3D após a prova de engine.


## 2026-12-18 — Navegação da IA e corrida
- Substituída a perseguição em linha reta por busca de caminho em grade (BFS), permitindo contornar paredes e obstáculos.
- Adicionada corrida com SHIFT/ESPAÇO e fôlego que diminui ao correr e recupera ao caminhar/parar.
- HUD atualizado para mostrar o fôlego restante.
- Alterações ainda dependem de teste no navegador; IA segue simples, sem percepção visual ou estados avançados.


## 2026-12-18 — Otimização de desempenho da demo web
- Fundo estático (grade, obstáculos e saída) agora é desenhado uma vez e reutilizado como camada em cache, em vez de redesenhado a cada frame.
- Renderização visual limitada a aproximadamente 30 FPS para reduzir carga em celulares; simulação mantém delta de tempo e o cronômetro passou a usar tempo real decorrido.
- Busca de caminho do perseguidor passou a ser recalculada em intervalo de 450 ms, em vez de dezenas de vezes por segundo.
- Alterações enviadas ao GitHub; ainda precisam de teste no aparelho/navegador do usuário para medir o ganho real.


## 2026-12-18 — Cine Theatro Brasil na Praça Sete (referência do usuário)
- Usada a foto enviada pelo usuário como referência visual do Cine Theatro Brasil, na Praça Sete.
- Adicionado ao cenário 2D Canvas um marco art déco estilizado com vitrais verticais iluminados, marquise e letreiro; a área também funciona como obstáculo para movimento e navegação da IA.
- Reposicionados os fusíveis para evitar que apareçam dentro do edifício.
- Isto é uma representação 2D simplificada, não um modelo 3D nem uma reprodução arquitetônica fiel. A foto original permanece como referência; não foi incorporada como textura no build.


## 2026-12-18 — Primeiro modelo 3D interativo do Cine Theatro Brasil
- Adicionada seção 3D no site usando Three.js, com geometria procedural: torre curva art déco, embasamento, platibandas, vitrais coloridos verticais, frisos metálicos, marquise, portas e letreiro iluminado.
- A visualização permite girar o edifício por arrasto e aproximar/afastar com rolagem; o modelo é renderizado em WebGL e carrega Three.js pelo CDN jsDelivr.
- Trata-se de um modelo 3D estilizado criado a partir da foto de referência, não de uma reconstrução arquitetônica medida nem ainda de uma integração com a arena jogável 2D.
- A renderização depende de WebGL e conexão ao CDN; ainda precisa ser testada em navegadores/dispositivos reais.


## 2026-12-18 — Entrada para jogar com amigos e controles de áudio
- Hero do site agora oferece acesso direto a jogar sozinho, jogar com amigos e configurar áudio.
- Seção de áudio inclui ativação/desativação, controle de volume e sons sintetizados localmente com Web Audio API (ambiente contínuo, efeito ao coletar fusível e efeito ao ser capturado); não depende de arquivos de música externos.
- Seção de amigos ficou mais destacada com atalhos para criar partida e voltar ao modo solo; mantém o cadastro e sorteio local já existentes.
- Limitação explícita: ainda não há multiplayer de rede em tempo real, convites sincronizados ou chat de voz entre aparelhos. A sala atual é apenas uma prévia local.


## 2026-12-18 — Sala online P2P experimental
- Substituída a lista de nomes local por fluxo de anfitrião/convidado usando PeerJS e WebRTC DataChannels, com servidor público PeerJS apenas para sinalização.
- Anfitrião cria sala e compartilha seu ID; amigos informam nome e ID para entrar de outros aparelhos. Lista de participantes atualiza em rede, com limite de cinco jogadores.
- Anfitrião sorteia o assassino; cada participante recebe somente o próprio papel por mensagem direta.
- Limitação: isto implementa sala online e sorteio, não sincronização da partida em tempo real. O personagem, inimigo, mapa e objetivos ainda rodam apenas no aparelho local. A conexão depende do serviço público PeerJS e de navegadores compatíveis com WebRTC; requer teste prático em redes/dispositivos distintos.


## 2026-12-18 — Lobby online com confirmação de prontidão
- Adicionado botão de prontidão para anfitrião e convidados; a lista da sala diferencia participantes prontos e aguardando.
- O anfitrião recebe os estados de prontidão pela conexão P2P e só pode iniciar/sortear quando todos os participantes conectados confirmarem.
- O sorteio agora envia o evento coordenado de início e o papel individual para cada convidado; a interface bloqueia alterações de prontidão após o início.
- Escopo entregue: coordenação de lobby e evento de início. **Ainda não existe sincronização de posição, física, inimigo, fusíveis, cronômetro ou resultado da partida**; o canvas 2D continua sendo simulação local em cada dispositivo.
- Não foi possível executar teste real com dois aparelhos/navegadores nesta sessão. O PeerJS depende de conectividade externa e WebRTC.


## 2026-12-18 — Habilidades experimentais do assassino e sinal de região
- Criada seção de habilidades do assassino no protótipo solo: Rastreador destaca uma região temporariamente e Investida aumenta a velocidade do perseguidor por curto período, com recarga.
- Implementado detector de imobilidade: se o sobrevivente controlado localmente permanecer praticamente no mesmo ponto por cinco minutos, a região/setor correspondente recebe destaque vermelho e uma mensagem de rastro.
- O mapa atual é um canvas abstrato com setores de jogo, não um mapa geográfico real de bairros de Belo Horizonte. Os nomes/setores são rótulos provisórios e precisam ser substituídos por polígonos reais quando o mapa urbano for integrado.
- Limitação importante: a lógica está no protótipo local e usa um único sobrevivente simulado. Não identifica outros jogadores reais na sala P2P, pois a sincronização de posição multiplayer ainda não existe. Habilidades também ainda não são transmitidas pela rede.
- Alteração não testada em sessão de navegador com vários clientes; os cinco minutos são medidos pelo tempo decorrido da aba em execução.


## 2026-12-18 — Primeiro ataque causa ferimento e permite fuga com kit médico
- O primeiro contato com o assassino agora fere o sobrevivente em vez de encerrar imediatamente a partida: há recuo, perda de fôlego e velocidade de movimento reduzida.
- Foi adicionado um kit médico coletável no mapa. Depois de coletá-lo, o jogador pode tocar em “Usar kit médico” para tratar o ferimento e continuar a fuga.
- Um novo ataque depois do primeiro ferimento ainda captura o sobrevivente; há um breve intervalo de proteção para evitar colisões repetidas no mesmo instante.
- O kit é consumível e único nesta versão de demonstração. O comportamento ainda é local e não está sincronizado entre os participantes da sala online.


## 2026-12-18 — Janela de vidro quebrável e salto
- Adicionada uma janela de vidro interativa no mapa da demo 2D. Ao se aproximar, o jogador pode pressionar E no teclado ou tocar no botão contextual.
- O primeiro salto quebra o vidro e atravessa a abertura, consumindo mais fôlego; depois de quebrada, a janela continua atravessável e o botão permite saltar novamente com custo menor.
- A colisão da janela bloqueia a passagem enquanto o vidro está intacto e deixa de bloquear após a quebra. A janela volta ao estado intacto ao reiniciar a partida.
- É uma mecânica experimental local da demo; ainda não sincroniza o estado da janela entre jogadores online e não é uma janela 3D física.



## 2026-12-18 — Primeira etapa de sincronização P2P e base do modo espectador
- A sala agora retransmite estados de posição dos participantes conectados: o anfitrião agrega as posições e envia snapshots aos clientes aproximadamente a cada 100 ms.
- O canvas mostra os outros sobreviventes conectados e destaca o participante selecionado para espectar.
- Quando o jogador conectado é capturado ou o tempo acaba, abre-se a área de espectador com seletor de sobreviventes ainda ativos.
- Limitação desta etapa: trata-se de sincronização de posição/estado de vida para visualização no mapa 2D. A lógica de movimento, assassino, fusíveis, janela, kit médico, cronômetro e vitória ainda não é autoritativa e compartilhada; cada aparelho ainda executa sua própria simulação local. O seletor acompanha a posição recebida, mas não é ainda uma câmera individual 3D nem um multiplayer completo.
- Não houve teste com múltiplos dispositivos nesta alteração; é necessário validar a conexão P2P em navegadores e redes diferentes antes de considerar esta etapa aprovada.



## 2026-12-18 — Sincronização inicial da partida entre clientes
- Ampliado o estado compartilhado enviado pelo anfitrião: posições dos participantes, posição do assassino, coleta dos fusíveis, cronômetro, estado da janela e disponibilidade do kit médico.
- Convidados enviam seus comandos de movimento ao anfitrião; o anfitrião aplica o movimento remoto e retransmite snapshots da partida. O jogador com papel de assassino controla o perseguidor, enquanto, na ausência de um assassino humano, o perseguidor segue sobreviventes ativos.
- A seleção de espectador agora centraliza o mapa 2D no sobrevivente escolhido, além de destacá-lo visualmente.
- O anfitrião preserva estados de eliminação/ferimento ao receber atualizações posteriores do cliente, evitando que uma mensagem de movimento reative um jogador eliminado.
- Limitações: esta é uma primeira sincronização experimental, ainda sem servidor dedicado, interpolação de rede, validação antitrapaça, física determinística ou testes de carga. Colisões e eventos ainda não cobrem todos os casos (incluindo todos os poderes e a lógica completa do assassino). A partida requer teste real com dois ou mais dispositivos antes de ser considerada estável.



## 2026-12-18 — Câmera 3D experimental do modo espectador
- A visualização Three.js do Cine Theatro Brasil agora alterna para uma arena 3D simplificada quando o espectador seleciona um sobrevivente.
- Os jogadores recebidos pela sala são representados por avatares 3D provisórios; o selecionado recebe um marcador e a câmera acompanha sua posição com suavização. O usuário pode arrastar a tela para orbitar a câmera.
- Ao sair do modo espectador, a visualização retorna ao modelo 3D do Cine Theatro Brasil.
- Limitações: os avatares são cápsulas provisórias, não personagens animados; o cenário é uma arena de blocos, não a cidade final; a posição depende do snapshot P2P experimental e não há interpolação de movimento de alta qualidade. Ainda precisa de teste em dispositivos reais com dois ou mais clientes.


## 2026-12-18 — Praça Sete 3D chuvosa (câmera de espectador)
- Substituída a arena geométrica provisória exibida no modo espectador por uma cena urbana 3D procedural inspirada na referência enviada: pista molhada com brilho/reflexo, calçadas, fachadas altas com janelas iluminadas, lojas, letreiro de drogaria, postes com luzes e obelisco.
- Adicionada chuva animada e câmera em terceira pessoa que acompanha o sobrevivente selecionado.
- Avatares continuam sendo modelos humanos procedurais simples (cabeça, tronco, braços e pernas), sem modelos realistas, roupas detalhadas ou animações de caminhada/corrida. A cena não é uma reconstrução geográfica/arquitetônica exata da Praça Sete; é um cenário 3D conceitual para validar linguagem visual e câmera.
- O Cine Theatro Brasil continua como visualização separada quando o modo espectador está desligado.
- Commit: 6b20332a0cb453c0610d08f7b21bfcf742001f82. Aguardando validação/publicação pelo GitHub Actions.


## 2026-12-18 — Avatares procedurais e ciclo de movimento 3D
- Refinados os avatares do modo espectador com silhueta humana em partes (cabeça, cabelo, pescoço, tronco, roupa, braços, mãos, pernas e botas), em vez de cápsulas simples.
- Adicionado ciclo procedural de braços e pernas baseado no deslocamento recebido entre snapshots; o movimento é uma animação simplificada, não captura de movimento nem animação realista.
- Ainda faltam modelos humanos GLB licenciados, rig profissional, animações dedicadas de caminhada/corrida/captura e integração completa dos controles em 3D. A cena é uma etapa visual experimental.
- Commit de código: a23b78cea9d086b8308c4c0233c41f1ea729b31f.


## 2026-12-18 — Detalhamento visual da Praça Sete 3D
- Adicionada textura procedural de asfalto com granulação, variações e marcas; material recebe mapa de relevo leve.
- Adicionadas poças com material físico brilhante para sugerir reflexos de iluminação no piso molhado.
- Acrescentados semáforos e placa urbana para reforçar escala e leitura de rua.
- Continua sendo uma cena procedural estilizada: não usa fotogrametria, texturas fotográficas da Praça Sete nem modelos 3D licenciados de edifícios/personagens. A aparência foi enriquecida, mas ainda não equivale ao screenshot realista de referência.
- Commit da cena: 95aa5b9fe36659cfeab7362c94db34168f02fa06.


## 2026-12-18 — Fachadas e mobiliário urbano 3D
- Acrescentados detalhes arquitetônicos procedurais nas fachadas: faixas de pavimento, pilastras, sacadas e guarda-corpos, condensadoras de ar e marquises.
- Adicionadas árvores em canteiros e veículos estacionados modelados proceduralmente para reforçar escala e profundidade da avenida.
- Esses objetos são geometria procedural, não modelos fotogramétricos ou assets realistas de catálogo. A cena segue como protótipo 3D experimental; a jogabilidade principal ainda não foi migrada integralmente para 3D.
- Commit da cena: 3a43531d4eaa429e91345bbfd37ee618d7946ac7.
