/* Cruzeirando BR · site */
(function () {
  "use strict";

  /* ---------- CONFIGURAÇÃO ---------- */
  var PIXEL_ID = "1682151156723885"; // Meta Pixel da Cruzeirando BR
  var WHATSAPP = "5521966534511";    // (21) 96653-4511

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

  function cartao(c) {
    var foto = c.foto
      ? '<img src="' + esc(c.foto) + '" alt="' + esc(c.fotoAlt || c.navio) + '" loading="lazy" width="900" height="600">'
      : '<div class="cruz__semfoto"><div><b>' + esc(c.navio) + '</b><span>' + esc(c.companhia || "") + '</span></div></div>';
    var preco = c.preco
      ? '<div><small>a partir de</small><span class="cruz__valor">' + brl.format(c.preco) + ' <em>por pessoa</em></span></div><p class="cruz__nota">' + esc(c.precoNota || "") + (c.parcela ? '<b class="cruz__parcela">' + esc(c.parcela) + '</b>' : "") + '</p>'
      : '<div><small>valor</small><span class="cruz__valor">Sob consulta</span></div>';
    var msg = "Olá! Vi no site o cruzeiro " + c.titulo + " no " + c.navio + ", saindo em " + dataBR(c.saida) + " de " + c.porto + ". Quero receber as opções de cabine e valores.";
    return '<article class="cruz revela" data-cat="' + esc(c.categoria) + '">' +
      '<div class="cruz__foto">' + foto + (c.etiqueta ? '<span class="cruz__tag">' + esc(c.etiqueta) + '</span>' : "") + '</div>' +
      '<div class="cruz__corpo">' +
        '<p class="cruz__navio">' + esc(c.navio) + '</p>' +
        '<h3>' + esc(c.titulo) + '</h3>' +
        '<ul class="cruz__dados"><li><b>Saída:</b> ' + dataBR(c.saida) + '</li><li><b>' + c.noites + ' noites</b></li><li><b>Embarque:</b> ' + esc(c.porto) + '</li></ul>' +
        (c.roteiro && c.roteiro.length ? '<ul class="roteiro" aria-label="Roteiro">' + c.roteiro.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + '</ul>' : "") +
        (c.destaque ? '<p class="cruz__destaque">' + esc(c.destaque) + '</p>' : "") +
        '<div class="cruz__preco">' + preco + '</div>' +
        '<a class="btn btn--marinho" data-wa="cruzeiro" data-id="' + esc(c.id) + '" data-preco="' + (c.preco || "") + '" href="' + linkWA(msg) + '" target="_blank" rel="noopener">Quero cotar este cruzeiro</a>' +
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
      aviso.textContent = "Valores por pessoa consultados em " + (window.CRUZEIROS_ATUALIZADO_EM || "") + ", na ocupação e cabine indicadas. Tarifas e disponibilidade são definidas pelas companhias e podem mudar até a confirmação da reserva.";
    }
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

  /* ---------- FORMULÁRIO → WHATSAPP ---------- */
  var form = document.getElementById("formCotacao");
  if (form) {
    // opções do select a partir da lista de cruzeiros
    var sel = form.querySelector("#f-cruzeiro");
    sel.innerHTML = '<option value="">Ainda não sei, quero sugestões</option>' +
      lista.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.navio + " · " + c.titulo + " · " + dataBR(c.saida)) + "</option>"; }).join("") +
      '<option value="outro">Outro cruzeiro / outra data</option>';

    // UTMs e fbclid
    var qs = new URLSearchParams(location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid"].forEach(function (k) {
      var v = qs.get(k); if (v) { form.elements[k].value = v; try { sessionStorage.setItem(k, v); } catch (_) {} }
      else { try { form.elements[k].value = sessionStorage.getItem(k) || ""; } catch (_) {} }
    });

    var iniciou = false;
    form.addEventListener("focusin", function () {
      if (!iniciou) { iniciou = true; px("InitiateCheckout", { content_name: "Formulário de cotação" }); }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var erro = document.getElementById("formErro"); erro.textContent = "";
      var f = form.elements, faltando = [];
      [f.nome, f.pessoas].forEach(function (el) {
        var ok = el.value.trim() !== ""; el.classList.toggle("invalido", !ok); if (!ok) faltando.push(el);
      });
      if (faltando.length) { erro.textContent = "Preencha seu nome e quantas pessoas vão viajar."; faltando[0].focus(); return; }
      if (!f.lgpd.checked) { erro.textContent = "Para enviar, marque a autorização de uso dos dados."; f.lgpd.focus(); return; }

      var escolhido = lista.filter(function (c) { return c.id === f.cruzeiro.value; })[0];
      var interesse = escolhido ? (escolhido.navio + " · " + escolhido.titulo + " · saída " + dataBR(escolhido.saida))
        : (f.cruzeiro.value === "outro" ? "Outro cruzeiro / outra data" : "Ainda não sei, quero sugestões");
      var linhas = [
        "Olá! Quero uma cotação de cruzeiro.",
        "",
        "Nome: " + f.nome.value.trim(),
        "Cruzeiro: " + interesse,
        "Pessoas: " + f.pessoas.value
      ];
      if (f.quando.value.trim()) linhas.push("Quando: " + f.quando.value.trim());
      if (f.saida.value.trim()) linhas.push("Cidade: " + f.saida.value.trim());
      if (f.utm_campaign.value) linhas.push("", "(origem: " + [f.utm_source.value, f.utm_campaign.value].filter(Boolean).join(" / ") + ")");

      var dados = { content_name: escolhido ? escolhido.id : "cotacao-geral" };
      if (escolhido && escolhido.preco) { dados.value = escolhido.preco; dados.currency = "BRL"; }
      px("Lead", dados);

      window.location.href = linkWA(linhas.join("\n"));
    });
  }
})();
