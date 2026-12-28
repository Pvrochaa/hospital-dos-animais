# Hospital dos Animais

Site do Hospital dos Animais, veterinário na Tijuca, Rio de Janeiro.
No ar em https://hospital-dos-animais.vercel.app

## Como mexer

- Textos: `fonte/conteudo.mjs` (serviços, fases, avaliações, dúvidas, equipe) e `fonte/construir.mjs` (páginas).
- Visual e interações: `publico/assets/site.css` e `publico/assets/site.js`.
- Direção visual: os bichos são os protagonistas. Fotos naturais grandes de cães e gatos em toda seção, verde da marca em áreas cheias, e a diagonal do "V" do logo separando verde e foto. Títulos em Bricolage Grotesque, texto em Hanken Grotesk. Nem template enfeitado, nem hospital humano.
- Horário: `fecha()` em `site.js`, mais os textos e o `openingHours` em `construir.mjs`.
- Guia de urgência ("Seu pet não está bem?"): `SINAIS` e `COMIDAS` em `site.js`. Mudança ali precisa do aval dos veterinários.

Depois de qualquer mudança: `node fonte/construir.mjs`. O push na `main` publica a pasta `publico/` na Vercel.

## Outras pastas

- `site/` e `site-v2/`: versões antigas, fora do ar (os endereços redirecionam).
- `design-guide.md`, `identidade-guia.html`: identidade visual.
- `automacao-whatsapp/`: plano e mensagens prontas.

Fotos dos pets: Unsplash, ilustrativas. Fontes: Bricolage Grotesque e Hanken Grotesk (OFL).

Desenvolvido por Rochaa Corporation.
