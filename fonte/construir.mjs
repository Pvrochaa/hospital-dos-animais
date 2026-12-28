// Gera as páginas em ../publico. Uso: node fonte/construir.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { SERVICOS, FASES, AVALIACOES, DUVIDAS, EQUIPE } from './conteudo.mjs';

const aqui = new URL('./', import.meta.url);
const saida = new URL('../publico/', import.meta.url);
const logo = JSON.parse(readFileSync(new URL('logo.json', aqui), 'utf8'));
const SITE = 'https://hospital-dos-animais.vercel.app';
const ZAP = '5521964047262';
const ROTA = 'https://www.google.com/maps/dir/?api=1&amp;destination=Rua+Bar%C3%A3o+de+Mesquita+408+Tijuca+Rio+de+Janeiro+RJ';
const PERFIL = 'https://www.google.com/maps/search/?api=1&amp;query=Hospital+dos+Animais+Rua+Bar%C3%A3o+de+Mesquita+408+Tijuca+Rio+de+Janeiro';
const MAPA = 'https://maps.google.com/maps?q=Rua%20Bar%C3%A3o%20de%20Mesquita%2C%20408%20-%20Tijuca%2C%20Rio%20de%20Janeiro%20-%20RJ&amp;z=16&amp;output=embed';
const zap = (t = 'Olá! Vim pelo site do Hospital dos Animais.') => `https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`;
const FORA = 'target="_blank" rel="noopener"';
const versao = (a) => `/assets/${a}?v=${createHash('sha1').update(readFileSync(new URL('assets/' + a, saida))).digest('hex').slice(0, 8)}`;

const icone = {
  zap: '<svg class="i" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.4.6c-.2.2-.3.4-.1.7.2.3.9 1.4 1.9 2.3 1.3 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l.9-1c.2-.2.4-.2.6-.1l1.9.9c.3.2.4.3.5.4.1.3.1.9-.2 1.5Z"/></svg>',
  fone: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"/></svg>',
  rota: '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.6 7-12a7 7 0 1 0-14 0c0 5.400 7 12 7 12Z"/><circle cx="12" cy="10" r="2.600"/></svg>',
};

const btZap = (rotulo, texto, classe = 'bt') => `<a class="${classe}" href="${zap(texto)}" ${FORA}>${classe.startsWith('bt') ? icone.zap : ''}${rotulo}</a>`;
const btRota = (classe = 'bt vazado') => `<a class="${classe}" href="${ROTA}" ${FORA}>Como chegar</a>`;
const foto = (n, w, h, tam, alt = '', extra = 'loading="lazy"') =>
  `<img src="/assets/${n}.webp" srcset="/assets/${n}-p.webp ${w / 2}w, /assets/${n}.webp ${w}w" sizes="${tam}" width="${w}" height="${h}" alt="${alt}" ${extra}>`;
const JA = 'fetchpriority="high"';

/* ---------- blocos ---------- */

const heroHome = `
<section class="capa" data-capa="cao">
  <div class="capa-fotos">
    ${foto('capa-cao', 1500, 1080, '(max-width:900px) 100vw, 66vw', 'Cão ruivo olhando para cima, com a língua de fora', JA)}
    ${foto('capa-gato', 1500, 1080, '(max-width:900px) 100vw, 66vw', 'Gato ruivo deitado, olhando para cima')}
  </div>
  <div class="capa-verde"><div class="caixa"><div class="capa-texto">
    <h1>Cuidando dos cães e gatos da Tijuca há&nbsp;mais de 50&nbsp;anos.</h1>
    <p class="lide">Consultas, vacinas, exames e cirurgias. É por ordem de chegada, todos os dias da semana.</p>
    <div class="acoes">${btZap('Falar no WhatsApp', undefined, 'bt claro')}${btRota('bt contorno')}</div>
  </div></div></div>
  <div class="capa-troca" role="group" aria-label="Seu pet é">
    <label><input type="radio" name="pet-capa" data-pet value="cao" checked><span>Cão</span></label>
    <label><input type="radio" name="pet-capa" data-pet value="gato"><span>Gato</span></label>
  </div>
</section>
<div class="caixa"><dl class="faixa">
  <div><dt>Hoje</dt><dd data-status><span>Seg a sáb 9h às 20h, dom 9h às 14h</span></dd></div>
  <div><dt>Endereço</dt><dd><a href="${ROTA}" ${FORA}>Rua Barão de Mesquita, 408</a></dd></div>
  <div><dt>Telefone</dt><dd><a href="tel:+552141062887">(21) 4106-2887</a></dd></div>
  <div><dt>WhatsApp</dt><dd><a href="${zap()}" ${FORA}>(21) 96404-7262</a></dd></div>
</dl></div>`;

