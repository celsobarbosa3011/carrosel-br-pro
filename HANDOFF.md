# HANDOFF — Carrossel BR Pro

Documento de fatos pra quem for manter ou estender a skill.

## Versão
- **v1.0.0** — primeira versão. 3 sistemas, 14 temas, 30 layouts, pipeline + validador.

## Fatos de arquitetura
- HTML único renderizado em PNG via Playwright. Sem framework, sem build.
- Cada `<section class="slide">` carrega a classe de tamanho (`feed`/`quadrado`/`story`); o `render.mjs` detecta por regex de classe.
- Escala de render: `deviceScaleFactor: 2`. PNG sai nítido no dobro da resolução lógica.
- Tema/destaque vivem em `data-tema` / `data-destaque` no `<html>`. Todo CSS usa `var(--...)`.
- Sistema identificado em `data-sistema` (usado pelo validador, regra R6).

## Decisões de projeto
- **Três sistemas, não dois** (a referência chinesa tem dois). O terceiro, Bold, atende a estética dominante do creator BR de tech/finanças, que nenhum dos dois sistemas cobria bem.
- **Plataformas BR**: 4:5, 1:1, 9:16, LinkedIn — em vez de Xiaohongshu/WeChat.
- **PT-BR nativo**: triggers, copy, faixa de título (português é mais longo que inglês/chinês — capa limitada a 3 linhas), nichos brasileiros.
- **Fontes**: Fraunces/Newsreader (Editorial), Archivo (Suíço), Anton (Bold), com Space Mono/JetBrains Mono nos rótulos. Todas free no Google Fonts e com Latin Extended.
- **Não permite hex custom** (salvo cor de marca): consistência > liberdade.

## Regras do validador (validar-deck.mjs)
- R1 overflow · R2 borda (<48px) · R3 colisão de rodapé · R4 fonte (<26px) · R5 densidade vertical (<70%) · R6 Suíço peso pesado · R7 CTA no último slide.
- Falhas (R1, R3) saem com código 1. O resto é aviso.

## Pendências / roadmap
- Adicionar texturas WebP reais de fundo (hoje o grão é SVG inline procedural).
- Componente de mapa pra nicho viagem (rota com pins).
- Mais layouts de dado no Suíço (gráfico de linha, donut).
- Gerador de legenda do post como passo opcional formalizado.
- Bateria de testes de fumaça com conteúdo PT longo (estouro de título).

## Onde mexer
- Novo tema → adicione bloco `[data-tema=...]` na semente + linha em `references/temas.md`.
- Novo layout → adicione recipe completo em `references/layouts.md` (com nota de densidade).
- Nova regra de estilo → atualize `sistema-visual.md` + a regra correspondente no validador.
- Tudo de teste/demo vai em `local-tests/` (fora do git).
