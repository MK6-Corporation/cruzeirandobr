/* Cruzeirando BR · site */
(function () {
  "use strict";

  /* ---------- CONFIGURAÇÃO ---------- */
  var PIXEL_ID = "1682151156723885"; // Meta Pixel da Cruzeirando BR
  var WHATSAPP = "5521966534511";    // (21) 96653-4511
  // URL do App da Web do Apps Script que grava os leads na aba "SITE CRUZEIRANDO".
  // Passo a passo em automacao/planilha-leads.gs. Vazio = não grava na planilha.
  var PLANILHA_URL = "https://script.google.com/macros/s/AKfycbw6L4UEZmxG_xV6ZQBXBEd8MVSleK45D-qbyrhbStRy6XGH4SRnIkSyTGENfX-f8YQ/exec";
  // Vídeo do topo (ex.: "assets/video/hero.mp4"). Vazio = foto do navio.
  var HERO_VIDEO = "assets/video/hero-cruzeirando.mp4";
  var HERO_VIDEO_MOBILE = ""; // versão vertical opcional (ex.: "assets/video/hero-vertical.mp4")

  /* ---------- META PIXEL ---------- */
  if (PIXEL_ID) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq("init", PIXEL_ID);
    fbq("track", "PageView");
  }
  function px(evento, dados) {
    if (window.fbq && PIXEL_ID) fbq("track", evento, dados || {});
  }

  var lista = window.CRUZEIROS || [];
  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  var meses = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];

  function dataBR(iso) {
    var p = iso.split("-");
    return p[2] + " " + meses[+p[1] - 1] + " " + p[0];
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function linkWA(texto) {
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto);
  }

  /* ---------- CARTÕES DE CRUZEIRO ---------- */
  var nomesCat = { reveillon: "Réveillon", travessia: "Travessias", brasil: "Pelo Brasil", "america-do-sul": "América do Sul", europa: "Europa" };
  var elLista = document.getElementById("listaCruzeiros");
  var elFiltros = document.getElementById("filtros");

  // esconde cruzeiros cuja data já passou
  var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  lista = lista.filter(function (c) { return !c.saida || new Date(c.saida + "T00:00:00") >= hoje; });

  function fotosDe(c) {
    if (c.fotos && c.fotos.length) return c.fotos;
    return c.foto ? [{ src: c.foto, alt: c.fotoAlt || c.navio }] : [];
  }
  function carrossel(c) {
    var fs = fotosDe(c);
    if (!fs.length) return '<div class="cruz__semfoto"><div><b>' + esc(c.navio) + '</b><span>' + esc(c.companhia || "") + '</span></div></div>';
    var slides = fs.map(function (f, i) {
      return '<figure><img src="' + esc(f.src) + '" alt="' + esc(f.alt || c.navio) + '" loading="' + (i ? "lazy" : "eager") + '" width="900" height="506">' +
        (f.credito ? '<figcaption>' + esc(f.credito) + '</figcaption>' : "") + '</figure>';
    }).join("");
    if (fs.length < 2) return '<div class="carrossel"><div class="carrossel__trilho">' + slides + '</div></div>';
    return '<div class="carrossel" data-carrossel>' +
      '<div class="carrossel__trilho" tabindex="0" aria-label="Fotos do ' + esc(c.navio) + '">' + slides + '</div>' +
      '<button class="carrossel__seta carrossel__seta--ant" type="button" aria-label="Foto anterior">‹</button>' +
      '<button class="carrossel__seta carrossel__seta--prox" type="button" aria-label="Próxima foto">›</button>' +
      '<div class="carrossel__pontos">' + fs.map(function (_, i) { return '<span' + (i ? "" : ' class="ativo"') + '></span>'; }).join("") + '</div></div>';
  }

  function cartao(c, i) {
    var foto = carrossel(c);
    var preco = c.preco
      ? '<div><small>a partir de</small><span class="cruz__valor">' + brl.format(c.preco) + ' <em>por pessoa</em></span></div><p class="cruz__nota">' + esc(c.precoNota || "") + (c.parcela ? '<b class="cruz__parcela">' + esc(c.parcela) + '</b>' : "") + '</p>'
      : '<div><small>valor</small><span class="cruz__valor">Sob consulta</span></div>';
    return '<article class="cruz revela" style="--atraso:' + ((i % 2) * 0.12) + 's" data-cat="' + esc(c.categoria) + '">' +
      '<div class="cruz__foto">' + foto + (c.etiqueta ? '<span class="cruz__tag">' + esc(c.etiqueta) + '</span>' : "") + '</div>' +
      '<div class="cruz__corpo">' +
        '<p class="cruz__navio">' + esc(c.navio) + '</p>' +
        '<h3>' + esc(c.titulo) + '</h3>' +
        '<ul class="cruz__dados"><li><b>Saída:</b> ' + dataBR(c.saida) + '</li><li><b>' + c.noites + ' noites</b></li><li><b>Embarque:</b> ' + esc(c.porto) + '</li></ul>' +
        (c.roteiro && c.roteiro.length ? '<ul class="roteiro" aria-label="Roteiro">' + c.roteiro.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + '</ul>' : "") +
        (c.destaque ? '<p class="cruz__destaque">' + esc(c.destaque) + '</p>' : "") +
        '<div class="cruz__preco">' + preco + '</div>' +
        (c.aviso ? '<p class="cruz__aviso">' + esc(c.aviso) + '</p>' : "") +
        '<a class="btn btn--marinho" data-cotar="' + esc(c.id) + '" href="#cotacao">Quero cotar este cruzeiro</a>' +
      '</div></article>';
  }

  function render(cat) {
    var itens = cat && cat !== "todos" ? lista.filter(function (c) { return c.categoria === cat; }) : lista;
    if (!itens.length) {
      elLista.innerHTML = '<div class="vazio"><h3>Novos roteiros chegando</h3><p>Estamos separando as próximas saídas. Enquanto isso, conte para a gente a sua data e cotamos para você.</p></div>';
    } else {
      elLista.innerHTML = itens.map(cartao).join("");
    }
    observar(elLista.querySelectorAll(".revela"));
    iniciarCarrosseis();
  }

  if (elLista) {
    var cats = [];
    lista.forEach(function (c) { if (cats.indexOf(c.categoria) < 0) cats.push(c.categoria); });
    if (cats.length > 1) {
      elFiltros.innerHTML = ['<button type="button" data-cat="todos" aria-pressed="true">Todos</button>']
        .concat(cats.map(function (k) { return '<button type="button" data-cat="' + k + '" aria-pressed="false">' + (nomesCat[k] || k) + "</button>"; })).join("");
      elFiltros.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        elFiltros.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        render(b.dataset.cat);
      });
    }
    var aviso = document.getElementById("avisoValores");
    if (aviso && lista.length) {
      aviso.textContent = "Valores por pessoa, na ocupação e cabine indicadas. Tarifas e disponibilidade são definidas pelas companhias e podem mudar até a confirmação da reserva.";
    }
  }

  /* ---------- CARROSSÉIS DOS CRUZEIROS ---------- */
  var reduzido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function iniciarCarrosseis() {
    elLista.querySelectorAll("[data-carrossel]").forEach(function (el) {
      var tr = el.querySelector(".carrossel__trilho"), pts = el.querySelectorAll(".carrossel__pontos span"), n = pts.length, pausa = false, timer;
      function atual() { return Math.round(tr.scrollLeft / tr.clientWidth); }
      function vai(i) { tr.scrollTo({ left: ((i + n) % n) * tr.clientWidth, behavior: reduzido ? "auto" : "smooth" }); }
      tr.addEventListener("scroll", function () { var a = atual(); pts.forEach(function (p, k) { p.classList.toggle("ativo", k === a); }); }, { passive: true });
      el.querySelector(".carrossel__seta--ant").addEventListener("click", function () { vai(atual() - 1); });
      el.querySelector(".carrossel__seta--prox").addEventListener("click", function () { vai(atual() + 1); });
      ["mouseenter", "touchstart", "focusin"].forEach(function (ev) { el.addEventListener(ev, function () { pausa = true; }, { passive: true }); });
      el.addEventListener("mouseleave", function () { pausa = false; });
      if (reduzido) return;
      var visivel = false;
      if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; }, { threshold: 0.4 }).observe(el);
      var atraso = 3800 + Math.random() * 1400;
      timer = setInterval(function () { if (visivel && !pausa && !document.hidden) vai(atual() + 1); }, atraso);
    });
  }

  /* ---------- MOVIMENTO NA ROLAGEM ---------- */
  // cascata: itens de grade entram um depois do outro
  document.querySelectorAll(".grade, .passos, .perfis, .time, .depos").forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (el, i) { el.style.setProperty("--atraso", (i * 0.09).toFixed(2) + "s"); });
  });
  document.querySelectorAll(".sobre__texto, .cotacao__texto, .duvidas .sec__topo").forEach(function (el) { el.classList.add("revela--esq"); });
  document.querySelectorAll(".time, .form, .depo__foto").forEach(function (el) { el.classList.add("revela--dir"); });
  document.querySelectorAll(".depo figure, .fecho__in").forEach(function (el) { el.classList.add("revela--zoom"); el.classList.add("revela"); });

  // barra de progresso e parallax leve da foto do topo
  var barra = document.getElementById("progresso"), heroImg = document.querySelector(".hero__foto img"), tick = false;
  function aoRolar() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    if (barra) barra.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
    if (heroImg && !reduzido && y < window.innerHeight * 1.2) heroImg.style.transform = "translateY(" + (y * 0.18).toFixed(1) + "px) scale(1.04)";
    tick = false;
  }
  window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(aoRolar); } }, { passive: true });

  // vídeo do cliente no topo (quando houver)
  var heroMidia = document.getElementById("heroMidia");
  if (heroMidia && (HERO_VIDEO || HERO_VIDEO_MOBILE) && !reduzido) {
    var src = (window.innerWidth < 861 && HERO_VIDEO_MOBILE) ? HERO_VIDEO_MOBILE : (HERO_VIDEO || HERO_VIDEO_MOBILE);
    var v = document.createElement("video"), fotoHero = heroImg;
    v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.setAttribute("muted", "");
    v.preload = "metadata"; v.poster = heroImg ? heroImg.currentSrc || heroImg.src : "";
    v.innerHTML = '<source src="' + src + '" type="video/mp4">';
    v.addEventListener("canplay", function () { heroMidia.insertBefore(v, heroMidia.firstChild); heroMidia.classList.add("com-video"); if (fotoHero) fotoHero.style.opacity = "0"; }, { once: true });
    v.load(); v.play && v.play().catch(function () {});
    heroImg = null; // sem parallax quando há vídeo
  }

  /* ---------- REVELAR AO ROLAR ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (ents) {
    ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visivel"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  function observar(els) {
    els.forEach(function (el) { io ? io.observe(el) : el.classList.add("visivel"); });
  }
  if (elLista) render("todos");
  observar(document.querySelectorAll(".revela"));

  // ViewContent quando a vitrine de cruzeiros aparece
  var secCruz = document.getElementById("cruzeiros");
  if (secCruz && "IntersectionObserver" in window) {
    var vc = new IntersectionObserver(function (ents) {
      if (ents[0].isIntersecting) { px("ViewContent", { content_name: "Próximos cruzeiros", content_category: "cruzeiros" }); vc.disconnect(); }
    }, { threshold: 0.25 });
    vc.observe(secCruz);
  }

  /* ---------- TOPO E MENU ---------- */
  var topo = document.getElementById("topo");
  function onScroll() { topo.classList.toggle("solido", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var btn = document.getElementById("menuBtn"), menu = document.getElementById("menu");
  function fecha() { menu.classList.remove("aberto"); topo.classList.remove("menu-on"); btn.setAttribute("aria-expanded", "false"); }
  btn.addEventListener("click", function () {
    var abre = !menu.classList.contains("aberto");
    menu.classList.toggle("aberto", abre); topo.classList.toggle("menu-on", abre);
    btn.setAttribute("aria-expanded", abre ? "true" : "false");
  });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) fecha(); });

  /* ---------- CLIQUES DE WHATSAPP (Contact) ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-wa]"); if (!a) return;
    var d = { content_name: a.dataset.id || ("whatsapp-" + a.dataset.wa) };
    if (a.dataset.preco) { d.value = +a.dataset.preco; d.currency = "BRL"; }
    px("Contact", d);
  });

  /* ---------- FORMULÁRIO → PLANILHA + WHATSAPP ---------- */
  var form = document.getElementById("formCotacao");
  if (form) {
    // opções do select a partir da lista de cruzeiros
    var sel = form.querySelector("#f-cruzeiro");
    sel.innerHTML = '<option value="">Ainda não sei, quero sugestões</option>' +
      lista.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.navio + " · " + c.titulo + " · " + dataBR(c.saida)) + "</option>"; }).join("") +
      '<option value="outro">Outro cruzeiro / outra data</option>';

    // botão "Quero cotar este cruzeiro" do cartão: já deixa o cruzeiro escolhido no formulário
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cotar]"); if (!b) return;
      sel.value = b.dataset.cotar;
      var c = lista.filter(function (x) { return x.id === b.dataset.cotar; })[0];
      px("ViewContent", { content_name: b.dataset.cotar, value: c && c.preco ? c.preco : undefined, currency: "BRL" });
      setTimeout(function () { form.elements.nome.focus({ preventScroll: true }); }, 700);
    });

    // UTMs, fbclid e gclid
    var qs = new URLSearchParams(location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"].forEach(function (k) {
      var v = qs.get(k); if (v) { form.elements[k].value = v; try { sessionStorage.setItem(k, v); } catch (_) {} }
      else { try { form.elements[k].value = sessionStorage.getItem(k) || ""; } catch (_) {} }
    });

    // máscara simples do WhatsApp: (21) 99999-9999
    var tel = form.elements.whatsapp;
    tel.addEventListener("input", function () {
      var d = tel.value.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "").slice(0, 11);
      tel.value = d.length > 6 ? "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(-4)
        : d.length > 2 ? "(" + d.slice(0, 2) + ") " + d.slice(2) : d;
    });

    var iniciou = false;
    form.addEventListener("focusin", function () {
      if (!iniciou) { iniciou = true; px("InitiateCheckout", { content_name: "Formulário de cotação" }); }
    });

    var enviando = false;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (enviando) return;
      var erro = document.getElementById("formErro"); erro.textContent = ""; erro.className = "form__erro";
      var f = form.elements, faltando = [];
      var digitos = f.whatsapp.value.replace(/\D/g, "");
      [[f.nome, f.nome.value.trim().length >= 2], [f.whatsapp, digitos.length >= 10 && digitos.length <= 13], [f.pessoas, f.pessoas.value !== ""]].forEach(function (x) {
        x[0].classList.toggle("invalido", !x[1]); if (!x[1]) faltando.push(x[0]);
      });
      if (faltando.length) { erro.textContent = "Preencha seu nome, seu WhatsApp com DDD e quantas pessoas vão viajar."; faltando[0].focus(); return; }
      if (!f.lgpd.checked) { erro.textContent = "Para enviar, marque a autorização de uso dos dados."; f.lgpd.focus(); return; }

      var escolhido = lista.filter(function (c) { return c.id === f.cruzeiro.value; })[0];
      var interesse = escolhido ? (escolhido.navio + " · " + escolhido.titulo + " · saída " + dataBR(escolhido.saida))
        : (f.cruzeiro.value === "outro" ? "Outro cruzeiro / outra data" : "Ainda não sei, quero sugestões");
      var nome = f.nome.value.trim();
      var linhas = [
        "Olá! Meu nome é " + nome + " e quero uma cotação de cruzeiro.",
        "",
        "Cruzeiro: " + interesse,
        "Pessoas: " + f.pessoas.value
      ];
      if (f.quando.value.trim()) linhas.push("Quando: " + f.quando.value.trim());
      if (f.saida.value.trim()) linhas.push("Cidade: " + f.saida.value.trim());

      // 1) grava na planilha (aba SITE CRUZEIRANDO)
      var lead = {
        nome: nome,
        whatsapp: f.whatsapp.value.trim(),
        cruzeiro: interesse,
        cruzeiro_id: escolhido ? escolhido.id : f.cruzeiro.value || "sem-preferencia",
        valor_referencia: escolhido && escolhido.preco ? escolhido.preco : "",
        pessoas: f.pessoas.value,
        quando: f.quando.value.trim(),
        cidade: f.saida.value.trim(),
        utm_source: f.utm_source.value, utm_medium: f.utm_medium.value, utm_campaign: f.utm_campaign.value,
        utm_content: f.utm_content.value, utm_term: f.utm_term.value, fbclid: f.fbclid.value, gclid: f.gclid.value,
        pagina: location.href.split("#")[0], dispositivo: /Mobi|Android/i.test(navigator.userAgent) ? "Celular" : "Computador"
      };
      if (PLANILHA_URL) {
        var corpo = new URLSearchParams(lead).toString();
        try {
          fetch(PLANILHA_URL, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: corpo });
        } catch (_) {
          if (navigator.sendBeacon) navigator.sendBeacon(PLANILHA_URL, new Blob([corpo], { type: "application/x-www-form-urlencoded" }));
        }
      }

      // 2) Pixel
      var dados = { content_name: escolhido ? escolhido.id : "cotacao-geral" };
      if (escolhido && escolhido.preco) { dados.value = escolhido.preco; dados.currency = "BRL"; }
      px("Lead", dados);
      px("Contact", dados);

      // 3) WhatsApp com nome e cruzeiro
      enviando = true;
      var btnEnv = document.getElementById("formBtn"); btnEnv.textContent = "Abrindo o WhatsApp…"; btnEnv.disabled = true;
      erro.className = "form__ok"; erro.textContent = "Recebemos seus dados. Se o WhatsApp não abrir, chame a gente no (21) 96653-4511.";
      setTimeout(function () {
        window.location.href = linkWA(linhas.join("\n"));
        setTimeout(function () { enviando = false; btnEnv.disabled = false; btnEnv.textContent = "Receber cotação no WhatsApp"; }, 2500);
      }, 600);
    });
  }
})();