const servicosHome = `
<section class="bloco" id="servicos"><div class="caixa">
  <div class="cab"><h2>Tudo o que seu pet precisa, no mesmo lugar</h2></div>
  <div class="grade">${SERVICOS.map((s) => `<a href="/servicos#${s.id}"><div class="moldura">${foto(s.id, 960, 720, '(max-width:900px) 45vw, 370px')}</div><h3>${s.nome}</h3><p>${s.curto}</p></a>`).join('')}</div>
</div></section>`;

const guia = `
<section class="bloco salvia" id="sintomas"><div class="caixa">
  <div class="cab"><h2>Seu pet não está bem?</h2><p>Toque no que está acontecendo e veja com que pressa trazer.</p></div>
  <div class="guia" data-guia>
    <div>
      <form class="quem" data-quem>
        <fieldset><legend>Seu pet é</legend><div class="rostos">
          <label><input type="radio" name="especie" data-pet value="cao" checked><span>${foto('rosto-cao', 240, 240, '64px')}Cão</span></label>
          <label><input type="radio" name="especie" data-pet value="gato"><span>${foto('rosto-gato', 240, 240, '64px')}Gato</span></label>
        </div></fieldset>
        <label class="campo"><span>Nome dele (opcional)</span><input type="text" data-campo-nome maxlength="18" autocomplete="off"></label>
      </form>
      <div class="sinais" data-sinais role="group" aria-label="O que está acontecendo"></div>
    </div>
    <div class="resposta" data-resposta aria-live="polite">
      <p class="nivel">Venha direto se houver</p>
      <h3>Falta de ar, convulsão, desmaio, atropelamento ou gato que não consegue urinar.</h3>
      <p>Nesses casos, não espere resposta por mensagem.</p>
      <div class="acoes"><a class="bt" href="tel:+552141062887">Ligar agora</a>${btZap('WhatsApp', undefined, 'bt vazado')}</div>
    </div>
  </div>
  <p class="miudo">Esta orientação ajuda a decidir a pressa. Não substitui a avaliação do veterinário.</p>
</div></section>`;

const horarios = `
<table class="horas"><caption>Horário de atendimento</caption><tbody>
${['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'].map((d, i) => `<tr data-dia="${(i + 1) % 7}"><th scope="row">${d}</th><td>9h às ${i === 6 ? 14 : 20}h</td></tr>`).join('')}
</tbody></table>
<p class="miudo">Em feriados o horário pode mudar. Confirme pelo WhatsApp.</p>`;

const equipe = `<div class="equipe"><h3>Corpo clínico</h3><ul>${EQUIPE.map((n) => `<li>${n}<span>Atendimento clínico</span></li>`).join('')}</ul></div>`;

const visita = `
<section class="bloco" id="horarios"><div class="caixa visita">
  <div>
    <div class="cab"><h2>Como funciona o atendimento</h2></div>
    <ol class="passos">
      <li><b>Venha no horário de funcionamento.</b> Não é preciso marcar. Traga a carteira de vacinação e exames anteriores, se tiver.</li>
      <li><b>A recepção registra o seu pet.</b> A ordem é de chegada, e casos urgentes passam na frente.</li>
      <li><b>O veterinário examina e explica.</b> Se for preciso exame ou ultrassom, é feito aqui.</li>
      <li><b>Você sai com a orientação completa.</b> Tratamento, receita quando houver e data do retorno.</li>
    </ol>
    <div class="visita-foto">${foto('familia', 960, 720, '(max-width:900px) 100vw, 620px', 'Casal na janela com o cachorro')}</div>
  </div>
  <div>${horarios}${equipe}</div>
</div></section>`;

