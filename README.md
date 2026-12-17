# Terror em Belo Horizonte

Jogo de terror e sobrevivência multiplayer assimétrico em terceira pessoa, com versão Web jogável publicada em site e builds dedicadas para Android e iOS. Referência de gameplay: Halloween: The Game. A direção visual desejada é realismo 3D cinematográfico, com mapas inspirados em locais reais de Belo Horizonte.

> **Estado atual:** fundação documental e scripts iniciais para Unity adicionados. Ainda não existe projeto Unity completo, cena executável, multiplayer funcional ou build mobile validada.

## Direção do projeto
- Mapas: Praça Sete, Pampulha e Rua Sapucaí.
- Perspectiva: terceira pessoa; terror assimétrico de assassino contra sobreviventes.
- Alvos: Android e iOS, qualidade gráfica escalável.
- Referências visuais preservadas em `referencias_bh_codex/`; personagem de referência em `REFERENCIAS_VISUAIS.md` (índice da imagem recebida; binário ainda pendente de transferência).

## Estrutura
- `AGENTS.md`: regras obrigatórias de desenvolvimento e preservação visual.
- `PLANS.md`: arquitetura, fases e critérios de aceitação.
- `PROGRESS.md`: histórico verificável e pendências.
- `referencias_bh_codex/`: pacote visual e seu verificador de integridade.
- `Assets/Scripts/`: primeiros scripts de ambiente, controle do sobrevivente e greybox.

## Próxima etapa técnica
Unreal Engine 5 passa a ser a candidata prioritária por causa da referência direta de gameplay e realismo; ainda depende de prova técnica mobile. Não declarar a escolha como validada antes dos testes. A referência de qualidade é alta; não declarar equivalência gráfica ao GTA V sem avaliação visual e testes em hardware.

## Verificação das referências
```bash
python3 referencias_bh_codex/scripts/verificar_referencias.py
```


## Publicação
A entrega prevista é dupla:
- **Web:** versão jogável no navegador, hospedada em uma página pública (por exemplo GitHub Pages ou outro hosting estático compatível), com controles e qualidade ajustados para WebGL/WebGPU conforme suporte real.
- **Mobile:** builds Android e iOS separadas, com otimização e testes específicos. A versão Web não substitui as builds mobile.
O site só será anunciado como jogável depois de publicar arquivos reais do jogo e validar o carregamento e uma partida local/online num navegador.
