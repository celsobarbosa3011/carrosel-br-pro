# Layouts — 30 esqueletos (E01–E10 · S01–S10 · B01–B10)

Cada layout é um esqueleto HTML pronto pra colar dentro de um `<section class="slide feed">` (troque `feed` por `quadrado`/`story` conforme a plataforma). Use as classes do template-semente do sistema. Não misture sistemas.

**Densidade mínima:** todo slide vertical (feed/story) deve preencher ≥75% da altura. Cada recipe traz a nota.

---

# EDITORIAL (E01–E10)

### E01 · Capa-ensaio
Capa de narrativa. Título display com itálico, subtítulo quieto.
```html
<section class="slide feed">
  <div class="topo"><span class="label">Ensaio · 01</span><span class="label">N.º 01</span></div>
  <div class="preenche">
    <h1 class="h-display">Título em<br><span class="em destaque">três linhas</span><br>no máximo.</h1>
    <p class="corpo suave">Subtítulo que promete a transformação. Uma frase.</p>
  </div>
  <div class="rodape"><span>@perfil</span><span>arrasta →</span></div>
</section>
```
Densidade: título ocupa o centro, subtítulo logo abaixo. OK.

### E02 · Abertura com capitular
Texto corrido que respira, primeira letra gigante.
```html
<div class="topo"><span class="label">Contexto</span><span class="label">02</span></div>
<div class="preenche">
  <p class="corpo drop" style="font-size:42px; max-width:30ch;">Parágrafo de abertura com capitular. A ideia entra devagar, do jeito que uma revista te puxa pra dentro de uma matéria longa.</p>
</div>
<div class="rodape"><span>@perfil</span><span>02</span></div>
```

### E03 · Pull-quote (citação destacada)
A frase que vale o print.
```html
<div class="topo"><span class="label">—</span><span class="label">03</span></div>
<div class="preenche">
  <p class="pull">"A melhor ideia chega <span class="destaque">quando você para</span> de procurar."</p>
  <p class="legenda">— fonte ou autor</p>
</div>
<div class="rodape"><span>@perfil</span><span>03</span></div>
```

### E04 · Ledger (duas colunas)
Comparação chave→valor, antes/depois, mito/verdade.
```html
<div class="topo"><span class="label">Comparação</span><span class="label">04</span></div>
<div class="preenche">
  <div class="ledger">
    <div class="linha"><span class="k em">Mito</span><span class="v">Verdade</span></div>
    <div class="linha"><span class="k">Você precisa de mais tempo</span><span class="v">Precisa de foco</span></div>
    <div class="linha"><span class="k">Mais ferramentas resolvem</span><span class="v">Menos resolve</span></div>
  </div>
</div>
<div class="rodape"><span>@perfil</span><span>04</span></div>
```

### E05 · Foto-poço + texto
Foto grande em cima, texto embaixo. Use `object-position` inline.
```html
<div class="topo"><span class="label">Cena</span><span class="label">05</span></div>
<figure class="poco" style="height:620px; margin:24px 0;">
  <img class="foto" src="assets/sua-foto.jpg" style="object-position:center 55%;">
</figure>
<p class="corpo">Texto que ancora a imagem. <span class="em">Uma observação</span>, não uma legenda técnica.</p>
<div class="rodape"><span>@perfil</span><span>05</span></div>
```

### E06 · Hero-statement (afirmação única)
Um pensamento só, grande, com ar ao redor (razão de respiro válida).
```html
<div class="topo"><span class="label">Tese</span><span class="label">06</span></div>
<div class="preenche" style="justify-content:center;">
  <p class="h-sub" style="font-size:72px;">"O que você não publica<br><span class="destaque em">não existe.</span>"</p>
</div>
<div class="rodape"><span>@perfil</span><span>06</span></div>
```

### E07 · Lista anotada
3–4 itens com margem lateral anotada.
```html
<div class="topo"><span class="label">Como fazer</span><span class="label">07</span></div>
<div class="preenche" style="flex-direction:row; gap:40px;">
  <span class="margem">passo a passo</span>
  <div class="empilha" style="flex:1;">
    <div><p class="h-sub" style="font-size:48px;">1. Primeiro passo</p><p class="corpo suave">Detalhe curto.</p></div>
    <div class="fio"></div>
    <div><p class="h-sub" style="font-size:48px;">2. Segundo passo</p><p class="corpo suave">Detalhe curto.</p></div>
  </div>
</div>
<div class="rodape"><span>@perfil</span><span>07</span></div>
```

