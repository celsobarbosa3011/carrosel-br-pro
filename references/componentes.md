# Componentes — fontes, escala, mínimos, espaçamento

## Fontes por sistema (já carregadas nas sementes)

| Sistema   | Display              | Corpo               | Rótulo/mono     |
| --------- | -------------------- | ------------------- | --------------- |
| Editorial | Fraunces (serifa)    | Newsreader (serifa) | Space Mono      |
| Suíço     | Archivo (grotesca)   | Archivo             | Space Mono      |
| Bold      | Anton (caixa alta)   | Archivo             | JetBrains Mono  |

Todas cobrem acentuação PT-BR (Latin Extended). Não troque fonte sem trocar a semente inteira.

## Escala tipográfica e mínimos legíveis

Tamanhos pensados pra 1080px de largura, lidos em miniatura no feed.

| Papel              | Faixa de tamanho | Peso |
| ------------------ | ---------------- | ---- |
| Gancho/display capa| 104–140px        | Editorial 400 · Suíço 300 · Bold (Anton) |
| Título de slide    | 60–92px          | depende do sistema |
| Subtítulo / lead   | 40–48px          | 400–600 |
| Corpo              | 34–40px          | 400 |
| Rótulo / meta / página | 24–30px      | mono |

**Mínimo absoluto: 26px.** Abaixo disso some na miniatura do feed. O validador (R4) reprova.

## Faixa de título em PT-BR

Português é mais longo que inglês/chinês. Regra de capa:
- Display de capa: **no máximo 3 linhas**, ~12–16 caracteres por linha em caixa alta.
- Se o título não couber em 3 linhas, ele é frase de corpo, não de capa. Encurte (ver `planejamento-conteudo.md`).

## Preenchimento vertical (slide 4:5 e 9:16)

Card social é folheado um a um — vazio lê como erro de diagramação (parece PPT).

- Conteúdo (texto + imagem + dado) cobre **≥75% da altura**.
- Faixa de vazio >15% só é permitida com "razão de respiro":
  - (a) hero image que já respira sozinha;
  - (b) afirmação única estilo manifesto (hero-statement);
  - (c) leading/trailing whitespace topo+base somando ≤15%.
- **Proibido** `<div style="flex:1"></div>` em cima e embaixo pra empurrar conteúdo pro meio. Use `.preenche` (que centraliza com `justify-content:center`) só quando o conteúdo for denso o bastante.
- O validador (R5) mede as 4 faixas horizontais e avisa se <70%.

## Tokens de espaçamento

Padding do slide já vem na semente (88–96px feed, safe-zone no story). Dentro do conteúdo:
- Gap entre blocos grandes: 40px.
- Gap entre item e item de lista: 28–36px.
- Margem do rodapé: `margin-top:auto` (nunca `position:absolute`).

## Classes de imagem

- `.poco` — container de imagem (overflow hidden, raio sutil).
- `.foto` — `object-fit:cover` por padrão; troque pra `contain` em print de tela.
- `object-position` sempre inline, decidido pelo sujeito (ver `imagens.md`).

## Ícones

Se precisar de ícone, use Lucide via SVG inline (stroke, não fill colorido), na cor da tinta ou do destaque. Nunca emoji em título. Nunca ícone decorativo sem função.
