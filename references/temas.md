# Temas — paletas prontas

Escolha uma paleta pronta. **Não invente hex aleatório** — exceto se o usuário tiver cor de marca obrigatória. O valor da skill é saída consistente; liberdade de cor quebra o estilo.

Trocar tema = trocar um atributo no `<html>`. Todo CSS usa `var(--...)`.

---

## EDITORIAL — `data-tema`

| Tema           | Fundo / Tinta / Destaque         | Quando usar |
| -------------- | -------------------------------- | ----------- |
| `tinta`        | `#f1efea` / `#0a0a0b` / `#a3331f`| Padrão. Negócio, opinião, quando não souber escolher. |
| `indigo`       | `#f1f3f5` / `#0a1f3d` / `#1f5fa3`| Tech, pesquisa, IA, dado. |
| `floresta`     | `#f5f1e8` / `#1a2e1f` / `#7a5a1f`| Natureza, saúde, sustentável, não-ficção. |
| `kraft`        | `#eedfc7` / `#2a1e13` / `#a3491f`| Nostalgia, humanidades, leitura, literatura. |
| `duna`         | `#f0e6d2` / `#1f1a14` / `#9a6a2f`| Arte, design, criatividade, moda. |
| `meia-noite`   | `#0e0d0c` / `#ece2cf` / `#d4a04a`| Único escuro. Cinema, noite, capa de impacto, key art. |

## SUÍÇO — `data-destaque` (a base papel/tinta é fixa)

| Destaque        | Cor       | Quando usar |
| --------------- | --------- | ----------- |
| `azul-klein`    | `#002FA7` | Padrão. Negócio, lançamento, produto de IA, método. |
| `amarelo`       | `#FFD500` | Jovem, esporte, varejo, consumo, Y2K. |
| `verde-limao`   | `#9FE000` | Eco, saúde, geração Z, marca verde. |
| `laranja`       | `#FF5A1F` | Alerta, notícia, indústria, energia. |

## BOLD — `data-tema`

| Tema             | Fundo / Tinta / Destaque         | Quando usar |
| ---------------- | -------------------------------- | ----------- |
| `carvao-vermelho`| `#121113` / `#f4f1ec` / `#ff2e3f`| Padrão. Tech, vibe coding, hot take, urgência. |
| `preto-neon`     | `#0a0a0a` / `#f6f6f6` / `#c6ff00`| Viral, gamer, gen Z, energia máxima. |
| `creme-tinta`    | `#f0e9dd` / `#15130f` / `#e2401c`| Bold mas claro — finanças, negócios sérios. |
| `azul-eletrico`  | `#0b1020` / `#eef2ff` / `#3b6bff`| Corporativo com punch, fintech, SaaS. |

---

## Como casar nicho × sistema × tema (sugestão, não regra)

| Nicho               | 1ª escolha                          | Alternativa |
| ------------------- | ----------------------------------- | ----------- |
| Finanças            | Bold `creme-tinta` ou `carvao-vermelho` | Suíço `azul-klein` |
| Direito / jurídico  | Editorial `tinta` ou `indigo`       | Suíço `azul-klein` |
| Saúde / medicina    | Editorial `floresta`                | Suíço `verde-limao` |
| Tech / Vibe Coding  | Bold `carvao-vermelho` ou `preto-neon` | Suíço `azul-klein` |
| Educação / concurso | Suíço `azul-klein`                  | Editorial `tinta` |
| Marketing / negócios| Bold `azul-eletrico`                | Suíço `laranja` |
| Gastronomia         | Editorial `kraft` ou `duna`         | — |
| Viagem / lifestyle  | Editorial `duna` ou `meia-noite`    | — |
| Fitness             | Bold `preto-neon`                   | Suíço `verde-limao` |

Para regra brand obrigatória: o usuário manda o hex, você substitui só `--destaque` no bloco do tema escolhido, mantendo o resto.
