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


## 2026-12-17 — Corrigindo referência do link do site
- Criada uma branch convencional `main` a partir do commit atual para que links diretos do GitHub e o workflow de Pages usem uma referência estável.
- O link anterior apontava para `main/site`, que não existia como referência válida porque o repositório só tinha uma branch com nome não convencional.
- Próximo passo: validar o conteúdo em `main` e acompanhar a execução do GitHub Pages.


## 2026-12-17 — Correção de ativação do GitHub Pages
- Diagnóstico do log confirmou erro `Get Pages site failed / Not Found`: o GitHub Pages ainda não estava habilitado no repositório.
- Atualizado o workflow para usar `actions/configure-pages@v5` com `enablement: true`, solicitando habilitação automática no primeiro deploy.
- O site permanece uma página de apresentação; não é ainda o jogo 3D jogável.


## 2026-12-17 — Integração de habilidades e definição da primeira fatia jogável
- Adicionadas 12 habilidades selecionadas do repositório awesome-gamedev-agent-skills em `.agents/skills/` e ligada a leitura do roteador no AGENTS.md.
- Criado `docs/VERTICAL_SLICE_01.md` com o primeiro loop jogável: Praça Sete, sobrevivente, antagonista com patrulha/investigação/perseguição, stamina, esconderijo e objetivo de fuga.
- Auditoria do repositório confirmou que ainda não há projeto de engine completo: não existe `*.uproject`, `ProjectSettings/ProjectVersion.txt`, cenas/níveis ou configuração de pacotes. Há apenas scripts C# iniciais em `Assets/Scripts`.
- Portanto, não é tecnicamente correto afirmar que já existe build executável ou screenshot real. A escolha entre Unreal e Unity continua pendente de prova técnica no ambiente de desenvolvimento; os scripts Unity existentes não bastam para validar a engine.
- Próximo bloqueio real: disponibilizar/confirmar um ambiente com editor e build de engine para criar e testar a fatia, em vez de fabricar uma página ou imagem que pareça jogo pronto.


## 2026-12-17 — Continuidade e primeiro módulo de IA do antagonista
- Adicionada regra permanente em AGENTS.md para priorizar entregas concretas e evitar diagnósticos repetidos.
- Reforçado o workflow validate-project.yml para verificar documentação e arquivos de habilidades, além de identificar explicitamente a ausência de metadados de engine.
- Criado docs/DEVELOPMENT_BACKLOG.md com tarefas priorizadas e critérios de evidência.
- Implementado Assets/Scripts/AI/KillerBrain.cs: FSM Patrol/Investigate/Chase/Search/Return, percepção por cone de visão e linha de visão, memória da última posição vista, investigação de ruídos via NoiseEmitter e navegação por NavMeshAgent com intervalo de re-path.
- Limite de validação: código enviado ao repositório, mas não compilado nem executado; o repositório ainda não contém projeto Unity/Unreal completo nem editor conectado neste ambiente. Não declarar gameplay funcional até compilar e testar no runtime.


## 2026-12-17 — Fundação inicial de projeto Unity adicionada
- Adicionados metadados Unity 6000.0.32f1 em ProjectSettings/ProjectVersion.txt e manifesto Packages/manifest.json com URP 17.0.3 e AI Navigation 2.0.6.
- Criada cena inicial Assets/Scenes/PracaSete.unity e registrada em ProjectSettings/EditorBuildSettings.asset.
- Adicionado .gitignore para artefatos gerados pelo Unity e guia docs/UNITY_PROJECT_SETUP.md.
- A cena contém câmera, luz direcional, chão e cápsula inicial do sobrevivente. Ainda é uma cena de fundação, sem arte final nem conexões completas dos componentes.
- Validação pendente: o Editor Unity não está disponível nesta sessão; portanto, resolução real dos pacotes, importação, compilação, bake do NavMesh e execução da cena não foram confirmados.
