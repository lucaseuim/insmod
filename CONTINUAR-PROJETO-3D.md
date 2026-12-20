# CONTINUAR O JOGO 3D — BRIEFING PARA A IA

> Leia este arquivo antes de continuar o desenvolvimento. Ele registra os requisitos pedidos pelo usuário; não afirma que funcionalidades ainda não verificadas já estejam implementadas.

## Direção obrigatória
- O produto final deve ser um jogo **3D**, não 2D.
- Câmera em terceira pessoa.
- Visual 3D realista, com cenário urbano detalhado, iluminação e atmosfera de terror.
- Priorizar compatibilidade e desempenho em celulares Android e iPhone.
- Não apresentar protótipo 2D, blockout ou demonstração pequena como se fosse o jogo final.

## Cenário e modo de jogo
- Ambientação inicial: Praça Sete, Belo Horizonte (MG).
- Multiplayer assimétrico: 1 assassino contra 4 sobreviventes.
- O assassino deve procurar e perseguir sobreviventes usando IA com percepção de visão e audição.
- Sobreviventes devem poder fugir e utilizar esconderijos.
- Quando um sobrevivente for eliminado, ele deve continuar na partida como espectador e poder escolher qual sobrevivente acompanhar.
- Incluir câmera de espectador selecionável.

## Requisitos de desenvolvimento
1. Primeiro, inspecione o repositório, a estrutura, a engine e o estado real do projeto.
2. Preserve o que já funciona; não substitua arquivos ou funcionalidades sem necessidade.
3. Identifique claramente o que é protótipo, o que está implementado e o que ainda falta.
4. Planeje e implemente a migração/evolução para 3D realista, sem tratar a versão 2D como entrega final.
5. Desenvolva o cenário da Praça Sete com escala, referências e elementos urbanos coerentes.
6. Implemente o modo multiplayer 1x4, sincronização de jogadores, papéis e condições de vitória/derrota.
7. Implemente IA do assassino, percepção, perseguição, esconderijos e espectador após eliminação.
8. Otimize o desempenho para dispositivos móveis e teste em aparelhos/alvos reais quando possível.
9. Antes de publicar, valide build, controles, rede, desempenho e compatibilidade. Não declare publicação concluída sem confirmação.

## Como continuar
- Comece informando o estado atual encontrado no repositório e a engine realmente utilizada.
- Depois execute as tarefas em etapas coerentes, fazendo commits claros e preservando o trabalho anterior.
- Não invente progresso nem diga que o jogo está pronto se não estiver.
- O objetivo é um jogo 3D completo e grande, não apenas uma cena demonstrativa.