### E08 · Dado em destaque editorial
Número grande tratado como tipografia, não como dashboard.
```html
<div class="topo"><span class="label">Número</span><span class="label">08</span></div>
<div class="preenche">
  <p class="h-display" style="font-size:200px; color:var(--destaque); line-height:.8;">73%</p>
  <p class="corpo">das pessoas abandonam o carrossel <span class="em">antes do slide 4</span>. O seu não pode dar mole.</p>
</div>
<div class="rodape"><span>@perfil</span><span>08</span></div>
```

### E09 · Foto full-bleed + título sobreposto
Capa de impacto. Leia `imagens.md` e mapeie o sujeito.
```html
<section class="slide feed" style="padding:0;">
  <!-- SUJEITO: rosto no terço inferior-direito; zona segura = topo-esquerda -->
  <img class="foto" src="assets/capa.jpg" style="position:absolute; inset:0; object-position:center 60%;">
  <div style="position:relative; z-index:2; padding:96px 84px; display:flex; flex-direction:column; height:100%; background:linear-gradient(to bottom, rgba(0,0,0,.55), transparent 45%);">
    <h1 class="h-display" style="color:#fff;">Título<br>sobre foto.</h1>
    <div class="rodape" style="margin-top:auto; color:#fff; border-color:rgba(255,255,255,.3);"><span>@perfil</span><span>09</span></div>
  </div>
</section>
```

### E10 · CTA editorial
Fechamento com ação. Marque `.cta`.
```html
<section class="slide feed" data-cta>
  <div class="topo"><span class="label">Para fechar</span><span class="label">10</span></div>
  <div class="preenche">
    <p class="h-titulo">Se foi útil,<br><span class="em destaque">salva e compartilha.</span></p>
    <div class="cta-ed"><p class="corpo">Tem mais ensaio assim toda semana.</p><span class="pill-cta">seguir @perfil</span></div>
  </div>
  <div class="rodape"><span>@perfil</span><span>fim</span></div>
</section>
```

---

# SUÍÇO (S01–S10)

### S01 · Capa-método
```html
<section class="slide feed">
  <div class="topo"><span class="t-rotulo">Método</span><span class="t-meta">01 / 07</span></div>
  <div class="preenche">
    <h1 class="h-hero">Três passos<br>pra <span class="destaque">escalar</span>.</h1>
    <p class="corpo suave">Sem ferramenta nova. Só a ordem certa.</p>
  </div>
  <div class="rodape"><span>@perfil</span><span>arrasta →</span></div>
</section>
```

### S02 · Afirmação numerada
```html
<div class="topo"><span class="t-rotulo">Ponto 01</span><span class="t-meta">02 / 07</span></div>
<div class="preenche">
  <p class="num-mega">01</p>
  <h2 class="h-xl">Defina o resultado antes da ferramenta.</h2>
  <p class="corpo suave">Quem escolhe a ferramenta primeiro resolve o problema errado.</p>
</div>
<div class="rodape"><span>@perfil</span><span>02 / 07</span></div>
```

### S03 · Torre de KPI
```html
<div class="topo"><span class="t-rotulo">Resultados</span><span class="t-meta">03 / 07</span></div>
<div class="preenche">
  <div class="kpi-torre">
    <div class="kpi"><span class="v">3×</span><span class="l">mais entregas por semana</span></div>
    <div class="kpi"><span class="v">−40%</span><span class="l">tempo em retrabalho</span></div>
    <div class="kpi"><span class="v">0</span><span class="l">linha de código escrita à mão</span></div>
  </div>
</div>
<div class="rodape"><span>@perfil</span><span>03 / 07</span></div>
```

### S04 · Barra horizontal
```html
<div class="topo"><span class="t-rotulo">Onde vai o tempo</span><span class="t-meta">04 / 07</span></div>
<div class="preenche">
  <div class="hbar">
    <div class="linha"><div class="topo-linha"><span>Planejar</span><span>50%</span></div><div class="trilho"><div class="fill" style="width:50%"></div></div></div>
    <div class="linha"><div class="topo-linha"><span>Executar</span><span>30%</span></div><div class="trilho"><div class="fill" style="width:30%"></div></div></div>
    <div class="linha"><div class="topo-linha"><span>Revisar</span><span>20%</span></div><div class="trilho"><div class="fill" style="width:20%"></div></div></div>
  </div>
</div>
<div class="rodape"><span>@perfil</span><span>04 / 07</span></div>
```

