/* =========================================================================
   CRUZEIRANDO BR · LEADS DO SITE NO GOOGLE SHEETS
   Planilha: LEADS CRUZEIRANDO · aba "SITE CRUZEIRANDO"
   -------------------------------------------------------------------------
   COMO INSTALAR (uma vez só, uns 5 minutos):
   1. Abra a planilha LEADS CRUZEIRANDO.
   2. Menu Extensões > Apps Script. Apague o que estiver lá e cole este arquivo.
   3. Clique em Salvar (ícone de disquete).
   4. No seletor de função lá em cima, escolha "organizarPlanilha" e clique em
      Executar. O Google vai pedir autorização: escolha sua conta > Avançado >
      Acessar (não seguro) > Permitir. (É o aviso padrão para scripts próprios.)
      A aba "SITE CRUZEIRANDO" aparece pronta, com cabeçalho e cores.
   5. Clique em Implantar > Nova implantação > engrenagem > App da Web.
        Executar como: Eu
        Quem pode acessar: Qualquer pessoa
      Clique em Implantar e copie a "URL do app da Web" (termina em /exec).
   6. Mande essa URL para a MK6. Ela entra em PLANILHA_URL no assets/js/main.js.

   Se um dia editar este script, use Implantar > Gerenciar implantações >
   lápis > Versão: Nova versão. Assim a URL continua a mesma.
   ========================================================================= */

const CONFIG = {
  aba: "SITE CRUZEIRANDO",
  fuso: "America/Sao_Paulo",
  status: ["Novo", "Em atendimento", "Cotação enviada", "Pré-reserva", "Fechado", "Perdido"],
  // e-mail que recebe aviso a cada lead novo. Deixe "" para desligar.
  emailAviso: ""
};

const COR = { nautico: "#0B1F3B", ouro: "#D4A037", off: "#F7F4EC", linha: "#E4DDCC" };

// "chave" = nome do campo enviado pelo site
const COLUNAS = [
  { titulo: "Recebido em",           chave: "_recebido",        largura: 135, formato: "dd/MM/yyyy HH:mm" },
  { titulo: "Status",                chave: "_status",          largura: 130 },
  { titulo: "Nome",                  chave: "nome",             largura: 170 },
  { titulo: "WhatsApp",              chave: "whatsapp",         largura: 140 },
  { titulo: "Abrir conversa",        chave: "_link",            largura: 120 },
  { titulo: "Cruzeiro de interesse", chave: "cruzeiro",         largura: 320 },
  { titulo: "Valor ref. por pessoa", chave: "valor_referencia", largura: 130, formato: "\"R$\" #,##0" },
  { titulo: "Pessoas",               chave: "pessoas",          largura: 80 },
  { titulo: "Quando quer viajar",    chave: "quando",           largura: 150 },
  { titulo: "Cidade",                chave: "cidade",           largura: 140 },
  { titulo: "Observações",           chave: "_obs",             largura: 260 },
  { titulo: "Origem (utm_source)",   chave: "utm_source",       largura: 120 },
  { titulo: "Mídia (utm_medium)",    chave: "utm_medium",       largura: 120 },
  { titulo: "Campanha",              chave: "utm_campaign",     largura: 160 },
  { titulo: "Anúncio (utm_content)", chave: "utm_content",      largura: 140 },
  { titulo: "Termo (utm_term)",      chave: "utm_term",         largura: 120 },
  { titulo: "fbclid",                chave: "fbclid",           largura: 90 },
  { titulo: "gclid",                 chave: "gclid",            largura: 90 },
  { titulo: "Dispositivo",           chave: "dispositivo",      largura: 100 },
  { titulo: "Página",                chave: "pagina",           largura: 220 },
  { titulo: "ID do cruzeiro",        chave: "cruzeiro_id",      largura: 200 }
];

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Cruzeirando BR")
    .addItem("Organizar aba SITE CRUZEIRANDO", "organizarPlanilha")
    .addItem("Inserir lead de teste", "inserirLeadTeste")
    .addToUi();
}

