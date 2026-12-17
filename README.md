# Terror em Belo Horizonte

Jogo de terror e sobrevivência multiplayer em terceira pessoa para Android e iOS. A direção visual desejada é realismo 3D cinematográfico, com mapas inspirados em locais reais de Belo Horizonte.

> **Estado atual:** fundação documental e referências visuais adicionadas. Ainda não há jogo executável, engine configurada, multiplayer funcional ou build mobile validada.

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
- `art_references/`: referência separada do antagonista.

## Próxima etapa técnica
Escolher e configurar uma engine mobile 3D após validar pipeline, licenças, build Android/iOS e capacidade real do ambiente de desenvolvimento. A referência de qualidade é alta; não declarar equivalência gráfica ao GTA V sem avaliação visual e testes em hardware.

## Verificação das referências
```bash
python3 referencias_bh_codex/scripts/verificar_referencias.py
```
