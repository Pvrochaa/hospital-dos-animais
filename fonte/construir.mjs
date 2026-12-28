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

const btZap = (rotulo, texto, classe = 'bt') => `<a class="${classe}" href="${zap(texto)}" ${FORA}>${icone.zap}${rotulo}</a>`;
const btRota = (classe = 'bt vazado') => `<a class="${classe}" href="${ROTA}" ${FORA}>${icone.rota}Como chegar</a>`;
const status = '<p class="status" data-status><i></i><span>Seg a sáb 9h às 20h · Dom 9h às 14h</span></p>';
const foto = (n, w, h, tam, extra = 'loading="lazy"', alt = '') =>
  `<img src="/assets/${n}.webp" srcset="/assets/${n}-p.webp ${w / 2}w, /assets/${n}.webp ${w}w" sizes="${tam}" width="${w}" height="${h}" alt="${alt}" ${extra}>`;

/* ---------- blocos ---------- */

const palco = `
<div class="palco" data-palco>
  <svg class="v" viewBox="0 0 770 940" aria-hidden="true"><path d="M31 241H291L403 369L520 241H740L399 926H373Z"/></svg>
  <div class="pets">
    <button type="button" class="pet gato" data-especie="gato" aria-label="Meu pet é um gato">${foto('gato', 620, 1066, '(max-width:900px) 45vw, 300px', 'fetchpriority="high"')}</button>
    <button type="button" class="pet cao" data-especie="cao" aria-label="Meu pet é um cão">${foto('cao', 760, 775, '(max-width:900px) 60vw, 380px', 'fetchpriority="high"')}</button>
  </div>
  <svg class="pulso" viewBox="0 0 770 940" aria-hidden="true"><g transform="translate(20 230)"><path class="ecg" pathLength="1" d="${logo.e}"/><path class="coracao" d="${logo.h}"/></g></svg>
</div>`;

const heroHome = `
<section class="abre">
  <div class="caixa abre-grade">
    <div class="abre-texto">
      ${status}
      <h1><span data-nome="Seu pet">Seu pet</span> não sabe dizer onde dói. <em>A gente sabe onde procurar.</em></h1>
      <p class="lide">Consulta, exame, ultrassom e cirurgia para cães e gatos, na Tijuca há mais de 50 anos. O atendimento é por ordem de chegada: pode vir.</p>
      <div class="acoes">${btZap('Chamar no WhatsApp')}${btRota()}</div>
      <form class="quem" data-quem>
        <fieldset><legend>Quem precisa de cuidado?</legend>
          <div class="troca">
            <label><input type="radio" name="especie" value="cao" checked><span>Cão</span></label>
            <label><input type="radio" name="especie" value="gato"><span>Gato</span></label>
          </div>
        </fieldset>
        <label class="nome"><span>Nome do pet</span><input type="text" data-campo-nome maxlength="18" autocomplete="off" placeholder="Ex.: Mel"></label>
      </form>
    </div>
    ${palco}
  </div>
</section>`;

const guia = `
<section class="guia" id="sintomas">
  <div class="caixa">
    <div class="cab"><h2>O que <span data-nome="seu pet">seu pet</span> tem?</h2>
      <p>Toque no que está acontecendo. A gente diz com que pressa vir e já deixa a mensagem pronta.</p></div>
    <div class="guia-grade" data-guia>
      <div class="sinais" data-sinais role="group" aria-label="O que está acontecendo"></div>
      <div class="resposta" data-resposta aria-live="polite">
        <h3>Na dúvida, chame.</h3>
        <p>Respirar com dificuldade, convulsão, desmaio, atropelamento ou gato que não consegue urinar: não espere, venha direto.</p>
        <div class="acoes">${btZap('Chamar no WhatsApp', undefined, 'bt')}<a class="bt vazado claro" href="tel:+552141062887">${icone.fone}Ligar</a></div>
      </div>
    </div>
    <p class="miudo">Isto orienta a urgência, não é diagnóstico. Só o veterinário, examinando, pode dizer o que o pet tem.</p>
  </div>
</section>`;

const servicosHome = `
<section class="bloco" id="servicos">
  <div class="caixa serv-grade">
    <div class="serv-foto"><div class="forma">${foto('aussie', 820, 697, '(max-width:900px) 80vw, 460px')}</div></div>
    <div>
      <div class="cab"><h2>Da vacina à cirurgia, no mesmo lugar.</h2></div>
      <div class="lista">${SERVICOS.map((s, i) => `
        <details name="serv"${i === 0 ? ' open' : ''}><summary>${s.nome}</summary><div><p>${s.curto}</p><a class="link" href="/servicos#${s.id}">Como funciona</a></div></details>`).join('')}
      </div>
    </div>
  </div>
</section>`;

