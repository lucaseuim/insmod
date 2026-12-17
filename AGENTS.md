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
