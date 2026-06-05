# Imagens — texto sobre foto, busca na web e atribuição

## Texto sobre foto (capa full-bleed, poço grande)

Quando um título senta em cima de foto, siga na ordem:

1. **Seleção primeiro, máscara só se precisar.** Componha **sem máscara**. Foto que cobre ≥60% do canvas precisa passar no teste de zona-calma (área sem detalhe pra receber texto) e no teste de luz (contraste entre texto e fundo). Só adicione tint se falhar — e tint **localizado**, no tom da imagem, ao redor do título. Nada de gradiente preto cobrindo tudo por padrão.

2. **Mapeamento de sujeito é obrigatório.** Antes de posicionar o título: leia a imagem (Read tool), descreva em texto onde está o rosto/foco, e registre num comentário HTML ao lado do bloco hero:
   ```html
   <!-- SUJEITO: rosto no terço inferior-direito; zona segura = topo-esquerda -->
   ```
   Ponha texto só nas zonas seguras documentadas.

3. **Recorte — `object-position` inline em TODA foto.** O default `center 50%` é fallback. Decida por foto:
   | Sujeito | object-position |
   | ------- | --------------- |
   | Pessoa no meio do corpo | `center 62%` |
   | Paisagem com céu grande / horizonte baixo | `center 30%` |
   | Objeto/gear em primeiro plano | `center 70%` |
   | Rosto no topo | `center 25%` |
   Pular isso corta o sujeito fora do quadro em proporção alta (4:5, 9:16).

4. **Teste de miniatura.** Reduza o PNG renderizado pra 360px de largura e confirme: o título ainda lê? Se brigar com a foto, mova o título, troque a foto ou aplique tint localizado. Se a foto parece morta, o tint está pesado demais.

## Busca de imagem na web (quando o usuário não tem)

Só rode se o portão do passo 1 (Intake) caiu em **B (buscar)** ou **C (gerar)**. Nunca caia nisso silenciosamente.

Política: **pega primeiro, revela depois, usuário decide a atribuição.** Não pré-filtre por licença adivinhada — o usuário é dono da composição final e decide o que é aceitável.

Fontes recomendadas, em ordem (todas free-tier, sem taxa de licença; não puxamos de banco pago tipo Getty/Shutterstock):

1. **Pexels** — `https://www.pexels.com/pt-br/search/<termo>/`. Busca em português nativa. Use primeiro pra cena brasileira / termo em PT.
2. **Unsplash** — `https://unsplash.com/pt-br/s/fotos/<termo>`. Forte em outdoor/lifestyle/atmosfera. Termo em inglês rende mais.
3. **Flickr CC** — `https://www.flickr.com/search/?text=<termo>&license=2,3,4,5,6,9`. Realismo documental: rua, gente em contexto, interior real.
4. **Wallhaven** — `https://wallhaven.cc/search?q=<termo>`. Game / wallpaper. Direitos não verificados.
5. **Busca direta** — quando precisa de algo específico (render de produto, still de jogo, foto histórica).

**Suíço quase nunca precisa de banco** — render de produto, screenshot de UI e keyshot devem ser do usuário ou gerados.

Como baixar:
- Use WebFetch ou `curl` pra salvar em `assets/` da pasta da tarefa.
- Nomeie por propósito: `assets/hero-praia.jpg`, não por hash.
- Registre em `assets/FONTES.md` (uma linha por arquivo): `hero-praia.jpg ← <url>`. Sempre, mesmo que o usuário recuse crédito.

Depois de baixar, mostre a procedência **antes** de finalizar:
```
Peguei essas imagens do <site>:
- assets/hero-praia.jpg — <url>

⚠️ Direitos não verificados. Você decide se pode usar.
Quer creditar na imagem?
- Sim: coloco "Foto · <site> · @<autor>" num rodapé/canto discreto.
- Não: uso sem crédito (a fonte fica salva em FONTES.md de qualquer jeito).
```

Se creditar: legenda mono pequena (Suíço `.t-meta` no canto; Editorial `.legenda` ao lado do poço). Nunca jogue o crédito no foco do layout. Se a imagem é uma entre várias (ex.: 1 de 9 numa matriz), pode pular o crédito sem problema.

## Geração com IA (opção C)

- Use bitmap gerado só onde agrega valor real (geralmente 1–2 slides).
- Gere imagem que combina com o papel do slide, não decoração genérica.
- Mantenha a imagem livre de título embutido, número de página, logo ou UI falsa.
