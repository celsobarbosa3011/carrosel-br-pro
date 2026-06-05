---
name: carrossel-br-pro
description: >-
  Gera carrosséis e cards sociais profissionais a partir de texto, artigo, roteiro, legenda,
  print ou foto. Use quando o usuário pedir "carrossel", "carrossel pro Instagram",
  "transforma em carrossel", "post de carrossel", "card pro LinkedIn", "slides pro Insta",
  "capa de Reels/Stories", "transforma esse texto em slides", "vira carrossel", ou colar
  conteúdo pra virar imagens de feed. Três sistemas visuais (Editorial, Suíço, Bold),
  1 ideia por slide, último slide é CTA, saída em PNG 1080×1350 / 1080×1080 / 1080×1920.
---

# Carrossel BR Pro

Skill para montar **pacotes de carrossel** prontos pra publicar no Instagram, LinkedIn e feeds em geral — a partir de artigo, roteiro, legenda, print de tela, foto ou ideia solta. Saída final é PNG, em três tamanhos de feed brasileiro.

Esta skill é autocontida. Ela não depende de nenhuma outra skill e nunca edita arquivos fora da pasta de trabalho do projeto atual. Todo resultado vai para a pasta do projeto ou para o diretório de saída que o usuário pedir.

> **Filosofia.** Skill é instrução, não mágica. O objetivo não é enfiar texto dentro de um slide bonito — é transformar o conteúdo num **argumento visual claro**, 1 ideia por slide, capa que prende e último slide que converte.

---

## O que produzir

Use esta skill para:

- **Carrossel de feed** — capa + slides de conteúdo, principalmente Instagram 4:5 (1080×1350).
- **Card único / quadrado** — 1080×1080 para feed clássico ou citação avulsa.
- **Capa de Stories / Reels** — 1080×1920 (9:16), título grande, safe-zone respeitada.
- **Carrossel de LinkedIn** — mesmos slides em 1080×1350, tom mais sóbrio (vira PDF na hora de subir).
- Conteúdo com print de tela (tutorial, review de ferramenta, antes/depois), explicação de processo, dado/estatística, checklist, opinião forte.

**Não** use esta skill para:

- Apresentação de slides horizontal / PPT (16:9 de palco) — isso é outra coisa.
- Geração de vídeo longo.
- Edição pura de imagem sem necessidade de layout ou extração de conteúdo.

### Funciona para QUALQUER nicho

Esta skill atende **qualquer assunto** — listado ou não. Nenhum tema é recusado. Há atalhos prontos para os nichos brasileiros mais comuns (finanças, direito, saúde, tech, educação, marketing, fitness, gastronomia, viagem, moda, religião, pets, esporte, imobiliário, maternidade...) e um **procedimento universal** que deriva sistema, tema e layouts a partir das características do conteúdo quando o nicho não tem atalho. Tudo está em `references/catalogo-nichos.md`.

O único limite é **técnico, não temático**: a skill não tira foto por você nem faz edição pesada de imagem (recolor, retoque, montagem). Para nichos muito visuais (OOTD/moda de corpo inteiro, foto de produto que É o entregável), monte o layout normalmente e seja honesto no intake — a foto autoral vem do usuário e você a encaixa no slide. **Isso é uma observação de mídia, não uma recusa de nicho.**

---

## Referências obrigatórias

Leia conforme a necessidade (não leia tudo de uma vez):

- `references/plataformas.md` — proporções exatas, tamanhos de saída, safe-zones e nomenclatura de arquivo.
- `references/sistema-visual.md` — regras duras dos 3 sistemas (Editorial, Suíço, Bold) e antipadrões.
- `references/temas.md` — paletas prontas. Não invente hex aleatório.
- `references/layouts.md` — esqueletos de slide (E01–E10 Editorial, S01–S10 Suíço, B01–B10 Bold).
- `references/componentes.md` — fontes, escala tipográfica, tamanho mínimo legível, faixas de tamanho de título em PT, tokens de espaçamento, classes de imagem, ícones.
- `references/planejamento-conteudo.md` — gancho de capa, quebra em slides, compressão de copy, padrões de CTA.
- `references/catalogo-nichos.md` — atalhos por nicho + procedimento universal que roteia QUALQUER assunto para sistema, tema e layouts.
- `references/imagens.md` — texto sobre foto (máscara, mapeamento de sujeito, recorte), busca de imagem na web e atribuição.
- `references/producao.md` — pipeline de render HTML→PNG com Playwright.
- `references/checklist-qa.md` — checagem antes de entregar.

---

## Workflow (siga em ordem)

### 1. INTAKE — entender antes de desenhar

Pegue só o que **muda o resultado**:

- **Plataforma e proporção** — Instagram 4:5? Quadrado? Stories? LinkedIn? Se não disser, assuma **Instagram 4:5 (1080×1350)**, o que mais ocupa o feed.
- **Conteúdo de origem** — texto, artigo, legenda, roteiro, ou só um tema.
- **Número de slides** — se não disser, escolha você (regra: 5–8 slides). Avise quantos vai fazer.
- **Nicho** — qualquer nicho é aceito. Rode `references/catalogo-nichos.md`: se o nicho tiver atalho na tabela, use-o; se não tiver, aplique o **procedimento universal** (decide sistema/tema/layout pelas características do conteúdo). Nunca recuse um tema — no máximo avise sobre foto/imagem quando o nicho for muito visual.
- **Imagens** — prints / fotos do usuário e onde cada uma entra. Para conteúdo de notícia / tutorial / dado / review, **peça ativamente print ou foto** — é a camada de prova. Card sem artefato real lê como enchimento.
- **Cor de destaque** — se o usuário disser ("vermelho", "azul da marca"), respeite. Senão, escolha no tema.

**Se o usuário só mandou texto (zero imagem), pergunte UMA vez antes de desenhar:**

```
Esse conteúdo pede 1–2 imagens. Três caminhos:
A. Você tem foto/print e me manda (recomendado — é o que tira a "cara de IA")
B. Eu busco no Pexels / Unsplash / Flickr CC
C. Gero com IA
```

Recomende A em uma linha. Aceite o que ele escolher (inclusive "tanto faz, decide você") e siga. **Não pergunte de novo nas próximas rodadas.** É pergunta de tiro único.

Se o usuário já deu contexto suficiente, **prossiga com suposições razoáveis** — não trave em pergunta.

Se o conteúdo envolver release de produto, política, preço, número ou notícia, **verifique fatos instáveis com busca na web** e cite as fontes na resposta final.

### 2. EXTRAIR A HISTÓRIA — plano antes de layout

Transforme a origem num plano de páginas:

- **Slide 1 é o gancho** (capa). 1 promessa só, título forte, sem encher de texto.
- **Slides 2 a N–1**: 1 ideia por slide. Se uma ideia tem duas partes, vira dois slides.
- **Último slide = CTA**: seguir, salvar, comentar, link na bio. Sempre.
- 5–8 slides na maioria dos posts. Comprima ou junte slides quando a metade de baixo ficar vazia.
- A legenda do post carrega nuance; os slides carregam gancho, comparação, checklist e a sacada afiada.

### 3. ESCOLHER O SISTEMA VISUAL

Escolha **um** sistema por pacote. Os três não estão presos a tema — o que muda é a **postura visual**, não o assunto. Escolha pela sensação, não por categoria.

**EDITORIAL** (revista × papel):
- Display serifado + corpo sans discreto, paleta papel + tinta.
- Camada de atmosfera (grão de papel / leve aquarela), citação destacada, foto grande, margem anotada.
- Quando você quer que a página pareça lenta, pensada, feita à mão. Bom para: opinião, lifestyle, leitura, ensaio, viagem.

**SUÍÇO** (grid internacional):
- Sensação Helvetica/Inter, display muito fino em tamanho grande, rótulo mono no pequeno.
- Grid rígido alinhado à esquerda, fios de cabelo, **uma** cor de destaque saturada.
- Matriz de cards, torre de KPI, barra horizontal, afirmações numeradas. Sensação de sistema/dado.
- Bom para: dado, metodologia, tech, review, tutorial. Regra dura: **quanto maior, mais fino**.

**BOLD** (alto contraste / brutalista de feed):
- Fundo escuro ou cor sólida chapada, display sans pesadíssimo, **uma** cor neon de destaque, rótulo mono.
- Contraste extremo, pouca decoração, gancho enorme. É a estética que viraliza no feed brasileiro.
- Bom para: gancho/hot take, vibe coding, finanças, conteúdo viral, "verdades que ninguém te conta".

Não misture dois sistemas no mesmo pacote, a não ser que o usuário peça híbrido explicitamente.

Depois escolha **um tema** dentro do sistema (ver `references/temas.md`). Não invente hex, exceto se o usuário tiver cor de marca obrigatória.

### 4. PLANEJAR OS SLIDES

Faça um plano interno enxuto:

```
Slide 01 / capa / gancho / fonte de imagem / intenção de layout
Slide 02 / ponto / copy-chave / prova visual / intenção de layout
...
Slide N / CTA / ação desejada / intenção de layout
```

Se o usuário pediu aprovação, mostre o plano antes de renderizar. Senão, use internamente e siga.

Use `references/layouts.md` pra escolher os esqueletos. **Não faça todo slide igual** (título + card repetido). Varie o ritmo.

Para 4:5 e 9:16, confira `references/componentes.md` (faixa "preenchimento vertical") antes de codar — slide vertical com metade vazia parece PPT mal-arranjado.

### 5. COPIAR O TEMPLATE-SEMENTE

**Não escreva HTML do zero.** Escolha a semente pelo sistema do passo 3 e copie pra pasta da tarefa como `index.html`:

- Editorial → `assets/template-editorial.html`
- Suíço → `assets/template-suico.html`
- Bold → `assets/template-bold.html`

A semente já traz: carregamento de fonte, tokens de tema, os três tamanhos de slide (`.slide.feed` / `.slide.quadrado` / `.slide.story`), camada de grão/fundo e todas as classes citadas nos layouts.