const falas = `<div class="falas">${AVALIACOES.map((a) => `<figure><blockquote>${a.texto}</blockquote><figcaption><b>${a.nome}</b>Avaliação no Google, 5 estrelas</figcaption></figure>`).join('')}</div>`;

const [destaque, ...outras] = AVALIACOES;
const avaliacoes = `
<section class="fala">
  <div class="fala-foto">${foto('fala', 1200, 800, '(max-width:900px) 100vw, 55vw', 'Cão de pelo longo ao ar livre')}</div>
  <div class="fala-verde"><div class="caixa"><figure>
    <blockquote>${destaque.texto}</blockquote>
    <figcaption><b>${destaque.nome}</b>Avaliação no Google, 5 estrelas</figcaption>
  </figure></div></div>
</section>
<section class="bloco"><div class="caixa">
  <div class="falas duas">${outras.map((a) => `<figure><blockquote>${a.texto}</blockquote><figcaption><b>${a.nome}</b>Avaliação no Google, 5 estrelas</figcaption></figure>`).join('')}</div>
  <p><a class="link" href="${PERFIL}" ${FORA}>Ver avaliações no Google</a></p>
</div></section>`;

const marcar = `
<section class="bloco salvia" id="agendar"><div class="caixa">
  <div class="cab"><h2>Prefere deixar marcado?</h2><p>Não é obrigatório, o atendimento é por ordem de chegada. Se quiser combinar antes, escolha abaixo e a equipe confirma.</p></div>
  <form class="marcar" data-marcar>
    <div class="marcar-campos">
      <fieldset><legend>O que ele precisa?</legend><div class="opcoes tres">
        ${['Consulta', 'Vacina', 'Exame', 'Ultrassom', 'Castração', 'Cirurgia'].map((s, i) => `<label><input type="radio" name="servico" value="${s}"${i === 0 ? ' checked' : ''}><span>${s}</span></label>`).join('')}
      </div></fieldset>
      <fieldset><legend>Quem vem?</legend><div class="rostos">
        <label><input type="radio" name="especie-m" data-pet value="cao" checked><span>${foto('rosto-cao', 240, 240, '64px')}Cão</span></label>
        <label><input type="radio" name="especie-m" data-pet value="gato"><span>${foto('rosto-gato', 240, 240, '64px')}Gato</span></label>
      </div></fieldset>
      <fieldset><legend>Qual dia é melhor?</legend><div class="opcoes dias" data-dias><label class="logo"><input type="radio" name="dia" value="" checked><span>O quanto antes</span></label></div></fieldset>
      <div class="campos">
        <label class="campo"><span>Nome do pet</span><input type="text" data-campo-nome maxlength="18" autocomplete="off"></label>
        <label class="campo"><span>Seu nome</span><input type="text" name="tutor" maxlength="40" autocomplete="name"></label>
      </div>
    </div>
    <div class="pedido" data-pedido="cao">
      <div class="pedido-fotos">${foto('marcar-cao', 900, 900, '(max-width:900px) 100vw, 420px')}${foto('marcar-gato', 900, 900, '(max-width:900px) 100vw, 420px')}</div>
      <div class="pedido-verde">
        <div aria-live="polite"><h3 data-resumo>Consulta para o seu cão</h3><p data-resumo-dia>O quanto antes</p></div>
        <button class="bt claro" type="submit">${icone.zap}Enviar pelo WhatsApp</button>
        <p class="pedido-nota">A mensagem abre pronta. É só enviar.</p>
      </div>
    </div>
  </form>
</div></section>`;

