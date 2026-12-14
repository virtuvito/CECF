# Site do Centro Educacional Corrêa de Freitas

Site institucional do CECF, escola no Jardim Gláucia, em Belford Roxo (RJ). Projeto da Virtù.

No ar: https://correadefreitas.netlify.app

## Arquivos

| Arquivo | O que é |
|---|---|
| `site/index.html` | O site inteiro, numa página só (HTML, CSS e JS, sem build) |
| `site/favicon.svg` | Ícone da aba, com o bonequinho de capelo da escola |
| `site/og-image.png` | Imagem que aparece quando o link é compartilhado (WhatsApp, Facebook) |
| `netlify.toml` | Configuração do Netlify: publica só a pasta `site/` |
| `docs/CONTEXTO-PROJETO.md` | Briefing, benchmark, decisões, pendências e histórico. Não é publicado no site |

## Como ver

Abra `site/index.html` no navegador. Não precisa instalar nada.

## Como publicar

Site estático, sem build. O Netlify publica só a pasta `site/` (definido no `netlify.toml`), então nada fora dela vai ao ar. Tudo o que for do site precisa ficar dentro de `site/`.

## Antes de ir ao ar de vez

Veja a lista de pendências com o cliente em `docs/CONTEXTO-PROJETO.md`.
