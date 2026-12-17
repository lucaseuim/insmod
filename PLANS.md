# PLANS.md — Plano de desenvolvimento

## Decisão técnica inicial
**Revisão de arquitetura: Unreal Engine 5 passa a ser a candidata prioritária**, pois a referência direta do usuário é Halloween: The Game, cujo material oficial descreve UE5, sandbox de terror e multiplayer assimétrico 1v4. A escolha ainda não está validada para o alvo Android/iOS. Fazer uma prova de build e desempenho mobile antes de congelar a engine. Unity 6 + URP permanece alternativa apenas se a prova UE5 não cumprir os limites mobile.
1. Unreal Engine 5: candidata prioritária para fidelidade visual, iluminação e pipeline 3D de alto realismo; testar tamanho, memória, temperatura, FPS e build Android/iOS antes de confirmar.
2. Unity 6 + URP: alternativa caso UE5 não alcance metas mobile.
3. Godot: somente reconsiderar se as duas opções anteriores forem inviáveis.

A decisão deve registrar versão, renderer, plugins, requisitos mínimos, custo/licenças e prova de build em Android/iOS. Não migrar depois sem decisão documentada.

## Fases
### F0 — Fundação e auditoria
- [x] Documentar escopo, critérios e regras de preservação.
- [x] Validar localmente o pacote de referências (os binários ainda aguardam upload ao GitHub).
- [ ] Verificar integridade do pacote e registrar saída.
- [x] Registrar base estrutural Unity 6000.0.32f1, manifesto de pacotes e cena inicial (ainda sem validação no Editor).\n- [ ] Confirmar engine e ferramentas de build disponíveis.
- [ ] Definir identidade original do antagonista e licenças.

### F1 — Vertical slice de qualidade
- [ ] **Gate visual obrigatório:** não considerar o slice aprovado com primitivas/blockout; exigir personagem humano detalhado, quarteirão com fachadas PBR, iluminação noturna, sombras e reflexos; registrar capturas reais de execução.
- [x] Criar estrutura inicial de projeto Unity 6 com URP e AI Navigation declarados.\n- [ ] Abrir no Editor, resolver pacotes, configurar renderer URP e validar Android/iOS.
- [x] Criar scripts iniciais de atmosfera, sobrevivente e greybox da Praça Sete.
- [ ] Um quarteirão jogável com geometria 3D, materiais PBR, iluminação e colisão.
- [ ] Personagem third-person com animações e câmera funcionais.
- [ ] Capturas reais de execução e inspeção visual.

### F2 — Mapa e exploração
- [ ] Base geográfica e topográfica documentada.
- [ ] Praça Sete, Pampulha e Rua Sapucaí reconstruídas em 3D.
- [ ] Interiores, portas, esconderijos, navegação, colisões e streaming por região.
- [ ] Três vistas em execução por mapa e comparação com referências.

### F3 — Gameplay
- [ ] Stamina, perseguição, lanterna, esconderijos e interação.
- [ ] Objetivos variados, itens, ferimentos, resgate e áudio espacial.
- [ ] Bots com navegação e IA comportamental.

### F4 — Multiplayer
- [ ] Arquitetura servidor/autoritativa e protocolo definidos.
- [ ] Lobby, salas públicas/privadas, convites e seleção de mapa.
- [ ] Sorteio de papéis e sincronização entre dois ou mais clientes.
- [ ] Reconexão, latência, validação anti-cheat básica e testes de carga.

### F5 — Personalização e mobile
- [ ] Editor de rosto/cabelo/pele/roupa/calçado/acessório.
- [ ] Persistência local e/ou conta segura.
- [ ] Controles touch e acessibilidade.
- [ ] LOD, culling, instancing, compressão e carregamento progressivo.
- [ ] Presets Low/Medium/High/Ultra e perfil térmico/bateria.

### F6 — Qualidade e publicação
- [ ] Testes automatizados e manuais.
- [ ] Builds Android e iOS assináveis.
- [ ] Testes em dispositivos reais com métricas de FPS, memória, temperatura e bateria.
- [ ] Auditoria de licenças, privacidade, segurança e conteúdo.
- [ ] Aprovação visual final pelo usuário.

## Critérios de conclusão
O jogo só pode ser chamado de final quando mapas, gameplay, multiplayer real, bots, personalização e builds mobile passarem pelos critérios acima. Uma demo ou vertical slice deve ser rotulada claramente como tal.


## F7 — Versão Web e publicação no site
- [ ] Criar build Web jogável da vertical slice (não apenas página promocional).
- [ ] Implementar controles de teclado/mouse e suporte touch responsivo.
- [ ] Configurar carregamento, tela inicial, opções gráficas e compatibilidade dos navegadores.
- [ ] Definir hosting e domínio; GitHub Pages pode hospedar a página e os artefatos estáticos, desde que o tamanho e a tecnologia sejam compatíveis.
- [ ] Integrar multiplayer online real com backend acessível pela Web, TLS/WSS e autenticação segura.
- [ ] Testar a build em navegadores desktop e mobile, incluindo carregamento, latência, desconexão e uma partida com dois clientes.
- [ ] Publicar link público somente após validação.
- [ ] Manter builds Android/iOS separadas, com testes em dispositivos reais.
