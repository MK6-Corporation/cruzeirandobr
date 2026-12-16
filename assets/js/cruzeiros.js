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
     foto        caminho da imagem em assets/img/ ou ""
     fotoAlt     descrição da foto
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
    foto: "assets/img/msc-meraviglia.webp",
    fotoAlt: "Navio MSC Meraviglia navegando"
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
    foto: "assets/img/msc-virtuosa-card.webp",
    fotoAlt: "Navio MSC Virtuosa em alto-mar"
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
    foto: "assets/img/msc-virtuosa-card.webp",
    fotoAlt: "Navio MSC Virtuosa em alto-mar"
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
    foto: "assets/img/msc-virtuosa.webp",
    fotoAlt: "Navio MSC Virtuosa em alto-mar"
  }
];