const onde = `
<section class="bloco" id="contato"><div class="caixa onde">
  <div>
    <h2>Rua Barão de Mesquita, 408</h2>
    <p class="lide">Tijuca, Rio de Janeiro</p>
    <dl class="fatos">
      <div><dt>Hoje</dt><dd data-status><span>Seg a sáb 9h às 20h, dom 9h às 14h</span></dd></div>
      <div><dt>WhatsApp</dt><dd><a href="${zap()}" ${FORA}>(21) 96404-7262</a></dd></div>
      <div><dt>Telefone</dt><dd><a href="tel:+552141062887">(21) 4106-2887</a></dd></div>
      <div><dt>Instagram</dt><dd><a href="https://instagram.com/ha.hospitaldosanimais" ${FORA}>@ha.hospitaldosanimais</a></dd></div>
    </dl>
    ${btRota('bt')}
  </div>
  <div class="mapa"><iframe src="${MAPA}" title="Mapa: Rua Barão de Mesquita, 408, Tijuca" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
</div></section>`;

const topoPagina = (titulo, texto, img, alt) => `
<section class="topo-pag">
  <div class="topo-foto">${foto(img, 1200, 800, '(max-width:900px) 100vw, 55vw', alt, JA)}</div>
  <div class="topo-verde"><div class="caixa"><div><h1>${titulo}</h1><p class="lide">${texto}</p></div></div></div>
</section>`;

const chamada = `
<section class="bloco salvia chamada"><div class="caixa"><div><h2>Traga seu pet</h2><p>Não precisa marcar. Se for urgente, avise que está a caminho.</p></div><div class="acoes">${btZap('Falar no WhatsApp')}${btRota()}</div></div></section>`;

const itens = (l) => `<ul class="itens">${l.map((t) => `<li>${t}</li>`).join('')}</ul>`;

/* ---------- páginas ---------- */

const negocio = {
  '@context': 'https://schema.org', '@type': 'VeterinaryCare', name: 'Hospital dos Animais', url: SITE + '/', image: SITE + '/assets/og.jpg', logo: SITE + '/assets/icone-512.png',
  telephone: '+55 21 4106-2887', address: { '@type': 'PostalAddress', streetAddress: 'Rua Barão de Mesquita, 408', addressLocality: 'Rio de Janeiro', addressRegion: 'RJ', addressCountry: 'BR' },
  areaServed: 'Tijuca, Rio de Janeiro', sameAs: ['https://instagram.com/ha.hospitaldosanimais'],
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '20:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '09:00', closes: '14:00' }],
};
const semTags = (t) => t.replace(/<[^>]+>/g, '');
const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: DUVIDAS.flatMap((g) => g.itens).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: semTags(a) } })) };

