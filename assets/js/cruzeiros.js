/* =========================================================================
   PRÓXIMOS CRUZEIROS — Cruzeirando BR
   -------------------------------------------------------------------------
   É só este arquivo que muda quando entram ou saem cruzeiros.
   Cada { ... } abaixo vira um cartão no site, na ordem em que aparece.

   Regras do manual de marca para cada cruzeiro:
   - preço sempre POR PESSOA, dizendo a ocupação (ex.: 2 por cabine)
   - dizer se as taxas estão inclusas ou não
   - só roteiro e números confirmados; nada de "últimas cabines" sem confirmação
   - foto do navio certo; sem foto confirmada, deixe foto: "" (o cartão usa
     um fundo azul com o nome do navio, sem foto de outro navio)

   Campos:
     id          identificador curto, sem espaço (usado no WhatsApp e no Pixel)
     categoria   "reveillon" | "travessia" | "brasil" | "america-do-sul" | "europa"
     etiqueta    texto curto dourado no topo (até 4 palavras)
     navio       nome do navio
     companhia   MSC, Costa...
     titulo      chamada do cartão
     saida       data de saída no formato AAAA-MM-DD
     porto       porto de embarque
     noites      número de noites
     roteiro     lista de paradas, na ordem
     preco       menor preço por pessoa em reais (número), ou null para "sob consulta"
     precoNota   o que o preço considera (cabine, ocupação, taxas)
     destaque    frase curta opcional (ex.: forma de pagamento confirmada)
     parcela     texto opcional de parcelamento confirmado na cotação
     aviso       frase pequena abaixo do preço (ex.: sujeito a disponibilidade)
     fotos       lista de fotos do carrossel: { src, alt, credito }
                 (fotos atuais: banco de imagens oficial da MSC, mscpressarea.com)
                 sem foto confirmada do navio, deixe fotos: [] (fundo azul com o nome)
   ========================================================================= */

window.CRUZEIROS_ATUALIZADO_EM = "16/12/2026"; // data da consulta dos valores (Krooze); não aparece mais no site

