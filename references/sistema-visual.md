# Sistema visual — regras duras e antipadrões

Três sistemas. Escolha **um** por pacote. Cada um tem regras inegociáveis.

---

## EDITORIAL (revista × papel)

**Sensação:** lento, pensado, feito à mão. Tipo *Monocle*, *Piauí*, *serrote*.

**Fontes:** display serifado (Fraunces), corpo serifado quieto (Newsreader), rótulo mono pequeno.

**Regras:**
- Sempre tem camada de atmosfera: grão de papel + leve aquarela no fundo. Já vem na semente (`.slide::before/::after`).
- Itálico é ferramenta, não enfeite — use pra dar voz, ênfase, voz autoral.
- Citação destacada (pull-quote) grande e serifada é assinatura do sistema.
- Hierarquia por **tamanho e itálico**, não por cor gritante.
- Margem anotada (`.margem`), ledger de duas colunas, capitular (`.drop`) são recursos clássicos.

**Teste de identidade Editorial:** título serifado sozinho NÃO faz um slide ser Editorial. Tem que ter (a) atmosfera de fundo E (b) pelo menos um recurso de revista (pull-quote, ledger, margem, capitular, foto-poço). Se você só trocou a fonte pra serifa, está errado.

---

## SUÍÇO (grid internacional)

**Sensação:** engenheirado, quantificado, decidido. Tipo Vignelli, Helvetica, relatório de design.

**Fontes:** grotesca neutra (Archivo), rótulo mono. Uma cor de destaque saturada, o resto preto/papel.

**Regras:**
- **Quanto maior, mais fino.** Título de 128px usa peso 300. Título de 64px usa peso 500. Nunca display grande em 700+.
- Grid rígido alinhado à **esquerda**. Nada centralizado, salvo o número-mega.
- Fios de cabelo (`.fio`) separam blocos. Sem sombra, sem card arredondado de SaaS.
- **Uma** cor de destaque por pacote. Ela marca números, rótulos e a barra de CTA — nada mais.
- Dado é o herói: KPI (`.kpi-torre`), barra horizontal (`.hbar`), matriz (`.matriz`).

**Antipadrão:** título de 100px em peso 800 com sombra. Isso é Bold, não Suíço. Se quer peso pesado, mude pro sistema Bold.

---

## BOLD (alto contraste / brutalista de feed)

**Sensação:** soco no olho. Estética que viraliza no feed brasileiro de tech, finanças e creator.

**Fontes:** display sans pesadíssimo (Anton, caixa alta), corpo grotesco (Archivo), rótulo mono. Fundo escuro ou cor chapada, uma cor neon de destaque.

**Regras:**
- Capa é gancho enorme em caixa alta, ocupando metade do slide. 1 promessa só.
- **Uma** palavra ou frase em destaque neon por slide. O resto fica na cor da tinta.
- Pouca decoração. O contraste E o tamanho fazem o trabalho.
- Número-mega (`.num-mega`) gigante pra slides de estatística.
- Lista numerada com `.n` neon é o cavalo de batalha do conteúdo.

**Antipadrão:** três cores diferentes brigando, gradiente roxo, emoji no título, sombra de "neon glow" exagerada. Bold é brutalista, não kitsch.

---

## Antipadrões que valem pros TRÊS sistemas

- **A. Texto vazando ou encostando na borda.** Margem segura mínima de 48px sempre.
- **B. Slide vertical com metade vazia.** Card social é folheado um a um — vazio lê como erro. Ver `componentes.md`.
- **C. Texto sobre foto sem teste de legibilidade.** Sempre faça o teste de miniatura (`imagens.md`).
- **D. Card aninhado / layout genérico de SaaS.** Não é dashboard. É editorial.
- **E. Todo slide igual.** Varie o ritmo: capa → ponto → dado → citação → CTA, cada um com layout diferente.
- **F. Inventar número/dado.** Se não tem o dado real, não cria. Reescreve a frase.
- **G. Instrução de uso dentro da imagem.** "Arrasta →" e número de página tudo bem; tutorial de como usar a skill, não.