const PAGINAS = [
  { arq: 'index', url: '/', titulo: 'Hospital dos Animais | Veterinário na Tijuca, Rio de Janeiro',
    desc: 'Veterinário para cães e gatos na Tijuca há mais de 50 anos. Consultas, vacinas, exames, ultrassom e cirurgias, por ordem de chegada, todos os dias.',
    dados: negocio, corpo: heroHome + servicosHome + guia + visita + avaliacoes + marcar + onde },
  { arq: 'servicos', url: '/servicos', titulo: 'Serviços veterinários na Tijuca | Hospital dos Animais',
    desc: 'Consultas, cirurgias, vacinas, exames laboratoriais, ultrassom e castração para cães e gatos na Tijuca, RJ.',
    corpo: topoPagina('Serviços', 'Consulta, exame, imagem e cirurgia no mesmo lugar, com a mesma equipe acompanhando o caso.', 'topo-servicos', 'Beagle olhando para a câmera')
      + `<section class="bloco"><div class="caixa pag-serv"><div>${SERVICOS.map((s) => `<article id="${s.id}">${foto(s.id, 960, 720, '(max-width:900px) 100vw, 480px')}<div><h2>${s.nome}</h2><p>${s.longo}</p>${itens(s.itens)}${btZap(s.botao, s.zap, 'link')}</div></article>`).join('')}</div></div></section>` + chamada },
  { arq: 'quem-atendemos', url: '/quem-atendemos', titulo: 'Cães e gatos de todas as idades | Hospital dos Animais, Tijuca',
    desc: 'Atendimento veterinário para cães e gatos de todas as raças e idades na Tijuca: filhotes, adultos e idosos.',
    corpo: topoPagina('Cães e gatos de todas as idades', 'Atendemos todas as raças e portes. O acompanhamento muda conforme a fase da vida.', 'topo-pets', 'Gato e cão deitados lado a lado na grama')
      + `<section class="bloco"><div class="caixa"><div class="cab"><h2>O que acompanhar em cada fase</h2></div><div class="fases" data-fases><div class="abas" role="tablist" aria-label="Fase da vida">${FASES.map((f, i) => `<button type="button" role="tab" id="aba-${i}" aria-controls="fase-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${f.nome}</button>`).join('')}</div>${FASES.map((f, i) => `<div role="tabpanel" id="fase-${i}" aria-labelledby="aba-${i}">${foto(f.foto, 960, 720, '(max-width:900px) 100vw, 540px')}<div><h3>${f.titulo}</h3><p>${f.texto}</p>${itens(f.itens)}</div></div>`).join('')}</div></div></section>
      <section class="bloco salvia"><div class="caixa dupla"><div><h2>Cães</h2><p>De filhotes na primeira vacina a idosos em acompanhamento. Cada porte e cada raça envelhece de um jeito, e isso muda o que a gente procura na consulta.</p></div><div><h2>Gatos</h2><p>Gato estressado esconde sintoma, e esconde bem. Por isso o manejo é calmo e a atenção vai para os sinais discretos.</p></div></div><div class="caixa"><p class="nota"><b>É outra espécie?</b> Nosso foco são cães e gatos. Antes de trazer uma ave, um roedor ou um réptil, <a href="${zap('Olá! Meu pet não é cão nem gato. Vocês atendem? É um(a): ')}" ${FORA}>pergunte no WhatsApp</a> se conseguimos atender.</p>${equipe}</div></section>` },
  { arq: 'depoimentos', url: '/depoimentos', titulo: 'Avaliações de tutores | Hospital dos Animais, Tijuca',
    desc: 'O que os tutores dizem do Hospital dos Animais, veterinário na Tijuca, em avaliações publicadas no Google.',
    corpo: topoPagina('O que dizem os tutores', 'Avaliações publicadas no Google, reproduzidas como foram escritas.', 'topo-tutores', 'Gato rajado deitado no sofá')
      + `<section class="bloco"><div class="caixa">${falas}<div class="nota"><p><b>Já trouxe seu pet aqui?</b> Sua avaliação ajuda outros tutores da Tijuca a escolher.</p><a class="bt" href="${PERFIL}" ${FORA}>Avaliar no Google</a></div></div></section>` + chamada },
  { arq: 'duvidas', url: '/duvidas', titulo: 'Dúvidas frequentes | Hospital dos Animais, Tijuca', dados: faq,
    desc: 'Horário, ordem de chegada, emergência, exames, castração e o que levar na consulta: respostas do Hospital dos Animais.',
    corpo: topoPagina('Dúvidas frequentes', 'Horário, urgência, exames, valores e o que levar na consulta.', 'topo-duvidas', 'Cão preto e branco na calçada')
      + `<section class="bloco"><div class="caixa estreita"><label class="busca"><span>Buscar uma dúvida</span><input type="search" data-busca placeholder="Ex.: jejum, castrar, emergência"></label><p class="vazio" data-vazio hidden>Nada por aqui. <a href="${zap('Olá! Tenho uma dúvida: ')}" ${FORA}>Pergunte no WhatsApp</a>.</p>${DUVIDAS.map((g) => `<div class="grupo" data-grupo><h2>${g.nome}</h2><div class="lista">${g.itens.map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`).join('')}</div></div>`).join('')}</div></section>` + chamada },
  { arq: 'contato', url: '/contato', titulo: 'Contato e horário | Hospital dos Animais, Tijuca',
    desc: 'Rua Barão de Mesquita, 408, Tijuca. Segunda a sábado das 9h às 20h, domingo das 9h às 14h. WhatsApp (21) 96404-7262.',
    corpo: topoPagina('Contato', 'O atendimento é por ordem de chegada. Se for urgente, avise que está a caminho.', 'topo-contato', 'Dois cães correndo em uma estrada de terra')
      + onde + `<section class="bloco"><div class="caixa dupla"><div>${horarios}</div><div><h2>Antes de sair de casa</h2>${itens(['<b>Leve a carteira de vacinação</b> e exames anteriores, se tiver.', '<b>Anote o que mudou:</b> quando começou, o que ele comeu, como estão o xixi e o cocô.', '<b>Cão na guia, gato na caixa de transporte</b> fechada.', '<b>É urgente?</b> Avise no WhatsApp que está a caminho.'])}</div></div></section>` + marcar },
];

