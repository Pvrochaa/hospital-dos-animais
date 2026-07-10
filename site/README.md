# Site — Hospital dos Animais

Site institucional estático (1 arquivo, sem build). Feito pela Rochaa Agência.

## Publicar (escolha um)

### Opção A — Netlify (mais fácil, arrastar e soltar)
1. Acesse https://app.netlify.com/drop
2. Arraste a pasta `site/` inteira para a área indicada
3. Pronto — sai um link `nome-aleatorio.netlify.app`
4. Em *Site settings → Domain* você troca por um domínio próprio (ex: `hospitaldosanimais.com.br`)

### Opção B — Vercel
1. `npm i -g vercel` (uma vez)
2. Dentro da pasta `site/`, rode `vercel` e siga o assistente

### Opção C — via MazyOS
Com o repositório versionado, dá pra usar o fluxo `/salvar` (commit + push) e conectar
o repositório ao Netlify/Vercel pra deploy automático a cada atualização.

## Antes de ir pro ar — checklist

- [ ] **Fotos reais:** trocar os painéis verdes por fotos da clínica, equipe e pets
      (hero + card de emergência). Áreas marcadas com "trocar por foto real".
- [ ] **`og-image.jpg`:** adicionar uma imagem 1200×630 nesta pasta (prévia ao compartilhar link).
- [ ] **Confirmar dados** (hoje assumidos a partir do Instagram):
  - Horário de funcionamento (e se é emergência 24h)
  - Nota real do Google (está como "5★")
  - Se atende "outros pets" (aves, roedores, coelhos) — senão, remover o 3º card em `#animais`
- [ ] **WhatsApp:** número usado é `55 21 96642-2178`. Conferir se é o número que recebe agendamentos.
- [ ] **Domínio:** registrar/apontar o domínio final.

## Onde editar o quê

Tudo em `index.html`:
- Número de WhatsApp: buscar por `5521966422178`
- Endereço: buscar por `Barão de Mesquita`
- Serviços: seção `id="servicos"`
- Animais atendidos: seção `id="animais"`
- Depoimentos: seção `id="depoimentos"`
- Cores da marca: variáveis no topo do `<style>` (`--pinheiro`, `--coracao`, etc.)
- Fontes: Poppins + Nunito Sans, carregadas via Google Fonts no `<head>`