const equipe = `<ul class="equipe">${EQUIPE.map((n) => `<li>${n}</li>`).join('')}</ul>`;

const horarios = `
<div class="semana" data-semana>
  ${[['Seg', 20], ['Ter', 20], ['Qua', 20], ['Qui', 20], ['Sex', 20], ['Sáb', 20], ['Dom', 14]].map(([d, f], i) => `<div class="dia" data-dia="${(i + 1) % 7}"><b>${d}</b><div class="trilho"><span class="${f === 14 ? 'curto' : ''}"></span></div><small>9h às ${f}h</small></div>`).join('')}
</div>
<p class="miudo">Feriados podem ter escala reduzida. Confirme no WhatsApp antes de vir.</p>`;

const visita = `
<section class="bloco areia" id="horarios">
  <div class="caixa">
    <div class="cab"><h2>Não precisa marcar. É só chegar.</h2>
      <p>Casos de urgência passam na frente. Fora do horário, mande mensagem: respondemos sempre que possível.</p></div>
    ${horarios}
    <div class="time"><h3>Quem atende</h3>${equipe}</div>
  </div>
</section>`;

const estrelas = '<span class="estrelas" role="img" aria-label="5 de 5 estrelas">★★★★★</span>';
const falas = `<div class="falas">${AVALIACOES.map((a) => `<figure>${estrelas}<blockquote>${a.texto}</blockquote><figcaption>${a.nome}, no Google</figcaption></figure>`).join('')}</div>`;

const avaliacoes = `
<section class="bloco">
  <div class="caixa">
    <div class="cab"><h2>Quem traz, conta.</h2></div>
    ${falas}
    <p><a class="link" href="${PERFIL}" ${FORA}>Ver o hospital no Google</a></p>
  </div>
</section>`;

const marcar = `
<section class="bloco marcar" id="agendar">
  <div class="caixa marcar-grade">
    <form data-marcar>
      <div class="cab"><h2>Prefere combinar antes?</h2><p>Escolha e envie. A equipe confirma pelo WhatsApp o que dá para deixar marcado.</p></div>
      <fieldset><legend>O que você precisa?</legend><div class="chips">
        ${['Consulta', 'Vacina', 'Exame', 'Ultrassom', 'Castração', 'Cirurgia'].map((s, i) => `<label><input type="radio" name="servico" value="${s}"${i === 0 ? ' checked' : ''}><span>${s}</span></label>`).join('')}
      </div></fieldset>
      <fieldset><legend>Para quem?</legend><div class="chips">
        <label><input type="radio" name="especie-m" value="cao" checked><span>Cão</span></label><label><input type="radio" name="especie-m" value="gato"><span>Gato</span></label>
      </div></fieldset>
      <fieldset><legend>Que dia?</legend><div class="chips" data-dias><label><input type="radio" name="dia" value="" checked><span>O quanto antes</span></label></div></fieldset>
      <div class="campos">
        <label class="campo"><span>Nome do pet</span><input type="text" data-campo-nome maxlength="18" autocomplete="off"></label>
        <label class="campo"><span>Seu nome</span><input type="text" name="tutor" maxlength="40" autocomplete="name"></label>
      </div>
      <button class="bt" type="submit">${icone.zap}Enviar pelo WhatsApp</button>
    </form>
    <div class="conversa" aria-hidden="true">
      <div class="conversa-topo"><img src="/assets/logo-branca.svg" width="34" height="33" alt="" loading="lazy"><b>Hospital dos Animais</b></div>
      <div class="balao" data-previa>Olá! Gostaria de marcar uma consulta para o meu cão.</div>
    </div>
  </div>
</section>`;

const onde = `
<section class="bloco" id="contato">
  <div class="caixa onde">
    <div class="mapa"><iframe src="${MAPA}" title="Mapa: Rua Barão de Mesquita, 408, Tijuca" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
    <div>
      <h2>Rua Barão de Mesquita, 408</h2>
      <p>Tijuca, Rio de Janeiro</p>
      ${status}
      <dl class="fatos">
        <div><dt>WhatsApp</dt><dd><a href="${zap()}" ${FORA}>(21) 96404-7262</a></dd></div>
        <div><dt>Telefone</dt><dd><a href="tel:+552141062887">(21) 4106-2887</a></dd></div>
        <div><dt>Instagram</dt><dd><a href="https://instagram.com/ha.hospitaldosanimais" ${FORA}>@ha.hospitaldosanimais</a></dd></div>
      </dl>
      ${btRota('bt')}
    </div>
  </div>
</section>`;