const MENU = [['/servicos', 'Serviços'], ['/quem-atendemos', 'Cães e gatos'], ['/duvidas', 'Dúvidas'], ['/contato', 'Contato']];

const pagina = (p) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${p.titulo}</title>
<meta name="description" content="${p.desc}">
<link rel="canonical" href="${SITE}${p.url}">
<meta name="theme-color" content="#1F5A4E">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Hospital dos Animais">
<meta property="og:title" content="${p.titulo}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${SITE}${p.url}">
<meta property="og:image" content="${SITE}${versao('og.jpg')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/logo-cor.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/icone-180.png">
<link rel="preload" href="/assets/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/hanken.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${versao('site.css')}">
<script src="${versao('site.js')}" defer></script>${p.dados ? `\n<script type="application/ld+json">${JSON.stringify(p.dados)}</script>` : ''}
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo"><div class="caixa">
  <a class="marca" href="/"><img src="/assets/logo-cor.svg" width="54" height="52" alt=""><span>Hospital dos Animais</span></a>
  <button class="abrir" type="button" aria-expanded="false" aria-controls="menu" data-menu>Menu</button>
  <nav id="menu" aria-label="Principal">${MENU.map(([u, n]) => `<a href="${u}"${u === p.url ? ' aria-current="page"' : ''}>${n}</a>`).join('')}<a class="tel" href="tel:+552141062887">(21) 4106-2887</a>${btZap('WhatsApp', undefined, 'bt menor')}</nav>
</div></header>
<main id="conteudo">${p.corpo}</main>
<footer class="rodape"><div class="caixa">
  <div class="rodape-grade">
    <div class="rodape-marca"><img src="/assets/logo-branca.svg" width="132" height="128" alt="" loading="lazy"><p><b>Hospital dos Animais</b><br>Na Tijuca há mais de 50 anos</p></div>
    <nav aria-label="Rodapé">${MENU.map(([u, n]) => `<a href="${u}">${n}</a>`).join('')}<a href="/depoimentos">Avaliações</a></nav>
    <address>Rua Barão de Mesquita, 408<br>Tijuca, Rio de Janeiro<br><a href="${zap()}" ${FORA}>WhatsApp (21) 96404-7262</a><br><a href="tel:+552141062887">Telefone (21) 4106-2887</a></address>
  </div>
  <p class="credito">Site por Rochaa Corporation © 2026. Fotos ilustrativas.</p>
</div></footer>
<nav class="barra" aria-label="Atalhos"><a href="tel:+552141062887">${icone.fone}Ligar</a><a href="${ROTA}" ${FORA}>${icone.rota}Rota</a><a class="forte" href="${zap()}" ${FORA}>${icone.zap}WhatsApp</a></nav>
</body>
</html>
`;

for (const p of PAGINAS) writeFileSync(new URL(p.arq + '.html', saida), pagina(p));
writeFileSync(new URL('404.html', saida), pagina({ url: '/', titulo: 'Página não encontrada | Hospital dos Animais', desc: 'Página não encontrada.', corpo: topoPagina('Página não encontrada', 'O endereço não existe ou mudou. <a href="/">Voltar ao início</a>', 'topo-duvidas', '') }).replace(/<link rel="canonical"[^>]+>/, '<meta name="robots" content="noindex">'));
writeFileSync(new URL('robots.txt', saida), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(new URL('sitemap.xml', saida), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${PAGINAS.map((p) => `<url><loc>${SITE}${p.url}</loc></url>`).join('')}</urlset>\n`);
console.log('ok', PAGINAS.length, 'páginas');
