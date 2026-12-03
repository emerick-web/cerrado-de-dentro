# 🌿 Cerrado de Dentro

> **De fora parece mato seco. De dentro, é a caixa-d'água do Brasil.**

**Cerrado de Dentro: frutos, bichos e gente do coração do Brasil.**

🔗 **[Ver o site ao vivo](https://emerick-web.github.io/cerrado-de-dentro/)** · 📦 Versão **3.0** · 💻 [Código no GitHub](https://github.com/emerick-web/cerrado-de-dentro)

---

## O que é

**Cerrado de Dentro** é um site educativo e autoral sobre o Cerrado brasileiro, criado por **Enzo Emerick**. O ponto de partida é simples: o Cerrado costuma ser lembrado só como "mato seco", mas, estudando, o autor descobriu o contrário. É a savana mais biodiversa do planeta e o berço de rios que abastecem o país.

O site reúne esse aprendizado em uma linguagem leve, "sem pressa e sem jargão", com fotos, curiosidades e dados sobre o bioma, seus frutos, seus animais e as pessoas que cuidam dele.

## O que faz / Para que serve

O site serve para **apresentar o Cerrado a quem pouco o conhece** e mostrar por que ele importa. Na prática, ele permite:

- **Entender o bioma:** onde fica, o tamanho (cerca de 2 milhões de km², ou 24% do Brasil), o solo, as raízes profundas, o clima de chuva e seca e as seis paisagens (campo limpo, campo sujo, cerrado sentido restrito, cerradão, veredas e mata de galeria).
- **Ver o Cerrado de perto:** um carrossel com 15 fotos (ipês, veredas, araras, lobo-guará, tamanduá-bandeira, Chapada dos Veadeiros, entre outras) e um guia dos quatro tipos de ipê.
- **Explorar e guardar favoritos:** uma página interativa com frutos (pequi, baru, buriti, cagaita), bichos (lobo-guará, tamanduá-bandeira, ema) e gente (povos indígenas, quilombolas, apanhadoras de flores, geraizeiros), com abas, busca sem acento e botão "Guardar" que lembra as escolhas mesmo depois de fechar a página.
- **Conhecer lugares:** Chapada dos Veadeiros (GO), Jalapão (TO), Serra da Canastra (MG) e Chapada dos Guimarães (MT).
- **Entender as ameaças e o que fazer:** desmatamento, queimadas descontroladas, uso inadequado da água e fragmentação de habitats, com atitudes simples que ajudam a preservar.

### Páginas

| Página | Conteúdo |
|---|---|
| **Início** | Apresentação, carrossel de fotos, guia dos ipês e galeria |
| **O Cerrado** | Dados, números, paisagens, estações do ano, curiosidades e lugares |
| **Explorar** | Cards de frutos, bichos e gente, com busca, filtros e favoritos |
| **Vida e preservação** | Plantas, animais, água e solo, ameaças e atitudes que ajudam |
| **Contato** | Formulário de demonstração (nada é enviado) |
| **Entrar** | Login e cadastro de demonstração (nada é enviado ou salvo) |

## Valor e diferencial

- **Conteúdo com propósito:** não é só um catálogo bonito. Cada seção liga o bioma à água, à economia local e à conservação, sob a ideia de que *conhecer é o primeiro passo para proteger*.
- **Gente no centro:** além de plantas e animais, destaca povos indígenas, quilombolas, geraizeiros e apanhadoras de flores, que mostram como gerar renda mantendo o Cerrado em pé.
- **Acessibilidade de verdade:** painel com modo escuro, ajuste do tamanho da letra (100% a 150%), alto contraste e opção "sem animações". Também há link "Pular para o conteúdo", navegação por teclado (setas no carrossel e nas abas) e validação de formulários com mensagens que não dependem só de cor.
- **Leve e sem dependências:** feito só com HTML, CSS e JavaScript puro, sem frameworks, sem build e sem servidor. Abre direto no navegador.
- **Preferências lembradas:** tema, tamanho da letra e favoritos ficam salvos no navegador (`localStorage`), e o site continua funcionando se o navegador bloquear esse recurso.
- **Transparência nas imagens:** as fotos do Wikimedia Commons trazem autor e licença na legenda, e as imagens geradas por IA são identificadas como ilustrativas.

## Como usar

**Online:** acesse [emerick-web.github.io/cerrado-de-dentro](https://emerick-web.github.io/cerrado-de-dentro/). O site é publicado com o GitHub Pages.

**No seu computador:**

1. Baixe o repositório (botão **Code → Download ZIP**) e extraia os arquivos.
2. Abra o arquivo `index.html` no navegador.

Não há instalação nem comandos a rodar.

> **Atenção:** as fotos precisam ficar dentro da pasta `img/`, no mesmo nível do `index.html`. Se a pasta for movida ou renomeada, as imagens deixam de aparecer.

## Estrutura

```
cerrado-de-dentro/
├── index.html   # conteúdo e estrutura das páginas
├── style.css    # visual, paleta de cores e temas (claro, escuro, alto contraste)
├── script.js    # carrossel, busca, favoritos, acessibilidade, formulários e navegação
└── img/         # fotos e ilustrações do Cerrado
```

## Tecnologias

HTML5 · CSS3 · JavaScript (vanilla) · Hospedagem no GitHub Pages

Tipografia: Atkinson Hyperlegible (texto) e Young Serif (títulos), com fontes do sistema como alternativa.

## Créditos e licenças

- **Autoria e conteúdo:** Enzo Emerick.
- **Fotos:** vários autores via Wikimedia Commons, sob licenças Creative Commons (CC BY, CC BY-SA). Crédito e licença de cada foto aparecem na legenda do carrossel.
- **Ilustrações:** imagens geradas por IA, indicadas como "ilustrativas" no próprio site.

> Os formulários de contato, login e cadastro são **demonstrações**: nenhum dado é enviado, armazenado ou processado.
