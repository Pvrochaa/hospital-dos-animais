(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ZAP = 'https://wa.me/5521964047262?text=';
  const el = (tag, attrs = {}, texto) => {
    const e = document.createElement(tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (texto) e.textContent = texto;
    return e;
  };

  /* ---------- horário (sempre o do Rio) ---------- */
  const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const CURTO = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const fecha = (d) => (d === 0 ? 14 : 20);
  const noRio = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, +x.value]));
    return { data: new Date(p.year, p.month - 1, p.day), hora: p.hour + p.minute / 60 };
  };
  const FIXOS = ['1/1', '20/1', '21/4', '23/4', '1/5', '7/9', '12/10', '2/11', '15/11', '20/11', '24/12', '25/12', '31/12'];
  const feriado = (d) => {
    if (FIXOS.includes(`${d.getDate()}/${d.getMonth() + 1}`)) return true;
    const y = d.getFullYear(), a = y % 19, b = Math.floor(y / 100), c = y % 100;
    const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const n = h + l - 7 * m + 114;
    const pascoa = new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
    return [-48, -47, -2, 0, 60].includes(Math.round((d - pascoa) / 864e5));
  };
  const situacao = () => {
    const { data, hora } = noRio(), d = data.getDay();
    if (feriado(data)) return { classe: '', aberto: null, texto: 'Data especial: confirme o horário no WhatsApp' };
    if (hora >= 9 && hora < fecha(d)) return { classe: 'aberto', aberto: true, texto: `Aberto agora, até as ${fecha(d)}h` };
    const hoje = hora < 9;
    const amanha = new Date(data); amanha.setDate(amanha.getDate() + 1);
    const volta = hoje ? 'hoje às 9h' : feriado(amanha) ? null : 'amanhã às 9h';
    return { classe: 'fechado', aberto: false, volta, texto: volta ? `Fechado agora. Abre ${volta}` : 'Fechado agora. Amanhã o horário pode mudar: confirme no WhatsApp' };
  };
  const atualizaHorario = () => {
    const s = situacao(), { data, hora } = noRio();
    $$('[data-status]').forEach((e) => { e.classList.remove('aberto', 'fechado'); if (s.classe) e.classList.add(s.classe); $('span', e).textContent = s.texto; });
    $$('[data-dia]').forEach((e) => {
      const hoje = +e.dataset.dia === data.getDay();
      e.classList.toggle('hoje', hoje);
      $('em', e)?.remove();
      if (hoje && hora >= 9 && hora <= 20) {
        const m = el('em'), pos = ((hora - 9) / 11) * 100 + '%';
        m.style.top = pos; m.style.setProperty('--agora', pos);
        $('.trilho', e).append(m);
      }
    });
  };
  atualizaHorario();
  setInterval(atualizaHorario, 60000);

  /* ---------- menu do celular ---------- */
  const botao = $('[data-menu]'), menu = $('#menu');
  const abre = (v) => { menu.classList.toggle('aberto', v); botao.setAttribute('aria-expanded', v); botao.textContent = v ? 'Fechar' : 'Menu'; };
  botao.addEventListener('click', () => abre(!menu.classList.contains('aberto')));
  menu.addEventListener('click', (e) => e.target.closest('a') && abre(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('aberto')) { abre(false); botao.focus(); } });

  /* ---------- o pet escolhido vale para a página toda ---------- */
  const pet = { especie: 'cao', nome: '' };
  const bicho = () => (pet.especie === 'cao' ? 'meu cão' : 'meu gato');
  const palco = $('[data-palco]');
  const ouvintes = [];
  const mudou = () => {
    $$('[data-nome]').forEach((e) => { e.textContent = pet.nome || e.dataset.nome; });
    $$('[data-campo-nome]').forEach((e) => { if (e !== document.activeElement) e.value = pet.nome; });
    $$('input[name="especie"],input[name="especie-m"]').forEach((e) => { e.checked = e.value === pet.especie; });
    if (palco) palco.dataset.ativo = pet.especie;
    ouvintes.forEach((f) => f());
  };
  const escolhe = (especie) => {
    if (pet.especie !== especie) { pet.especie = especie; mudou(); }
    const linha = palco && $('.ecg', palco);
    if (linha) { linha.style.animation = 'none'; linha.getBoundingClientRect(); linha.style.animation = ''; }
  };
  document.addEventListener('change', (e) => { if (e.target.matches('input[name="especie"],input[name="especie-m"]')) escolhe(e.target.value); });
  document.addEventListener('input', (e) => {
    if (!e.target.matches('[data-campo-nome]')) return;
    const n = e.target.value.trim().replace(/\s+/g, ' ');
    pet.nome = n && n[0].toUpperCase() + n.slice(1);
    mudou();
  });
  $('[data-quem]')?.addEventListener('submit', (e) => { e.preventDefault(); $('#sintomas').scrollIntoView(); });
  if (palco) {
    $$('.pet', palco).forEach((b) => b.addEventListener('click', () => escolhe(b.dataset.especie)));
    if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
      $('.abre').addEventListener('pointermove', (e) => {
        palco.style.setProperty('--mx', (e.clientX / innerWidth - 0.5) * 2);
        palco.style.setProperty('--my', (e.clientY / innerHeight - 0.5) * 1.2);
      });
    }
  }

  /* ---------- guia de urgência ----------
     Base: posts aprovados do hospital. Qualquer mudança aqui deve passar pelos veterinários. */
  const NIVEL = { agora: 'Não espere. Venha agora.', hoje: 'Venha hoje.', dias: 'Vale uma consulta nos próximos dias.', rotina: 'Sem pressa. Venha quando puder.' };
  const COMIDAS = {
    Chocolate: 'Quanto mais amargo, pior. Pode causar vômito, tremores e arritmia.',
    'Uva ou passa': 'Pode causar insuficiência renal em cães, mesmo em pouca quantidade.',
    'Cebola ou alho': 'Cru, cozido ou em pó. O efeito pode aparecer só dias depois: fraqueza, gengiva pálida e urina escura.',
    'Chiclete ou adoçante': 'O xilitol derruba o açúcar do sangue do cão em poucos minutos. Confira o rótulo.',
    'Macadâmia': 'Poucas unidades já podem causar vômito, febre, tremores e dificuldade para andar.',
  };
  const comeu = { r: 'Comeu algo perigoso', n: 'agora', m: 'comeu algo que pode fazer mal', t: 'Não espere os sintomas e não force o vômito. Anote o que foi e a quantidade, e traga a embalagem.' };
  const respira = 'Dificuldade para respirar é sempre urgente. Evite esforço e calor no caminho.';
  const crise = { r: 'Convulsão ou desmaio', n: 'agora', m: 'teve uma convulsão ou desmaio', t: 'Afaste objetos em volta e não coloque a mão na boca dele. Se conseguir, filme e marque quanto tempo durou.' };
  const trauma = { r: 'Atropelamento, queda ou sangramento', n: 'agora', m: 'sofreu um acidente ou está sangrando', t: 'Mesmo que pareça bem, pode haver lesão por dentro. Movimente o mínimo possível e venha.' };
  const rotina = { r: 'Vacina ou check-up', n: 'rotina', m: 'precisa de vacina ou check-up', t: 'Traga a carteira de vacinação. Para vacina, confirme antes pelo WhatsApp se a dose está disponível.' };
  const SINAIS = {
    cao: [
      { ...comeu, comidas: true },
      { r: 'Respira com dificuldade', n: 'agora', m: 'está respirando com dificuldade', t: respira },
      crise, trauma,
      { r: 'Vômito ou diarreia', n: 'hoje', m: 'está com vômito ou diarreia', t: 'Anote quantas vezes foi e se havia sangue. Com sangue, muita apatia ou em filhote, venha agora.' },
      { r: 'Não quer comer, está caidinho', n: 'hoje', m: 'não quer comer e está apático', t: 'Se ele rejeita até o petisco favorito, algo mudou. Conte quando começou e o que mais você notou.' },
      { r: 'Coceira, pele ou mancando', n: 'dias', m: 'está com coceira, problema de pele ou mancando', t: 'Se há dor forte, inchaço ou ele não apoia a pata, venha hoje.' },
      rotina,
    ],
    gato: [
      { r: 'Vai à caixa e não faz xixi', n: 'agora', m: 'tenta fazer xixi e não consegue', t: 'Pode ser obstrução urinária, que é grave e pode matar, principalmente em machos.' },
      { r: 'Respira de boca aberta', n: 'agora', m: 'está respirando de boca aberta', t: 'Gato não ofega para se refrescar como o cão. Pode ser problema no coração ou no pulmão. ' + respira },
      comeu, crise, trauma,
      { r: 'Vômitos repetidos', n: 'hoje', m: 'está vomitando várias vezes', t: 'Bola de pelo de vez em quando é comum. Mais de dois episódios no dia, sangue ou apatia, não.' },
      { r: 'Não come ou se esconde', n: 'hoje', m: 'não está comendo ou está se escondendo', t: 'Mais de 24 horas sem comer já pode afetar o fígado do gato. Esconder-se pode ser sinal de dor.' },
      { r: 'Bebe muita água, perde peso', n: 'dias', m: 'está bebendo muita água ou perdendo peso', t: 'Pode ser doença renal ou diabetes. Descobrir cedo faz diferença.' },
      rotina,
    ],
  };
  const guia = $('[data-guia]');
  if (guia) {
    const lista = $('[data-sinais]', guia), caixa = $('[data-resposta]', guia), inicial = [...caixa.children];
    const link = (classe, href, texto, fora) => el('a', { class: classe, href, ...(fora && { target: '_blank', rel: 'noopener' }) }, texto);
    const mostra = (s, comida) => {
      const st = situacao(), quem = pet.nome ? `${bicho()}, ${pet.nome},` : bicho();
      caixa.className = 'resposta ' + s.n;
      const partes = [el('h3', {}, NIVEL[s.n]), el('p', {}, comida ? COMIDAS[comida] + ' ' + s.t : s.t)];
      if (s.comidas) {
        const c = el('div', { class: 'comidas', role: 'group', 'aria-label': 'O que ele comeu' });
        Object.keys(COMIDAS).forEach((k) => {
          const b = el('button', { type: 'button', 'aria-pressed': k === comida }, k);
          b.addEventListener('click', () => { mostra(s, k); $('.comidas [aria-pressed=true]', caixa).focus({ preventScroll: true }); });
          c.append(b);
        });
        partes.push(c);
      }
      const grave = s.n === 'agora', acoes = el('div', { class: 'acoes' });
      if (st.aberto !== true && s.n !== 'rotina' && s.n !== 'dias') {
        partes.push(el('p', { class: 'aviso' }, st.aberto === null
          ? 'Hoje o horário pode ser diferente. Ligue antes de sair.' + (grave ? ' Se ninguém atender, procure um plantão veterinário 24 horas.' : '')
          : grave ? 'O hospital está fechado agora. Não espere resposta por mensagem: procure um plantão veterinário 24 horas.'
            : `O hospital está fechado agora${st.volta ? ' e abre ' + st.volta : ''}. Se piorar, procure um plantão veterinário 24 horas.`));
      }
      const oque = comida ? `comeu ${comida.toLowerCase()}` : s.m;
      const msg = `Olá! ${quem[0].toUpperCase() + quem.slice(1)} ${oque}. ${grave && st.aberto ? 'É urgente, estou a caminho.' : 'Podem me orientar?'}`;
      const zap = link('bt', ZAP + encodeURIComponent(msg), grave && st.aberto ? 'Avisar que estou indo' : 'Mandar no WhatsApp', true);
      if (grave && st.aberto === false) {
        zap.className = 'bt vazado claro';
        acoes.append(link('bt', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('veterinário 24 horas perto de mim'), 'Achar plantão 24h', true), zap);
      } else acoes.append(zap, link('bt vazado claro', 'tel:+552141062887', 'Ligar'));
      partes.push(acoes);
      caixa.replaceChildren(...partes);
      caixa.classList.remove('muda'); caixa.getBoundingClientRect(); caixa.classList.add('muda');
    };
    let especieAtual, escolhido;
    const monta = () => {
      if (especieAtual === pet.especie) { if (escolhido) mostra(escolhido); return; }
      especieAtual = pet.especie; escolhido = null;
      caixa.className = 'resposta'; caixa.replaceChildren(...inicial);
      lista.replaceChildren(...SINAIS[pet.especie].map((s) => {
        const b = el('button', { type: 'button', 'aria-pressed': 'false' }, s.r);
        b.addEventListener('click', () => {
          $$('button', lista).forEach((x) => x.setAttribute('aria-pressed', x === b));
          escolhido = s; mostra(s);
          if (innerWidth <= 900) caixa.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
        });
        return b;
      }));
    };
    monta(); ouvintes.push(monta);
  }

  /* ---------- combinar antes ---------- */
  const form = $('[data-marcar]');
  if (form) {
    const dias = $('[data-dias]', form), { data, hora } = noRio();
    for (let i = hora < fecha(data.getDay()) - 1 ? 0 : 1, n = 0; n < 6; i++, n++) {
      const d = new Date(data); d.setDate(d.getDate() + i);
      const rot = i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : `${CURTO[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}`;
      const l = el('label');
      l.append(el('input', { type: 'radio', name: 'dia', value: `${DIAS[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}` }), el('span', {}, rot));
      dias.append(l);
    }
    const ARTIGO = { Consulta: 'uma consulta', Vacina: 'uma vacina', Exame: 'um exame', Ultrassom: 'um ultrassom', Castração: 'uma castração', Cirurgia: 'uma cirurgia' };
    const texto = () => {
      const f = new FormData(form), dia = f.get('dia'), tutor = (f.get('tutor') || '').trim();
      return `Olá!${tutor ? ` Aqui é ${tutor}.` : ''} Gostaria de marcar ${ARTIGO[f.get('servico')]} para ${pet.especie === 'cao' ? 'o meu cão' : 'o meu gato'}${pet.nome ? ', ' + pet.nome : ''}.\n${dia ? `Dia de preferência: ${dia}.` : 'Pode ser o quanto antes.'}`;
    };
    const previa = () => { $('[data-previa]').textContent = texto(); };
    form.addEventListener('input', previa);
    form.addEventListener('submit', (e) => { e.preventDefault(); window.open(ZAP + encodeURIComponent(texto()), '_blank', 'noopener'); });
    ouvintes.push(previa); previa();
  }

  /* ---------- fases da vida ---------- */
  const fases = $('[data-fases]');
  if (fases) {
    const abas = $$('[role=tab]', fases);
    const ativa = (i, foco) => abas.forEach((a, k) => { a.setAttribute('aria-selected', k === i); a.tabIndex = k === i ? 0 : -1; $('#fase-' + k).hidden = k !== i; if (k === i && foco) a.focus(); });
    abas.forEach((a, i) => {
      a.addEventListener('click', () => ativa(i));
      a.addEventListener('keydown', (e) => { const p = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (p) ativa((i + p + abas.length) % abas.length, true); });
    });
    ativa(0);
  }

  /* ---------- busca nas dúvidas ---------- */
  const busca = $('[data-busca]');
  if (busca) {
    const limpa = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const itens = $$('[data-grupo] details').map((e) => ({ e, t: limpa(e.textContent) }));
    busca.addEventListener('input', () => {
      const termos = limpa(busca.value).split(/\s+/).filter(Boolean);
      itens.forEach(({ e, t }) => { e.hidden = !termos.every((q) => t.includes(q)); });
      $$('[data-grupo]').forEach((g) => { g.hidden = !$('details:not([hidden])', g); });
      $('[data-vazio]').hidden = itens.some(({ e }) => !e.hidden);
    });
  }
  mudou();
})();