const topoPagina = (titulo, texto, img) => `
<section class="topo-pag"><div class="caixa topo-grade"><div><h1>${titulo}</h1><p class="lide">${texto}</p></div>${img ? `<div class="topo-foto">${img}</div>` : ''}</div></section>`;

const chamada = `
<section class="chamada"><div class="caixa"><h2>Percebeu algo diferente? Traga.</h2><div class="acoes">${btZap('Chamar no WhatsApp')}${btRota('bt vazado claro')}</div></div></section>`;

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
    dados: negocio, corpo: heroHome + guia + servicosHome + visita + avaliacoes + marcar + onde },
  { arq: 'servicos', url: '/servicos', titulo: 'Serviços veterinários na Tijuca | Hospital dos Animais',
    desc: 'Consultas, cirurgias, vacinas, exames laboratoriais, ultrassom e castração para cães e gatos na Tijuca, RJ.',
    corpo: topoPagina('Tudo o que ele precisa, num endereço só.', 'Consulta, exame, imagem e cirurgia no mesmo lugar, com a mesma equipe acompanhando o caso.', foto('beagle', 760, 878, '(max-width:900px) 60vw, 380px', 'fetchpriority="high"'))
      + `<section class="bloco"><div class="caixa pag-serv"><nav class="indice" aria-label="Serviços">${SERVICOS.map((s) => `<a href="#${s.id}">${s.nome}</a>`).join('')}</nav><div>${SERVICOS.map((s) => `<article id="${s.id}"><h2>${s.nome}</h2><p>${s.longo}</p>${itens(s.itens)}${btZap(s.botao, s.zap, 'link')}</article>`).join('')}</div></div></section>` + chamada },
  { arq: 'quem-atendemos', url: '/quem-atendemos', titulo: 'Cães e gatos de todas as idades | Hospital dos Animais, Tijuca',
    desc: 'Atendimento veterinário para cães e gatos de todas as raças e idades na Tijuca: filhotes, adultos e idosos.',
    corpo: topoPagina('Do primeiro dia à melhor idade.', 'Cães e gatos de todas as raças, portes e idades. O cuidado certo muda conforme eles crescem.', foto('filhote', 560, 796, '(max-width:900px) 50vw, 330px', 'fetchpriority="high"'))
      + `<section class="bloco"><div class="caixa"><div class="cab"><h2>Em que fase ele está?</h2></div><div class="fases" data-fases><div class="abas" role="tablist" aria-label="Fase da vida">${FASES.map((f, i) => `<button type="button" role="tab" id="aba-${i}" aria-controls="fase-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${f.nome}</button>`).join('')}</div>${FASES.map((f, i) => `<div role="tabpanel" id="fase-${i}" aria-labelledby="aba-${i}"><h3>${f.titulo}</h3><p>${f.texto}</p>${itens(f.itens)}</div>`).join('')}</div></div></section>
      <section class="bloco areia"><div class="caixa dupla"><div><h2>Cães</h2><p>De filhotes na primeira vacina a idosos em acompanhamento. Cada porte e cada raça envelhece de um jeito, e isso muda o que a gente procura na consulta.</p></div><div><h2>Gatos</h2><p>Gato estressado esconde sintoma, e esconde bem. Por isso o manejo é calmo e a atenção vai para os sinais discretos.</p></div></div><div class="caixa"><p class="nota"><b>É outra espécie?</b> Nosso foco são cães e gatos. Antes de trazer uma ave, um roedor ou um réptil, <a href="${zap('Olá! Meu pet não é cão nem gato. Vocês atendem? É um(a): ')}" ${FORA}>pergunte no WhatsApp</a> se conseguimos atender.</p><div class="time"><h3>Quem atende</h3>${equipe}</div></div></section>` + chamada },
  { arq: 'depoimentos', url: '/depoimentos', titulo: 'Avaliações de tutores | Hospital dos Animais, Tijuca',
    desc: 'O que os tutores dizem do Hospital dos Animais, veterinário na Tijuca, em avaliações publicadas no Google.',
    corpo: topoPagina('Quem traz, conta.', 'Avaliações publicadas por tutores no Google, do jeito que foram escritas.', foto('tuxedo', 800, 707, '(max-width:900px) 60vw, 400px', 'fetchpriority="high"'))
      + `<section class="bloco"><div class="caixa">${falas}<div class="nota"><p><b>Já trouxe seu pet aqui?</b> Sua avaliação ajuda outros tutores da Tijuca a escolher.</p><a class="bt" href="${PERFIL}" ${FORA}>Avaliar no Google</a></div></div></section>` + chamada },
  { arq: 'duvidas', url: '/duvidas', titulo: 'Dúvidas frequentes | Hospital dos Animais, Tijuca', dados: faq,
    desc: 'Horário, ordem de chegada, emergência, exames, castração e o que levar na consulta: respostas do Hospital dos Animais.',
    corpo: topoPagina('Pergunte antes de sair de casa.', 'As dúvidas que mais chegam até a recepção.')
      + `<section class="bloco"><div class="caixa estreita"><label class="busca"><span>Buscar uma dúvida</span><input type="search" data-busca placeholder="Ex.: jejum, castrar, emergência"></label><p class="vazio" data-vazio hidden>Nada por aqui. <a href="${zap('Olá! Tenho uma dúvida: ')}" ${FORA}>Pergunte no WhatsApp</a>.</p>${DUVIDAS.map((g) => `<div class="grupo" data-grupo><h2>${g.nome}</h2><div class="lista">${g.itens.map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`).join('')}</div></div>`).join('')}</div></section>` + chamada },
  { arq: 'contato', url: '/contato', titulo: 'Contato e horário | Hospital dos Animais, Tijuca',
    desc: 'Rua Barão de Mesquita, 408, Tijuca. Segunda a sábado das 9h às 20h, domingo das 9h às 14h. WhatsApp (21) 96404-7262.',
    corpo: topoPagina('Venha, ligue ou escreva.', 'O atendimento é por ordem de chegada. O WhatsApp é o caminho mais rápido para avisar que você está vindo.')
      + onde + `<section class="bloco areia"><div class="caixa"><div class="cab"><h2>Aberto todos os dias.</h2></div>${horarios}</div></section>
      <section class="bloco"><div class="caixa estreita"><h2>Antes de sair de casa</h2>${itens(['<b>Leve a carteira de vacinação</b> e exames anteriores, se tiver.', '<b>Anote o que mudou:</b> quando começou, o que ele comeu, como estão o xixi e o cocô.', '<b>Cão na guia, gato na caixa de transporte</b> fechada.', '<b>É urgente?</b> Avise no WhatsApp que está a caminho.'])}</div></section>` + marcar },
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
<meta name="theme-color" content="#F6F1E7">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Hospital dos Animais">
<meta property="og:title" content="${p.titulo}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${SITE}${p.url}">
<meta property="og:image" content="${SITE}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/logo-cor.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/icone-180.png">
<link rel="preload" href="/assets/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/jakarta.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${versao('site.css')}">
<script src="${versao('site.js')}" defer></script>${p.dados ? `\n<script type="application/ld+json">${JSON.stringify(p.dados)}</script>` : ''}
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo"><div class="caixa">
  <a class="marca" href="/"><img src="/assets/logo-cor.svg" width="44" height="43" alt=""><span>Hospital dos Animais</span></a>
  <button class="abrir" type="button" aria-expanded="false" aria-controls="menu" data-menu>Menu</button>
  <nav id="menu" aria-label="Principal">${MENU.map(([u, n]) => `<a href="${u}"${u === p.url ? ' aria-current="page"' : ''}>${n}</a>`).join('')}${btZap('WhatsApp', undefined, 'bt menor')}</nav>
</div></header>
<main id="conteudo">${p.corpo}</main>
<footer class="rodape"><div class="caixa">
  <div class="rodape-grade">
    <div class="rodape-marca"><img src="/assets/logo-branca.svg" width="92" height="89" alt="" loading="lazy"><p>Hospital dos Animais<br>Na Tijuca há mais de 50 anos</p></div>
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
writeFileSync(new URL('404.html', saida), pagina({ url: '/', titulo: 'Página não encontrada | Hospital dos Animais', desc: 'Página não encontrada.', corpo: topoPagina('Essa página fugiu da coleira.', 'O endereço não existe ou mudou. <a href="/">Voltar ao início</a>.', foto('tuxedo', 800, 707, '60vw', '')) }).replace(/<link rel="canonical"[^>]+>/, '<meta name="robots" content="noindex">'));
writeFileSync(new URL('robots.txt', saida), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(new URL('sitemap.xml', saida), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${PAGINAS.map((p) => `<url><loc>${SITE}${p.url}</loc></url>`).join('')}</urlset>\n`);
console.log('ok', PAGINAS.length, 'páginas');