/* Cria/arruma a aba. Pode rodar quantas vezes quiser: não apaga leads. */
function organizarPlanilha() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(CONFIG.aba);
  if (!sh) sh = ss.insertSheet(CONFIG.aba, 0);

  const n = COLUNAS.length;
  if (sh.getMaxColumns() < n) sh.insertColumnsAfter(sh.getMaxColumns(), n - sh.getMaxColumns());
  sh.getRange(1, 1, 1, n).setValues([COLUNAS.map(c => c.titulo)])
    .setBackground(COR.nautico).setFontColor("#FFFFFF").setFontWeight("bold")
    .setVerticalAlignment("middle").setWrap(true);
  sh.setRowHeight(1, 38);
  sh.setFrozenRows(1);
  sh.setFrozenColumns(3);
  COLUNAS.forEach((c, i) => {
    sh.setColumnWidth(i + 1, c.largura);
    if (c.formato) sh.getRange(2, i + 1, sh.getMaxRows() - 1, 1).setNumberFormat(c.formato);
  });

  // lista suspensa de status
  const regra = SpreadsheetApp.newDataValidation().requireValueInList(CONFIG.status, true).setAllowInvalid(false).build();
  sh.getRange(2, col_("_status"), sh.getMaxRows() - 1, 1).setDataValidation(regra);

  // cores por status
  const rng = sh.getRange(2, 1, sh.getMaxRows() - 1, n);
  const L = letra_(col_("_status"));
  const cores = [["Novo", "#FCEBC7"], ["Fechado", "#D8EFD9"], ["Perdido", "#EEEEEE"], ["Cotação enviada", "#DCE7F5"], ["Pré-reserva", "#E7DDF5"]];
  sh.setConditionalFormatRules(cores.map(([v, c]) =>
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(`=$${L}2="${v}"`).setBackground(c).setRanges([rng]).build()));

  if (!sh.getFilter()) sh.getRange(1, 1, Math.max(sh.getLastRow(), 2), n).createFilter();
  sh.getRange(1, 1, 1, n).setBorder(null, null, true, null, null, null, COR.ouro, SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
}

/* Recebe o lead do site (POST do formulário). */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const p = (e && e.parameter) || {};
    const ss = SpreadsheetApp.getActive();
    let sh = ss.getSheetByName(CONFIG.aba);
    if (!sh) { organizarPlanilha(); sh = ss.getSheetByName(CONFIG.aba); }

    const digitos = String(p.whatsapp || "").replace(/\D/g, "");
    const wa = digitos ? (digitos.length <= 11 ? "55" + digitos : digitos) : "";
    const linha = COLUNAS.map(c => {
      if (c.chave === "_recebido") return new Date();
      if (c.chave === "_status") return "Novo";
      if (c.chave === "_link") return wa ? `=HYPERLINK("https://wa.me/${wa}";"Abrir WhatsApp")` : "";
      if (c.chave === "_obs") return "";
      if (c.chave === "valor_referencia") return p.valor_referencia ? Number(p.valor_referencia) : "";
      return limpa_(p[c.chave]);
    });

    // mais recente no topo
    sh.insertRowBefore(2);
    sh.getRange(2, 1, 1, linha.length).setValues([linha]).setBackground(null).setFontWeight("normal").setFontColor("#17283B");

    if (CONFIG.emailAviso) {
      MailApp.sendEmail(CONFIG.emailAviso, "Novo lead do site: " + (p.nome || ""),
        `Nome: ${p.nome}\nWhatsApp: ${p.whatsapp}\nCruzeiro: ${p.cruzeiro}\nPessoas: ${p.pessoas}\nQuando: ${p.quando}\nCidade: ${p.cidade}\nCampanha: ${p.utm_campaign || "-"}`);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, erro: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/* Abrir a URL /exec no navegador mostra que está no ar. */
function doGet() {
  return ContentService.createTextOutput("Cruzeirando BR: recebendo leads na aba " + CONFIG.aba + ".");
}

function inserirLeadTeste() {
  doPost({ parameter: {
    nome: "Lead de teste", whatsapp: "(21) 99999-9999", cruzeiro: "MSC Meraviglia · Réveillon com Uruguai e Argentina · saída 27 dez 2027",
    cruzeiro_id: "reveillon-meraviglia-2027", valor_referencia: "8661", pessoas: "2", quando: "dezembro de 2027", cidade: "Rio de Janeiro",
    utm_source: "teste", dispositivo: "Computador", pagina: "https://mk6-corporation.github.io/cruzeirandobr/"
  }});
}

// evita que um texto vire fórmula na planilha
function limpa_(v) {
  const s = String(v == null ? "" : v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function col_(chave) { return COLUNAS.findIndex(c => c.chave === chave) + 1; }
function letra_(n) { let s = ""; while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; }