Defina o tema no elemento `<html>`:
- Editorial: `<html data-tema="tinta | indigo | floresta | kraft | duna | meia-noite">`
- Suíço: `<html data-destaque="azul-klein | amarelo | verde-limao | laranja">`
- Bold: `<html data-tema="carvao-vermelho | preto-neon | creme-tinta | azul-eletrico">`

Substitua o slide-placeholder depois de `<!-- SLIDES_AQUI -->` por um `<section class="slide ...">` por página, cada um com o esqueleto de um Layout escolhido (E01–E10, S01–S10, B01–B10). **Nunca misture o sistema de classes do template errado.**

### 6. CONSTRUIR E RENDERIZAR

Padrão de implementação:

- Crie a pasta da tarefa no workspace, ex.: `carrossel-<slug>/`.
- Imagens de origem vão em `assets/` dentro da pasta da tarefa.
- Parta da semente copiada, não de arquivo em branco. Mexa só na região `<!-- SLIDES_AQUI -->` slide a slide. Se precisar de CSS custom, adicione **um** bloco nomeado e escopado no arquivo copiado.
- Rode `node render.mjs <pasta-da-tarefa>` — usa Playwright pra exportar cada `.slide` como PNG em `output/`.
- Confira as dimensões e **olhe os PNGs renderizados**.
- Mantenha `node validar-deck.mjs <pasta-da-tarefa>` disponível pra checagem automática.

**Não** coloque instruções, atalhos de teclado ou explicação de uso dentro das imagens.

Para Editorial, use a camada de fundo (grão de papel / aquarela leve). Não entregue Editorial com fundo bege chapado.

### 7. IMAGEM E PRINT

Quando o usuário fornece prints:

- Preserve o conteúdo do print, a menos que peça redesenho.
- Prefira enquadramento programático: canvas na proporção-alvo, padding seguro, fundo limpo, print legível. Não estique.
- Se a clareza do print importa, aumente a área dele e reduza o texto ao redor.

**Texto sobre foto** — sempre que um título senta em cima de foto (capa full-bleed, poço de imagem grande), siga `references/imagens.md`:
- Componha **sem máscara primeiro**; só adicione tint localizado e no tom da imagem se o teste de miniatura falhar.
- **Mapeie o sujeito** antes de posicionar o título: leia a imagem, descreva onde está o rosto/foco e registre num comentário HTML ao lado do bloco. Texto só nas zonas seguras.
- **Defina `object-position` inline em toda foto.** O default (`center 50%`) é fallback, não recomendação.
- **Teste de miniatura**: reduza o PNG pra 360px de largura e confirme que o título ainda lê.

Quando o usuário não tem imagem — só rode busca na web (B) ou geração (C) se o portão do passo 1 caiu nessas opções. Política: **pega primeiro, revela depois, usuário decide a atribuição.** Fontes recomendadas e protocolo em `references/imagens.md`. Registre a origem em `assets/FONTES.md`.

### 8. ENTREGAR

**Mostra pro usuário primeiro, valida sob pedido.** Rodar o validador a cada render atrasa o usuário de ver o resultado.

1. Terminado o render, mostre as imagens inline (caminhos absolutos) com uma frase do que foi construído.
2. Pergunte uma coisa: **"Quer olhar primeiro, ou eu rodo a checagem automática?"**
3. Se "deixa que eu olho" — pare, deixe inspecionar, responda ao que ele levantar.
4. Se "pode checar" — só então rode `node validar-deck.mjs <pasta>`, corrija os FAIL e re-renderize.

Resposta final deve trazer: caminho da pasta de saída, imagens inline, nota sobre dimensões/verificação, fonte+atribuição de qualquer imagem da web, e riscos não resolvidos (ex.: print de baixa resolução).

---

## Inegociáveis

- Nunca edite skills de terceiros nem arquivos fora da pasta de trabalho.
- Não crie SVG decorativo aleatório (bolhas, gotas, círculos sem sentido).
- Não use card aninhado nem layout genérico de SaaS como padrão.
- Não deixe texto vazar, encostar na borda ou colidir com o rodapé. Fixe `.rodape` com `margin-top: auto` num flex-column, **nunca** com `position: absolute` sobre conteúdo que cresce.
- Não deixe texto pequeno demais pra ler no celular (mínimos em `references/componentes.md`).
- No Suíço, **não** escreva `font-size` + `font-weight` inline em título display. Use as classes tipadas. Título de 80–120px em peso 700–900 não é Suíço; "quanto maior, mais fino" é regra dura.
- Não entregue Editorial com fundo de papel chapado e zero atmosfera.
- **Não invente dado, número, percentual ou detalhe de release.**
- Não corte rosto, texto-chave de UI ou detalhe de produto sem o usuário aceitar.
- **Slide vertical (4:5 / 9:16) tem que encher a tela.** Conteúdo (texto + imagem + dado) cobre ≥75% da altura. Faixa de vazio >15% precisa de "razão de respiro" (hero com ar próprio, afirmação única, ou leading/trailing ≤15% no total). **Proibido** usar `<div style="flex:1"></div>` em cima e embaixo pra empurrar conteúdo pro meio — lógica de revista não vale pra card social.
- **Último slide é sempre CTA.** Sem exceção.
