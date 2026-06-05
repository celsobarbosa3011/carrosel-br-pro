# Carrossel BR Pro · skill de carrossel para Instagram & LinkedIn

Skill para Claude Code / Codex que transforma artigo, roteiro, print ou ideia em **carrossel pronto pra publicar** — em português, com três sistemas visuais profissionais e saída em PNG no tamanho certo do feed brasileiro.

> Inspirada na arquitetura da [guizang-social-card-skill](https://github.com/op7418/guizang-social-card-skill) (小红书/WeChat), mas reconstruída do zero pro contexto BR: Instagram 4:5, LinkedIn, Stories, nichos brasileiros e tudo em PT-BR — incluindo um terceiro sistema visual (Bold) feito pra estética de creator brasileiro.

## O que ela faz

- 🎴 **Carrossel de feed** (1080×1350), card quadrado (1080×1080) e capa de Stories/Reels (1080×1920).
- 🖋 **Três sistemas visuais**: Editorial (revista), Suíço (grid/dado) e Bold (alto contraste de feed).
- 🎨 **14 temas prontos** — não inventa cor, protege o estilo.
- 🧩 **30 layouts** (E01–E10, S01–S10, B01–B10) com HTML pronto pra colar.
- 📐 **1 ideia por slide, capa que prende, último slide é CTA** — estrutura embutida no workflow.
- 🗂 **Funciona para qualquer nicho** — atalhos prontos para os mais comuns no BR (finanças, direito, saúde, tech/vibe coding, educação, marketing, fitness, moda, religião, pets, esporte...) + procedimento universal que roteia qualquer outro assunto.
- 🖼 **Workflow de imagem** — foto do usuário primeiro; busca em Pexels/Unsplash/Flickr com atribuição.
- 🤖 **Pipeline HTML único → PNG** via Playwright. Sem build de frontend.
- ✅ **Validador de layout** que mede o DOM real (overflow, borda, rodapé, fonte mínima, densidade, CTA).

## Instalação

### Opção A — git clone (manual)
```bash
git clone https://github.com/SEU-USUARIO/carrossel-br-pro.git ~/.claude/skills/carrossel-br-pro
cd ~/.claude/skills/carrossel-br-pro && npm install
```

### Opção B — gerenciador de skills
```bash
npx skills add https://github.com/SEU-USUARIO/carrossel-br-pro --skill carrossel-br-pro
cd ~/.claude/skills/carrossel-br-pro && npm install
```

> **Detalhe que evita frustração:** o Claude Code descobre skills em `~/.claude/skills/` no início da sessão. Se você acabou de criar a pasta, **reinicie o Claude Code uma vez** pra ele passar a vigiá-la. O `npm install` baixa o Chromium do Playwright (precisa de internet).

## Como usar

Depois de instalar, fale natural com o Claude Code:

```
Transforma esse texto num carrossel de 6 slides pro Instagram, estilo Bold, cor de destaque vermelha. [cola seu conteúdo]
```

Outros pedidos que disparam a skill:

```
Faz um carrossel pro LinkedIn sobre esse artigo, tom mais sóbrio.
Vira esses 3 prints num tutorial de carrossel, estilo Suíço azul.
Transforma essa reflexão num card quadrado de citação, estilo editorial.
Capa de Reels pra esse tema, título gigante.
```

## Estrutura

```
carrossel-br-pro/
├── SKILL.md                       ← workflow de 8 passos (arquivo principal)
├── README.md
├── HANDOFF.md                     ← fatos + histórico de versão
├── package.json
├── render.mjs                     ← HTML → PNG (Playwright)
├── validar-deck.mjs               ← validador de layout
├── assets/
│   ├── template-editorial.html    ← semente Editorial (6 temas)
│   ├── template-suico.html        ← semente Suíço (4 destaques)
│   └── template-bold.html         ← semente Bold (4 temas)
└── references/
    ├── plataformas.md             ← proporções, safe-zones, nomenclatura
    ├── sistema-visual.md          ← regras duras dos 3 sistemas
    ├── temas.md                   ← 14 paletas
    ├── layouts.md                 ← 30 esqueletos de slide
    ├── componentes.md             ← fontes, escala, mínimos, preenchimento
    ├── planejamento-conteudo.md   ← gancho, quebra, copy, CTA
    ├── catalogo-nichos.md         ← atalhos + roteamento universal (qualquer nicho)
    ├── imagens.md                 ← texto sobre foto, busca, atribuição
    ├── producao.md                ← pipeline de render
    └── checklist-qa.md            ← checagem antes de entregar
```

## Princípios

1. **Skill é instrução, não mágica.** Você orquestra; o agente executa.
2. **Estrutura > decoração.** Tamanho, contraste e grid carregam a hierarquia.
3. **Layout > liberdade.** Escolha um dos 30 esqueletos e adapte — não invente página do zero.
4. **Foto do usuário primeiro.** É o que tira a cara de IA.
5. **1 ideia por slide, último slide é CTA.** Sem exceção.
6. **Não inventa dado.** Sem o número real, reescreve a frase.

## Licença

MIT. Adapte, venda serviço em cima, faça sua versão. Crédito é bem-vindo, não obrigatório.
