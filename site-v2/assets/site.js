(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* progress bar + header + back-to-top */
  var progress = document.getElementById('progress');
  var header = document.getElementById('header');
  var toTop = document.getElementById('toTop');
  function onScroll(){
    var h = document.documentElement;
    var sc = h.scrollTop || document.body.scrollTop;
    var max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max>0 ? (sc/max*100) : 0) + '%';
    header.classList.toggle('scrolled', sc > 8);
    toTop.classList.toggle('show', sc > 600);
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  toTop.addEventListener('click', function(){ window.scrollTo({top:0, behavior: reduce?'auto':'smooth'}); });

  /* reveal on scroll (with safety fallback) */
  var reveals = [].slice.call(document.querySelectorAll('.reveal'));
  function showAll(){ reveals.forEach(function(el){ el.classList.add('in'); }); }
  if (reduce || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:0.12, rootMargin:'0px 0px -8% 0px'});
    reveals.forEach(function(el){ io.observe(el); });
    setTimeout(showAll, 2200); /* fallback: nada fica preso escondido */
  }

  /* count-up */
  function runCount(el){
    var target = parseFloat(el.getAttribute('data-target'));
    var dec = parseInt(el.getAttribute('data-decimals')||'0',10);
    var suffix = el.getAttribute('data-suffix')||'';
    if (reduce){ el.textContent = target.toFixed(dec)+suffix; return; }
    var start = null, dur = 1400;
    function step(ts){
      if(!start) start = ts;
      var p = Math.min((ts-start)/dur, 1);
      var eased = 1-Math.pow(1-p,3);
      el.textContent = (target*eased).toFixed(dec).replace('.',',')+suffix;
      if(p<1) requestAnimationFrame(step); else el.textContent = target.toFixed(dec).replace('.',',')+suffix;
    }
    requestAnimationFrame(step);
  }
  var counts = [].slice.call(document.querySelectorAll('.count'));
  if (!('IntersectionObserver' in window)) { counts.forEach(runCount); }
  else {
    var cio = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ runCount(e.target); cio.unobserve(e.target); } });
    }, {threshold:0.6});
    counts.forEach(function(el){ cio.observe(el); });
  }

  /* testimonials slider */
  var track = document.getElementById('track');
  if (track){
    var slides = track.children.length, idx = 0;
    var dotsWrap = document.getElementById('dots'), dots = [];
    for (var i=0;i<slides;i++){ (function(i){ var b=document.createElement('button'); b.setAttribute('aria-label','Depoimento '+(i+1)); b.addEventListener('click',function(){go(i);}); dotsWrap.appendChild(b); dots.push(b); })(i); }
    function go(n){ idx=(n+slides)%slides; track.style.transform='translateX(-'+(idx*100)+'%)'; dots.forEach(function(d,i){ d.classList.toggle('active', i===idx); }); }
    document.getElementById('prev').addEventListener('click', function(){ go(idx-1); rest(); });
    document.getElementById('next').addEventListener('click', function(){ go(idx+1); rest(); });
    go(0);
    var timer=null;
    function play(){ if(reduce) return; timer=setInterval(function(){ go(idx+1); }, 5500); }
    function rest(){ if(timer){ clearInterval(timer); play(); } }
    var slider = track.closest('.slider');
    slider.addEventListener('mouseenter', function(){ if(timer) clearInterval(timer); });
    slider.addEventListener('mouseleave', function(){ rest(); });
    play();
  }

  /* faq accordion */
  [].slice.call(document.querySelectorAll('.qa')).forEach(function(qa){
    var btn = qa.querySelector('button'), ans = qa.querySelector('.ans');
    btn.addEventListener('click', function(){
      var open = qa.classList.toggle('open');
      btn.setAttribute('aria-expanded', open?'true':'false');
      ans.style.maxHeight = open ? (ans.scrollHeight+'px') : '0px';
    });
  });

  /* schedule form -> whatsapp */
  var f = document.getElementById('agendaForm');
  if (f) f.addEventListener('submit', function(e){
    e.preventDefault();
    var tipo=document.getElementById('tipo').value, esp=document.getElementById('especie').value,
        data=document.getElementById('data').value, nome=document.getElementById('nome').value.trim(),
        tel=document.getElementById('tel').value.trim();
    var msg='Olá! Gostaria de agendar um atendimento no Hospital dos Animais.%0A%0A'
      +'• Tipo: '+encodeURIComponent(tipo)+'%0A'
      +'• Pet: '+encodeURIComponent(esp)+'%0A'
      +(data?'• Dia preferido: '+encodeURIComponent(data)+'%0A':'')
      +(nome?'• Nome: '+encodeURIComponent(nome)+'%0A':'')
      +(tel?'• Telefone: '+encodeURIComponent(tel):'');
    window.open('https://wa.me/5521964047262?text='+msg,'_blank','noopener');
  });
})();
