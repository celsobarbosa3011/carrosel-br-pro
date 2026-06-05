# Checklist de QA — antes de entregar

Passe os olhos antes de mandar pro usuário. O validador automático (`validar-deck.mjs`) cobre o que dá pra medir; este checklist cobre o resto.

## Estrutura
- [ ] Capa tem 1 promessa só e título que lê em miniatura.
- [ ] 1 ideia por slide. Nenhum slide com dois conceitos brigando.
- [ ] Último slide é CTA com ação clara (marcado `.cta`/`data-cta`).
- [ ] 5–8 slides (ou o número que o usuário pediu).
- [ ] Ritmo varia — não é o mesmo layout repetido.

## Visual
- [ ] Um sistema só (não misturou Editorial/Suíço/Bold).
- [ ] Um tema só, sem hex inventado.
- [ ] Suíço: "quanto maior, mais fino" respeitado (sem display grande em peso 700+).
- [ ] Editorial: tem atmosfera de fundo + ao menos um recurso de revista.
- [ ] Bold: uma cor neon de destaque por slide, sem kitsch.
- [ ] Nenhum texto vaza, encosta na borda (<48px) ou colide com rodapé.
- [ ] Nada de fonte <26px.

## Preenchimento (4:5 e 9:16)
- [ ] Conteúdo cobre ≥75% da altura.
- [ ] Vazio >15% só com razão de respiro válida.
- [ ] Sem `<div style="flex:1">` empurrando conteúdo pro meio.

## Imagem
- [ ] `object-position` definido inline em toda foto.
- [ ] Texto sobre foto passou no teste de miniatura (360px).
- [ ] Sujeito mapeado em comentário HTML nas capas full-bleed.
- [ ] Print preservado, não esticado.
- [ ] Imagem da web: FONTES.md preenchido + decisão de crédito registrada.

## Conteúdo
- [ ] Nenhum dado/número/percentual inventado.
- [ ] Fatos instáveis (preço, release, lei) verificados com busca + fonte citada.
- [ ] Nenhuma instrução de uso da skill dentro da imagem.
- [ ] Sem corte de rosto / texto-chave de UI sem o usuário aceitar.

## Saída
- [ ] PNGs no tamanho exato (`render.mjs` confirma OK em cada um).
- [ ] Mostrado inline com caminho absoluto.
- [ ] Riscos não resolvidos avisados (ex.: print de baixa resolução).
