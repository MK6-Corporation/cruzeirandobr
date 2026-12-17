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
     fotos       lista de fotos do carrossel: { src, alt, credito }
                 (credito só quando a licença pede, ex.: fotos do Wikimedia Commons)
                 sem foto confirmada do navio, deixe fotos: [] (fundo azul com o nome)
   ========================================================================= */

window.CRUZEIROS_ATUALIZADO_EM = "16/12/2026"; // data da consulta dos valores (Krooze)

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
    parcela: "ou 12x de R$ 1.443,51 sem juros (cabine para 2)",
    destaque: "Passa a virada do ano em Punta del Este, no Uruguai.",
    fotos: [
      { src: "assets/img/msc-meraviglia.webp", alt: "Navio MSC Meraviglia navegando" },
      { src: "assets/img/msc-meraviglia-deck.webp", alt: "Deck da piscina do MSC Meraviglia" },
      { src: "assets/img/msc-meraviglia-islandia.webp", alt: "MSC Meraviglia atracado na Islândia", credito: "Foto: Laurent Petelet · CC BY-SA 4.0" },
      { src: "assets/img/msc-meraviglia-malta.webp", alt: "MSC Meraviglia no Grand Harbour, em Malta", credito: "Foto: Estormiz · CC0" }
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
    parcela: "ou 12x de R$ 1.491,84 sem juros (cabine para 2)",
    destaque: "O navio está em Copacabana na noite de 31/12. Roteiro só pelo Brasil: basta o RG.",
    fotos: [
      { src: "assets/img/msc-virtuosa-card.webp", alt: "Navio MSC Virtuosa em alto-mar" },
      { src: "assets/img/msc-virtuosa-piscina.webp", alt: "Deck da piscina do MSC Virtuosa" },
      { src: "assets/img/msc-virtuosa-piscina-coberta.webp", alt: "Piscina coberta do MSC Virtuosa" },
      { src: "assets/img/msc-virtuosa-geiranger.webp", alt: "MSC Virtuosa navegando em um fiorde da Noruega", credito: "Foto: Virtual-Pano · CC BY-SA 4.0" }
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
    preco: 8773,
    precoNota: "cabine interna, 2 pessoas por cabine, taxa de serviço inclusa",
    parcela: "ou 12x de R$ 1.462,17 sem juros (cabine para 2)",
    destaque: "Cruza o Atlântico com paradas nas Canárias e no Marrocos. A volta (aéreo) é à parte.",
    fotos: [
      { src: "assets/img/msc-virtuosa-card.webp", alt: "Navio MSC Virtuosa em alto-mar" },
      { src: "assets/img/msc-virtuosa-piscina.webp", alt: "Deck da piscina do MSC Virtuosa" },
      { src: "assets/img/msc-virtuosa-piscina-coberta.webp", alt: "Piscina coberta do MSC Virtuosa" },
      { src: "assets/img/msc-virtuosa-geiranger.webp", alt: "MSC Virtuosa navegando em um fiorde da Noruega", credito: "Foto: Virtual-Pano · CC BY-SA 4.0" }
    ]
  },
  {
    id: "virtuosa-brasil-barcelona-santos",
    categoria: "travessia",
    etiqueta: "Travessia · Europa",
    navio: "MSC Virtuosa",
    companhia: "MSC Cruzeiros",
    titulo: "De Santos a Barcelona",
    saida: "2027-04-03",
    porto: "Santos (SP)",
    noites: 17,
    roteiro: ["Santos", "Rio de Janeiro", "Búzios", "Salvador", "Maceió", "Santa Cruz de Tenerife", "Tânger", "Barcelona"],
    preco: 8912,
    precoNota: "cabine interna, 2 pessoas por cabine, taxa de serviço inclusa",
    parcela: "ou 12x de R$ 1.485,34 sem juros (cabine para 2)",
    destaque: "Mesma travessia, embarcando um dia antes em Santos. A volta (aéreo) é à parte.",
    fotos: [
      { src: "assets/img/msc-virtuosa.webp", alt: "Navio MSC Virtuosa em alto-mar" },
      { src: "assets/img/msc-virtuosa-piscina.webp", alt: "Deck da piscina do MSC Virtuosa" },
      { src: "assets/img/msc-virtuosa-piscina-coberta.webp", alt: "Piscina coberta do MSC Virtuosa" },
      { src: "assets/img/msc-virtuosa-geiranger.webp", alt: "MSC Virtuosa navegando em um fiorde da Noruega", credito: "Foto: Virtual-Pano · CC BY-SA 4.0" }
    ]
  }
];
