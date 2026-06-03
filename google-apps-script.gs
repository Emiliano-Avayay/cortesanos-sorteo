/* ============================================================
   Google Apps Script - Los Cortesanos / Sorteo Día del Padre
   ------------------------------------------------------------
   1) Creá o abrí tu Google Sheet.
   2) Extensiones -> Apps Script.
   3) Pega este archivo completo.
   4) Implementar -> Nueva implementación -> Aplicación web:
      - Ejecutar como: Yo
      - Quién tiene acceso: Cualquier persona
   5) Copia la URL /exec en GOOGLE_SCRIPT_URL de config.js.
   ============================================================ */

const DEFAULT_SHEET_NAME = "Participantes Rafaela";
const SHEET_NAMES_BY_SEDE = {
  rafaela: "Participantes Rafaela",
  esperanza: "Participantes Esperanza"
};

const HEADERS = [
  "created_at",
  "nombre_completo",
  "telefono",
  "acepta_compra",
  "acepta_bases",
  "acepta_comunicaciones",
  "codigo_participacion",
  "whatsapp_click",
  "whatsapp_click_at",
  "user_agent"
];

function doGet(e) {
  const params = e && e.parameter ? e.parameter : {};
  const callback = sanitizeCallback_(params.callback || "callback");
  const action = params.action || "";

  let payload;
  try {
    if (action === "create") payload = createParticipant_(params);
    else if (action === "markWhatsapp") payload = markWhatsapp_(params);
    else payload = { ok: false, error: "unknown_action" };
  } catch (err) {
    payload = { ok: false, error: "server_error", message: String(err && err.message ? err.message : err) };
  }

  return ContentService
    .createTextOutput(callback + "(" + JSON.stringify(payload) + ");")
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function createParticipant_(params) {
  const nombre = String(params.nombre_completo || "").trim();
  const telefono = cleanPhone_(params.telefono || "");
  const codigo = String(params.codigo_participacion || "").trim();

  if (nombre.length < 2 || telefono.length < 8 || !codigo) {
    return { ok: false, error: "invalid_data" };
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet_(params);
    const values = getRows_(sheet);
    const phoneIndex = HEADERS.indexOf("telefono");
    const codeIndex = HEADERS.indexOf("codigo_participacion");

    for (let i = 0; i < values.length; i++) {
      if (cleanPhone_(values[i][phoneIndex]) === telefono) return { ok: false, error: "duplicate_phone" };
      if (String(values[i][codeIndex] || "") === codigo) return { ok: false, error: "duplicate_code" };
    }

    sheet.appendRow([
      new Date(),
      nombre,
      telefono,
      params.acepta_compra === "true",
      params.acepta_bases === "true",
      params.acepta_comunicaciones === "true",
      codigo,
      false,
      "",
      String(params.user_agent || "")
    ]);

    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

function markWhatsapp_(params) {
  const codigo = String(params.codigo_participacion || "").trim();
  if (!codigo) return { ok: false, error: "missing_code" };

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet_(params);
    const values = getRows_(sheet);
    const codeIndex = HEADERS.indexOf("codigo_participacion");
    const clickIndex = HEADERS.indexOf("whatsapp_click");
    const clickAtIndex = HEADERS.indexOf("whatsapp_click_at");

    for (let i = 0; i < values.length; i++) {
      if (String(values[i][codeIndex] || "") === codigo) {
        const rowNumber = i + 2;
        sheet.getRange(rowNumber, clickIndex + 1).setValue(true);
        sheet.getRange(rowNumber, clickAtIndex + 1).setValue(new Date());
        return { ok: true };
      }
    }
    return { ok: false, error: "not_found" };
  } finally {
    lock.releaseLock();
  }
}

function getSheet_(params) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheetName = getSheetName_(params);
  let sheet = ss.getSheetByName(sheetName);
  const isNewSheet = !sheet;
  if (isNewSheet) sheet = ss.insertSheet(sheetName);

  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const needsHeaders = isNewSheet || firstRow.join("") === "";
  if (needsHeaders) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function getSheetName_(params) {
  const sede = String(params && params.sede ? params.sede : "").trim().toLowerCase();
  return SHEET_NAMES_BY_SEDE[sede] || DEFAULT_SHEET_NAME;
}

function getRows_(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  return sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
}

function cleanPhone_(value) {
  return String(value || "").replace(/\D/g, "");
}

function sanitizeCallback_(value) {
  const callback = String(value || "callback");
  return /^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback) ? callback : "callback";
}
