# AGENTS.md — Regras do projeto

## Objetivo
Desenvolver um jogo de terror e sobrevivência multiplayer em terceira pessoa, ambientado em regiões reconhecíveis de Belo Horizonte, para Android e iOS.

## Regras de execução
- Inspecione o estado atual antes de alterar arquivos. Preserve trabalho existente e registre decisões estruturais.
- Não apresente protótipo, mockup, screenshot conceitual ou imagem estática como jogo final ou cenário 3D jogável.
- Multiplayer deve usar comunicação real entre clientes; não simular sincronização. Testar com pelo menos dois clientes.
- Não afirmar que funciona em Android/iPhone sem build e testes correspondentes.
- Não alegar 30–60 FPS sem medições em dispositivos identificados.
- Não usar low-poly/cartoon como acabamento final.
- Recursos pagos não devem ser comprados. Verificar licenças, atribuições e direitos autorais antes de integrar assets.
- Não copiar personagens protegidos de filmes para distribuição comercial sem autorização/licença. Enquanto isso, usar apenas referência visual para um antagonista original, sem reproduzir identidade protegida.
- Registrar evidências e pendências em PROGRESS.md; atualizar PLANS.md quando decisões de arquitetura mudarem.
- Não alegar execução autônoma prolongada ou trabalho em background. Cada sessão deve registrar o que efetivamente foi feito.

## Direção visual
Realismo 3D cinematográfico, escala humana, arquitetura brasileira reconhecível, superfícies PBR, iluminação noturna, asfalto úmido, chuva e neblina com orçamento gráfico adaptativo. Referências devem ser preservadas, não usadas como fundos/skyboxes.

## Pacote de referências de Belo Horizonte
As regras detalhadas em `referencias_bh_codex/AGENTS.md` são obrigatórias e complementares. Não apagar nem sobrescrever conteúdo desse pacote. Execute:
```bash
python3 referencias_bh_codex/scripts/verificar_referencias.py
```
Regiões: Praça Sete (obelisco e cruzamento Amazonas/Afonso Pena), Pampulha (Lagoa e Igreja São Francisco de Assis), Rua Sapucaí (mirante, desnível e ferrovia). Validar geometria com fontes geográficas confiáveis; referências conceituais não são levantamento arquitetônico.

## Escopo funcional mínimo
- Partidas online a partir de dois jogadores; lobby público/privado e convites.
- Seleção aleatória do assassino, sobreviventes, bots opcionais.
- Perseguição, esconderijos, stamina, lanternas, portas, coleta, objetivos, ferimentos e resgate.
- Bots com navegação e comportamento testáveis.
- Editor de personagem com persistência.
- Controles touch e opções gráficas Low/Medium/High/Ultra.

## Critérios de qualidade
Nenhuma etapa é concluída sem build/teste observável apropriado. Capturas devem vir diretamente da execução e ser guardadas fora da pasta de referências. Para cada mapa, exigir três pontos de vista, colisões, navegação, marcos arquitetônicos e comparação com referências. Para multiplayer, provar dois clientes em rede. Para mobile, testar aparelhos físicos ou emuladores claramente identificados e registrar limites.


## Requisito visual reforçado — obrigatório
- A meta de arte final é realismo 3D cinematográfico, com referência de qualidade GTA V; não é uma meta substituível por low-poly, toon ou blocos.
- Greybox/primitivas são permitidos apenas como ferramenta interna temporária para validar escala, colisão e fluxo. Não publicar nem mostrar como resultado visual final.
- Antes de aprovar cada mapa, exigir fachadas e interiores com geometria arquitetônica, materiais PBR, iluminação fisicamente plausível, reflexos, sombras, chuva/neblina quando apropriado e vegetação/elementos urbanos reconhecíveis.
- Personagens finais devem usar modelos humanos detalhados, proporções naturais, rostos/cabelos/roupas de qualidade e animações capturadas ou cuidadosamente ajustadas.
- Avaliar o resultado por screenshots capturadas diretamente no Unity em execução; cada imagem deve identificar build, dispositivo/perfil gráfico e resolução. Conceitos e renders offline devem ser rotulados como tais.
- No mobile, usar LOD, streaming, occlusion culling, iluminação adaptativa e escalabilidade de materiais/efeitos para preservar a direção realista. Nunca declarar equivalência gráfica com GTA V sem comparação e medição.


## Referência de gameplay: Halloween: The Game
- O usuário especificou que a referência principal de gameplay é **Halloween: The Game**, da IllFonic, não apenas os filmes Halloween.
- Usar como referência de design (não copiar assets/código): terror assimétrico em sandbox, um assassino contra um grupo de sobreviventes, perseguição furtiva, NPCs civis reativos, alertar autoridades, resgatar moradores e objetivos emergentes no mapa.
- Preservar a identidade própria do projeto: Belo Horizonte como cenário, antagonista original/adequadamente licenciado e personagens próprios.
- O jogo de referência é descrito oficialmente como usando Unreal Engine 5 e partidas assimétricas 1v4; isso torna UE5 uma candidata prioritária para a prova de conceito gráfica, mas mobile deve ser validado antes de fechar a escolha.


## Entrega via site
- O objetivo do produto inclui uma versão Web jogável, acessível por link, além de Android/iOS.
- Não publicar apenas screenshots, trailer, mockup ou página estática dizendo que é jogo. O site precisa carregar uma build realmente interativa.
- A build Web deve ser testada em navegadores reais; multiplayer exige servidor acessível por TLS/WSS. Não usar sessão local como se fosse multiplayer online.
- GitHub Pages é apenas hosting estático; não hospedará servidor de partidas. Documentar backend separado e custos/limites antes de liberar partidas públicas.
- Nunca afirmar "publicado" até confirmar URL pública e realizar teste de jogo nela.


## Habilidades de desenvolvimento (Agent Skills)
Para qualquer tarefa de desenvolvimento do jogo, carregue primeiro `.agents/skills/router/SKILL.md` e siga a habilidade indicada por ele. Não escolha nem migre de engine sem evidência no projeto. O código atual em `Assets/Scripts` sugere Unity, mas confirme a existência e a versão do projeto Unity antes de usar APIs específicas. Habilidades selecionadas estão em `.agents/skills/`: Game Loop, Unity C#, Input System, Physics, NavMesh, Build Pipeline, Game Visuals, Game AI, Game Feel, Level Design e Performance Optimization. Leia o arquivo `SKILL.md` pertinente antes de cada tarefa; carregue apenas as habilidades necessárias.

Fonte: [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills), licença Apache-2.0. Esta é uma seleção curada, não a instalação integral das 82 habilidades. A integração adiciona instruções e arquivos ao repositório; não instala novas capacidades dentro do ChatGPT.
