// SISTEMA VIVA+ — Apps Script de registro completo
// Planilha vinculada: 12c5_5xgbo1fAUaxb-6HYP--gDy_otm8EQ5wee0hoqbE
// Cole este código em Extensões > Apps Script e publique uma nova implantação como App da Web.
// Executar como: você
// Quem pode acessar: Qualquer pessoa

const SPREADSHEET_ID = '12c5_5xgbo1fAUaxb-6HYP--gDy_otm8EQ5wee0hoqbE';
const SHEET_NAME = 'Candidatos';

const HEADERS = [
  'id',
  'nome',
  'cpf',
  'contato',
  'email',
  'tipo',
  'codigo',
  'vaga',
  'empresa',
  'status',
  'obs',
  'adicionadoPor',
  'adicionadoPorNome',
  'adicionadoPorCargo',
  'criadoEm',
  'criadoEmISO',
  'atualizadoEm',
  'atualizadoEmISO',
  'atualizadoPor',
  'atualizadoPorNome',
  'atualizadoPorCargo',
  'docsAprendiz',
  'historicoAtualizacoes'
];

function doGet(e) {
  try {
    const callback = e.parameter.callback || '';
    const payloadRaw = e.parameter.payload || '{}';
    const body = JSON.parse(payloadRaw);
    const sh = getSheet_();

    let result;

    if (body.action === 'list') {
      result = { ok: true, data: list_(sh) };
    } else if (body.action === 'save') {
      save_(sh, body.item);
      result = { ok: true, message: 'Salvo com sucesso' };
    } else if (body.action === 'delete') {
      delete_(sh, body.id);
      result = { ok: true, message: 'Excluído com sucesso' };
    } else {
      result = { ok: false, error: 'Ação inválida' };
    }

    return output_(result, callback);
  } catch (err) {
    return output_({ ok: false, error: err.message }, e && e.parameter ? e.parameter.callback : '');
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const sh = getSheet_();

    if (body.action === 'list') return json_({ ok: true, data: list_(sh) });

    if (body.action === 'save') {
      save_(sh, body.item);
      return json_({ ok: true, message: 'Salvo com sucesso' });
    }

    if (body.action === 'delete') {
      delete_(sh, body.id);
      return json_({ ok: true, message: 'Excluído com sucesso' });
    }

    return json_({ ok: false, error: 'Ação inválida' });
  } catch (err) {
    return json_({ ok: false, error: err.message });
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sh = ss.getSheetByName(SHEET_NAME);

  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
  }

  ensureHeaders_(sh);
  return sh;
}

function ensureHeaders_(sh) {
  const lastCol = Math.max(sh.getLastColumn(), HEADERS.length);
  const current = sh.getRange(1, 1, 1, lastCol).getValues()[0];
  const empty = current.join('') === '';

  if (empty) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sh.setFrozenRows(1);
    formatHeader_(sh);
    return;
  }

  let headers = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0];

  HEADERS.forEach(h => {
    headers = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0];
    if (!headers.includes(h)) {
      sh.getRange(1, sh.getLastColumn() + 1).setValue(h);
    }
  });

  formatHeader_(sh);
}

function formatHeader_(sh) {
  const range = sh.getRange(1, 1, 1, sh.getLastColumn());
  range.setFontWeight('bold');
  range.setBackground('#0f172a');
  range.setFontColor('#ffffff');
  sh.autoResizeColumns(1, sh.getLastColumn());
}

function list_(sh) {
  ensureHeaders_(sh);
  const values = sh.getDataRange().getValues();
  if (values.length <= 1) return [];

  const headers = values[0];
  return values.slice(1)
    .filter(row => row[0])
    .map(row => {
      const obj = {};
      headers.forEach((h, i) => obj[h] = row[i]);
      return obj;
    });
}

function save_(sh, item) {
  if (!item || !item.id) throw new Error('Item sem ID');

  ensureHeaders_(sh);

  const values = sh.getDataRange().getValues();
  const headers = values[0];

  let rowToUpdate = -1;

  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(item.id)) {
      rowToUpdate = i + 1;
      break;
    }
  }

  const existing = rowToUpdate > 0 ? rowToObject_(headers, values[rowToUpdate - 1]) : {};
  const merged = Object.assign({}, existing, item);

  // Garante registro de atualização, mesmo se o front não enviar algum campo
  if (!merged.atualizadoEm) merged.atualizadoEm = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm:ss');
  if (!merged.atualizadoEmISO) merged.atualizadoEmISO = new Date().toISOString();

  const rowValues = headers.map(h => merged[h] !== undefined && merged[h] !== null ? merged[h] : '');

  if (rowToUpdate > 0) {
    sh.getRange(rowToUpdate, 1, 1, headers.length).setValues([rowValues]);
  } else {
    sh.appendRow(rowValues);
  }

  sh.autoResizeColumns(1, sh.getLastColumn());
}

function rowToObject_(headers, row) {
  const obj = {};
  headers.forEach((h, i) => obj[h] = row[i]);
  return obj;
}

function delete_(sh, id) {
  ensureHeaders_(sh);
  const values = sh.getDataRange().getValues();

  for (let i = values.length - 1; i >= 1; i--) {
    if (String(values[i][0]) === String(id)) {
      sh.deleteRow(i + 1);
    }
  }
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function output_(obj, callback) {
  const text = callback
    ? callback + '(' + JSON.stringify(obj) + ');'
    : JSON.stringify(obj);

  return ContentService
    .createTextOutput(text)
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