window.CRUZEIROS = [
  {
    id: "reveillon-meraviglia-2027",
    categoria: "reveillon",
    etiqueta: "Réveillon 2027/28",
    navio: "MSC Meraviglia",
    companhia: "MSC Cruzeiros",
    titulo: "Réveillon com Uruguai e Argentina",
    saida: "2027-12-27",
    porto: "Santos (SP)",
    noites: 7,
    roteiro: ["Santos", "Balneário Camboriú", "Buenos Aires", "Punta del Este", "Santos"],
    preco: 8661,
    precoNota: "cabine interna, 2 pessoas por cabine, taxa de serviço inclusa",
    parcela: "Cabine para 2: 12x de R$ 1.443,51 sem juros no cartão",
    aviso: "Valores e cabines sujeitos a disponibilidade e alteração até a reserva.",
    destaque: "Passa a virada do ano em Punta del Este, no Uruguai.",
    fotos: [
      { src: "assets/img/meraviglia-1-exterior.webp", alt: "Navio MSC Meraviglia navegando em alto-mar", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/meraviglia-2-piscina.webp", alt: "Deck da piscina do MSC Meraviglia", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/meraviglia-3-teatro.webp", alt: "Teatro do MSC Meraviglia", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/meraviglia-4-galeria.webp", alt: "Galeria de lojas com teto de vitral do MSC Meraviglia", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/meraviglia-5-toboagua.webp", alt: "Toboágua no deck do MSC Meraviglia", credito: "Foto: MSC Cruzeiros" }
    ]
  },
  {
    id: "reveillon-virtuosa-2027",
    categoria: "reveillon",
    etiqueta: "Réveillon 2027/28",
    navio: "MSC Virtuosa",
    companhia: "MSC Cruzeiros",
    titulo: "Réveillon em frente a Copacabana",
    saida: "2027-12-26",
    porto: "Santos (SP)",
    noites: 7,
    roteiro: ["Santos", "Búzios", "Salvador", "Praia de Copacabana", "Ilhabela", "Santos"],
    preco: 8951,
    precoNota: "cabine interna, 2 pessoas por cabine, taxa de serviço inclusa",
    parcela: "Cabine para 2: 12x de R$ 1.491,84 sem juros no cartão",
    aviso: "Valores e cabines sujeitos a disponibilidade e alteração até a reserva.",
    destaque: "Vire o ano assistindo aos fogos de Copacabana direto do navio.",
    fotos: [
      { src: "assets/img/virtuosa-1-exterior.webp", alt: "Navio MSC Virtuosa navegando em alto-mar", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/virtuosa-2-piscina.webp", alt: "Deck da piscina do MSC Virtuosa", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/virtuosa-3-galeria.webp", alt: "Galeria com restaurantes e teto de LED do MSC Virtuosa", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/virtuosa-4-escada.webp", alt: "Escadaria de vidro com vista para o mar no MSC Virtuosa", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/virtuosa-5-toboaguas.webp", alt: "Parque aquático com toboáguas do MSC Virtuosa", credito: "Foto: MSC Cruzeiros" }
    ]
  },
  {
    id: "virtuosa-brasil-barcelona-rio",
    categoria: "travessia",
    etiqueta: "Travessia · Europa",
    navio: "MSC Virtuosa",
    companhia: "MSC Cruzeiros",
    titulo: "Do Rio de Janeiro a Barcelona",
    saida: "2027-04-04",
    porto: "Rio de Janeiro (RJ)",
    noites: 16,
    roteiro: ["Rio de Janeiro", "Búzios", "Salvador", "Maceió", "Santa Cruz de Tenerife", "Tânger", "Barcelona"],
    preco: 8323,
    precoNota: "cabine interna, 2 pessoas por cabine, taxa de serviço inclusa",
    parcela: "Cabine para 2: 12x de R$ 1.387,17 sem juros no cartão",
    aviso: "Valores e cabines sujeitos a disponibilidade e alteração até a reserva.",
    destaque: "Cruza o Atlântico com paradas nas Canárias e no Marrocos. A volta (aéreo) é à parte.",
    fotos: [
      { src: "assets/img/virtuosa-2-piscina.webp", alt: "Deck da piscina do MSC Virtuosa", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/virtuosa-1-exterior.webp", alt: "Navio MSC Virtuosa navegando em alto-mar", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/virtuosa-3-galeria.webp", alt: "Galeria com restaurantes e teto de LED do MSC Virtuosa", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/virtuosa-4-escada.webp", alt: "Escadaria de vidro com vista para o mar no MSC Virtuosa", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/virtuosa-5-toboaguas.webp", alt: "Parque aquático com toboáguas do MSC Virtuosa", credito: "Foto: MSC Cruzeiros" }
    ]
  },
  {
    id: "divina-santos-barcelona-2027",
    categoria: "travessia",
    etiqueta: "Travessia · Europa",
    navio: "MSC Divina",
    companhia: "MSC Cruzeiros",
    titulo: "De Santos a Barcelona",
    saida: "2027-03-14",
    porto: "Santos (SP)",
    noites: 16,
    roteiro: ["Santos", "Rio de Janeiro", "Salvador", "Maceió", "Santa Cruz de Tenerife", "Casablanca", "Málaga", "Alicante", "Barcelona"],
    preco: 8733,
    precoNota: "cabine interna, 2 pessoas por cabine, taxa de serviço inclusa",
    parcela: "Cabine para 2: 12x de R$ 1.455,51 sem juros no cartão",
    aviso: "Valores e cabines sujeitos a disponibilidade e alteração até a reserva.",
    destaque: "Cruza o Atlântico com paradas nas Canárias e no Marrocos. A volta (aéreo) é à parte.",
    fotos: [
      { src: "assets/img/divina-1-exterior.webp", alt: "Navio MSC Divina navegando em alto-mar", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/divina-2-aerea.webp", alt: "Vista aérea do MSC Divina navegando", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/divina-3-piscina-coberta.webp", alt: "Piscina coberta do MSC Divina", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/divina-4-deck.webp", alt: "Deck das piscinas do MSC Divina", credito: "Foto: MSC Cruzeiros" },
      { src: "assets/img/divina-5-toboagua.webp", alt: "Toboágua no deck do MSC Divina", credito: "Foto: MSC Cruzeiros" }
    ]
  }
];
