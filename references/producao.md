# Produção — pipeline de render

## Estrutura da pasta da tarefa

```
carrossel-<slug>/
├── index.html        ← cópia do template-semente, com seus slides
├── assets/           ← imagens de origem (fotos, prints)
│   └── FONTES.md      ← procedência de imagens da web
└── output/           ← PNGs gerados (criado pelo render)
```

## Passo a passo

1. **Copie a semente** do sistema escolhido pra `index.html` na pasta da tarefa:
   ```bash
   cp ~/.claude/skills/carrossel-br-pro/assets/template-bold.html carrossel-vibe/index.html
   ```
2. **Defina tema** no `<html>` (ver `temas.md`).
3. **Monte os slides**: substitua o bloco depois de `<!-- SLIDES_AQUI -->` por um `<section class="slide ...">` por página, colando esqueletos de `layouts.md`.
4. **Renderize**:
   ```bash
   node ~/.claude/skills/carrossel-br-pro/render.mjs carrossel-vibe
   ```
   Saída em `carrossel-vibe/output/slide-01.png`, etc. O script confere as dimensões.
5. **Olhe os PNGs.** Sempre inspecione visualmente antes de entregar.
6. **(Sob pedido) valide**:
   ```bash
   node ~/.claude/skills/carrossel-br-pro/validar-deck.mjs carrossel-vibe
   ```

## Notas técnicas

- O `render.mjs` usa Playwright + Chromium, escala 2× pra PNG nítido.
- Detecta o tamanho pela classe do `.slide` (`feed`/`quadrado`/`story`).
- Espera `document.fonts.ready` — fontes do Google carregam antes do recorte. Precisa de internet na primeira vez.
- Imagens locais resolvem por caminho relativo a `assets/` porque o HTML abre via `file://`.
- Primeira execução: `npm install` na pasta da skill baixa o Chromium (`playwright install chromium`).

## Render alternativo (sem Playwright)

Se Playwright não estiver disponível, qualquer ferramenta de screenshot headless de DOM serve, desde que: recorte o nó `.slide` (não a viewport inteira), respeite a escala 2× e espere as fontes. O importante é o PNG sair no tamanho exato da tabela em `plataformas.md`.
