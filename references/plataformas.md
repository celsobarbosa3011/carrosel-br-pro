# Plataformas, proporções e nomenclatura

Tabela de saída. Toda imagem sai em PNG, escala 2× (definida no `render.mjs`).

| Plataforma / uso              | Classe          | Pixels      | Proporção | Observação |
| ----------------------------- | --------------- | ----------- | --------- | ---------- |
| **Instagram carrossel**       | `.slide.feed`   | 1080×1350   | 4:5       | Padrão. Ocupa mais feed que o quadrado. |
| **Feed quadrado / citação**   | `.slide.quadrado`| 1080×1080  | 1:1       | Card avulso, quote, capa simples. |
| **Stories / Reels (capa)**    | `.slide.story`  | 1080×1920   | 9:16      | Respeite a safe-zone: 220px topo, 260px base. |
| **LinkedIn carrossel**        | `.slide.feed`   | 1080×1350   | 4:5       | Mesmos slides; vira PDF no upload. Tom mais sóbrio. |

## Safe-zones

- **Instagram 4:5**: a UI come ~14% embaixo (legenda, ícones). Não ponha info crítica nos últimos 120px.
- **Stories 9:16**: topo 220px (avatar/nome) e base 260px (campo de resposta, CTA do app) são zona morta — o template já reserva via padding.
- **LinkedIn**: o primeiro slide aparece menor no feed; capa precisa ler em miniatura.

## Nomenclatura de arquivo

Saída automática: `output/slide-01.png`, `slide-02.png`, ... (numeração com zero à esquerda, na ordem do DOM).

Imagens de origem na pasta da tarefa: nomeie por propósito, não por hash.
`assets/capa-mar.jpg`, `assets/print-dashboard.png` — nunca `assets/IMG_2931.jpg`.

## Quantos slides

- Instagram permite até 20; LinkedIn até ~20 no PDF.
- **Faixa saudável: 5–8.** Acima de 10 a taxa de conclusão despenca.
- Capa (1) + conteúdo (3–6) + CTA (1).

## Combinações comuns

| Tarefa                          | Recomendação |
| ------------------------------- | ------------ |
| Artigo longo → carrossel        | Extrair 5–7 ideias-núcleo, Editorial pra narrativa ou Suíço pra dados |
| Review de ferramenta / tutorial | Suíço + print real, layouts S07/S08 |
| Hot take / verdade do nicho     | Bold + tema escuro, B01 capa-gancho |
| Dado / retrospectiva            | Suíço + matriz/KPI (S03/S04/S05) |
| Citação / reflexão              | Editorial + E06 pull-quote, quadrado |
| Capa de Reels                   | `.slide.story`, 1 título gigante, B01 ou E01 |