### S05 · Matriz 2×2
```html
<div class="topo"><span class="t-rotulo">Quadro</span><span class="t-meta">05 / 07</span></div>
<div class="preenche">
  <div class="matriz">
    <div class="cel"><span class="n">01</span><span class="t">Rápido</span><span class="d">Entrega no mesmo dia.</span></div>
    <div class="cel"><span class="n">02</span><span class="t">Barato</span><span class="d">Sem time grande.</span></div>
    <div class="cel"><span class="n">03</span><span class="t">Escalável</span><span class="d">Replica em qualquer nicho.</span></div>
    <div class="cel"><span class="n">04</span><span class="t">Seu</span><span class="d">Você é o dono do processo.</span></div>
  </div>
</div>
<div class="rodape"><span>@perfil</span><span>05 / 07</span></div>
```

### S06 · Lista numerada com fio
```html
<div class="topo"><span class="t-rotulo">Checklist</span><span class="t-meta">06 / 07</span></div>
<div class="preenche">
  <div class="lista-num">
    <div class="item"><span class="n">1</span><span class="txt">Escreva o resultado em uma frase.</span></div>
    <div class="item"><span class="n">2</span><span class="txt">Quebre em passos verificáveis.</span></div>
    <div class="item"><span class="n">3</span><span class="txt">Delegue cada passo, revise no fim.</span></div>
  </div>
</div>
<div class="rodape"><span>@perfil</span><span>06 / 07</span></div>
```

### S07 · Print emoldurado + nota
Para tutorial / review. Preserve o print.
```html
<div class="topo"><span class="t-rotulo">Na prática</span><span class="t-meta">07 / 09</span></div>
<div class="preenche">
  <figure class="poco" style="height:560px; border:2px solid var(--tinta);">
    <img class="foto" src="assets/print.png" style="object-fit:contain; background:#fff;">
  </figure>
  <p class="corpo">A tela que você vê depois de aplicar o passo 2.</p>
</div>
<div class="rodape"><span>@perfil</span><span>07 / 09</span></div>
```

### S08 · Comparação em duas colunas
```html
<div class="topo"><span class="t-rotulo">Antes / Depois</span><span class="t-meta">08 / 09</span></div>
<div class="preenche" style="flex-direction:row; gap:48px;">
  <div style="flex:1;"><span class="t-meta">Antes</span><div class="fio"></div><p class="corpo" style="margin-top:24px;">Processo manual, 2 dias.</p></div>
  <div style="flex:1;"><span class="t-rotulo">Depois</span><div class="fio"></div><p class="corpo" style="margin-top:24px;">Pipeline, 20 minutos.</p></div>
</div>
<div class="rodape"><span>@perfil</span><span>08 / 09</span></div>
```

### S09 · Citação-sistema
```html
<div class="topo"><span class="t-rotulo">—</span><span class="t-meta">09 / 09</span></div>
<div class="preenche">
  <p class="h-statement">"Ferramenta não<br>é estratégia.<br><span class="destaque">Ordem é.</span>"</p>
</div>
<div class="rodape"><span>@perfil</span><span>09 / 09</span></div>
```

### S10 · CTA Suíço
```html
<section class="slide feed" data-cta>
  <div class="topo"><span class="t-rotulo">Próximo passo</span><span class="t-meta">fim</span></div>
  <div class="preenche">
    <h2 class="h-xl">Salva esse método<br>e aplica hoje.</h2>
    <div class="cta-suico"><p class="corpo suave">Mais sistema toda semana.</p><span class="pill-cta">seguir →</span></div>
  </div>
  <div class="rodape"><span>@perfil</span><span>fim</span></div>
</section>
```

---

# BOLD (B01–B10)

### B01 · Capa-gancho
```html
<section class="slide feed">
  <div class="topo"><span class="kicker">Tema · 01</span><span class="barra"></span></div>
  <div class="preenche">
    <h1 class="h-gancho">VERDADE<br>QUE NINGUÉM<br><span class="destaque">TE CONTA.</span></h1>
    <p class="corpo suave">Em 6 slides. Arrasta.</p>
  </div>
  <div class="rodape"><span>@perfil</span><span class="pagina">arrasta →</span></div>
</section>
```

### B02 · Número-mega
```html
<div class="topo"><span class="kicker">Dado · 02</span><span class="barra"></span></div>
<div class="preenche">
  <p class="num-mega">9</p>
  <p class="lead">em cada 10 desistem<br>antes de tentar de verdade.</p>
</div>
<div class="rodape"><span>@perfil</span><span class="pagina">02</span></div>
```

