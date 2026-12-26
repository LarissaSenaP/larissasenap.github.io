# Portfólio de Larissa Leiticia

Site pessoal em português e inglês, feito em HTML, CSS e JavaScript puros e preparado para o GitHub Pages: https://larissasenap.github.io/

## Problema

Apresentar, em poucos segundos, o que faço, os projetos que criei e como falar comigo.

## Estrutura

```
larissasenap.github.io/
├── index.html          página em português
├── en/index.html       página em inglês
├── 404.html            página de erro
├── assets/
│   ├── css/estilo.css  cores, medidas e componentes
│   ├── js/principal.js menu, simulação, filtro, PDF e copiar link
│   ├── fontes/         Barlow e IBM Plex Sans, com licenças
│   └── img/            foto, ícone, projetos e imagem de compartilhamento
├── robots.txt
└── sitemap.xml
```

Não há etapa de build. Sem JavaScript, todo o conteúdo continua visível; somem apenas a simulação, o filtro e os botões de PDF e de copiar.

## Tecnologias

HTML, CSS, JavaScript e GitHub Pages.

## Instalação e uso

Baixe a pasta e abra `index.html` no navegador.

## Como atualizar

- **Novo projeto:** copie um bloco `<article class="projeto">` e troque os textos e a imagem (800 × 450).
- **Nova experiência:** copie um item da lista `trajetoria` e ajuste `data-area`, usado pelo filtro.
- **Simulação:** os textos ficam no bloco `dados-simulacao` de cada página.
- **Cores e medidas:** ficam no começo de `estilo.css`.
- **Sempre:** faça a mesma mudança em `index.html` e em `en/index.html`.

## Versões

Veja o [CHANGELOG.md](CHANGELOG.md).

As fontes usam a licença SIL Open Font License 1.1. Os textos e dados pessoais não podem ser reutilizados.
