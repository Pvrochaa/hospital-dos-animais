# Site v2 — Hospital dos Animais (versão alternativa / "carta na manga")

Segunda proposta de site, mais elaborada e **animada/interativa**, para apresentar ao cliente
como alternativa ao `../site/index.html`. Mesma identidade e conteúdo; acabamento e interações elevados.

## O que muda em relação ao v1 (`../site/`)

- Barra de progresso de scroll + header que encolhe/ganha sombra ao rolar
- Animações de entrada (reveal) seção por seção, com stagger
- Contadores animados (+50 anos, 5,0★, 7 dias) que sobem ao entrar na tela
- Linha de batimento cardíaco (ECG) animada no card do hero + "blobs" que flutuam
- Faixa de destaques em movimento contínuo (marquee)
- Banda de estatísticas em destaque
- **Depoimentos em slider** interativo (auto-play + setas + dots, pausa no hover)
- **FAQ acordeão** (novo — também ajuda em SEO)
- Botão flutuante de WhatsApp pulsante + botão "voltar ao topo"
- Hovers ricos nos cards (serviços preenchem com a cor da marca)

## Acessibilidade / robustez

- Respeita `prefers-reduced-motion` (desliga animações).
- Se o JS não rodar, um fallback garante que todo o conteúdo apareça (nada fica preso invisível).
- Tema claro/escuro automático via `prefers-color-scheme` (igual v1).

## Publicar

Igual ao v1: arrastar a pasta `site-v2/` no Netlify Drop, ou apontar o repositório.
1 arquivo, sem build. Fontes via Google Fonts.

## Pendências (mesmas do v1)

Fotos reais no lugar dos placeholders, `og-image.jpg`, confirmar horário/nota Google/WhatsApp, domínio.