### B03 · Lista numerada Bold
```html
<div class="topo"><span class="kicker">Passos · 03</span><span class="barra"></span></div>
<div class="preenche">
  <div class="lista-num">
    <div class="item"><span class="n">01</span><span class="txt"><b>Pare de assistir.</b> Comece a fazer.</span></div>
    <div class="item"><span class="n">02</span><span class="txt"><b>Erre rápido.</b> O agente conserta.</span></div>
    <div class="item"><span class="n">03</span><span class="txt"><b>Publique.</b> Feito é melhor que perfeito.</span></div>
  </div>
</div>
<div class="rodape"><span>@perfil</span><span class="pagina">03</span></div>
```

### B04 · Frase-soco
```html
<div class="topo"><span class="kicker">Real · 04</span><span class="barra"></span></div>
<div class="preenche" style="justify-content:center;">
  <p class="citacao">VOCÊ NÃO<br>TEM FALTA<br>DE TEMPO.<br><span class="destaque">TEM FALTA<br>DE FOCO.</span></p>
</div>
<div class="rodape"><span>@perfil</span><span class="pagina">04</span></div>
```

### B05 · Tag + ponto
```html
<div class="topo"><span class="kicker">Sacada · 05</span><span class="barra"></span></div>
<div class="preenche">
  <span class="tag">o pulo do gato</span>
  <h2 class="h-grande">DELEGA O<br>PASSO, NÃO<br><span class="destaque">A DECISÃO.</span></h2>
</div>
<div class="rodape"><span>@perfil</span><span class="pagina">05</span></div>
```

### B06 · Print sobre fundo escuro
```html
<div class="topo"><span class="kicker">Na tela · 06</span><span class="barra"></span></div>
<div class="preenche">
  <figure class="poco" style="height:640px; border:3px solid var(--destaque);">
    <img class="foto" src="assets/print.png" style="object-fit:contain; background:#000;">
  </figure>
  <p class="corpo suave">O resultado em 20 minutos.</p>
</div>
<div class="rodape"><span>@perfil</span><span class="pagina">06</span></div>
```

### B07 · Mito × Verdade
```html
<div class="topo"><span class="kicker">Mito · 07</span><span class="barra"></span></div>
<div class="preenche" style="gap:56px;">
  <div><span class="tag">mito</span><p class="h-medio" style="margin-top:20px;">"PRECISA SABER PROGRAMAR."</p></div>
  <div><span class="tag">verdade</span><p class="h-medio destaque" style="margin-top:20px;">PRECISA SABER MANDAR.</p></div>
</div>
<div class="rodape"><span>@perfil</span><span class="pagina">07</span></div>
```

### B08 · Capa full-bleed Bold (story)
Para Reels/Stories. Mapeie sujeito (`imagens.md`).
```html
<section class="slide story" style="padding:0;">
  <img class="foto" src="assets/capa.jpg" style="position:absolute; inset:0; object-position:center 50%;">
  <div style="position:relative; z-index:2; height:100%; padding:220px 80px 260px; display:flex; flex-direction:column; background:linear-gradient(to top, rgba(0,0,0,.8), transparent 50%); justify-content:flex-end;">
    <h1 class="h-gancho" style="color:#fff;">TÍTULO<br><span class="destaque">GIGANTE.</span></h1>
  </div>
</section>
```

### B09 · Antes/Depois Bold
```html
<div class="topo"><span class="kicker">Transformação · 08</span><span class="barra"></span></div>
<div class="preenche" style="gap:48px;">
  <div><span class="tag">antes</span><p class="h-medio" style="margin-top:16px;">2 DIAS NO MANUAL.</p></div>
  <div style="width:100%; height:4px; background:var(--linha);"></div>
  <div><span class="tag">depois</span><p class="h-medio destaque" style="margin-top:16px;">20 MIN NO PIPELINE.</p></div>
</div>
<div class="rodape"><span>@perfil</span><span class="pagina">08</span></div>
```

### B10 · CTA Bold
```html
<section class="slide feed" data-cta>
  <div class="topo"><span class="kicker">Bora · fim</span><span class="barra"></span></div>
  <div class="preenche">
    <h2 class="h-grande">CURTIU?<br><span class="destaque">SALVA E<br>SEGUE.</span></h2>
    <div class="cta-box"><p class="corpo">Conteúdo de verdade, sem enrolação.</p><span class="pill-cta">@seu_perfil</span></div>
  </div>
  <div class="rodape"><span>@perfil</span><span class="pagina">fim</span></div>
</section>
```
