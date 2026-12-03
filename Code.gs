// MAXIM TRACKER — backend Google Sheets (Apps Script)
// 1) Ganti SECRET di bawah dengan kode rahasia buatanmu sendiri.
// 2) Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
// Google Sheet 'Maxim Tracker Data' dibuat otomatis di Drive-mu saat pertama dipakai.

const SECRET = 'GANTI_KODE_RAHASIA';
const SHEET  = 'Data';
const COLS   = ['id', 'date', 'start', 'end', 'income', 'tip', 'km', 'note'];

function sheet_() {
  // Proyek berdiri sendiri (script.google.com): Sheet dibuat otomatis sekali, ID-nya disimpan.
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('SSID'), ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create('Maxim Tracker Data');
    props.setProperty('SSID', ss.getId());
  }
  let s = ss.getSheetByName(SHEET);
  if (!s) {
    s = ss.getSheets()[0];
    s.setName(SHEET);
    s.appendRow(COLS);
    s.setFrozenRows(1);
    // id, tanggal, jam, catatan = teks (biar tidak diubah jadi tanggal otomatis)
    s.getRange('A:D').setNumberFormat('@');
    s.getRange('H:H').setNumberFormat('@');
  }
  return s;
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
}

function rows_() {
  const s = sheet_(), n = s.getLastRow();
  if (n < 2) return [];
  return s.getRange(2, 1, n - 1, COLS.length).getValues()
    .map(r => {
      const o = {};
      COLS.forEach((c, i) => o[c] = r[i]);
      o.income = +o.income || 0;
      o.tip = +o.tip || 0;
      o.km = +o.km || 0;
      return o;
    })
    .filter(o => o.id);
}

function doGet(e) {
  const p = e.parameter || {};
  if (p.key !== SECRET) return out_({ ok: false, error: 'Kode rahasia salah' });
  if (p.action === 'list') return out_({ ok: true, data: rows_() });
  return out_({ ok: false, error: 'Aksi tidak dikenal' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const b = JSON.parse(e.postData.contents);
    if (b.key !== SECRET) return out_({ ok: false, error: 'Kode rahasia salah' });
    const s = sheet_();

    if (b.action === 'add' || b.action === 'addMany') {
      const list = b.action === 'add' ? [b.order] : (b.orders || []);
      const have = new Set(rows_().map(o => String(o.id)));
      const rows = list
        .filter(o => o && o.id && !have.has(String(o.id)))
        .map(o => COLS.map(c => (o[c] === undefined ? '' : o[c])));
      if (rows.length) s.getRange(s.getLastRow() + 1, 1, rows.length, COLS.length).setValues(rows);
      return out_({ ok: true, added: rows.length });
    }

    if (b.action === 'delete') {
      const n = s.getLastRow();
      if (n >= 2) {
        const ids = s.getRange(2, 1, n - 1, 1).getValues().map(r => String(r[0]));
        const i = ids.indexOf(String(b.id));
        if (i > -1) s.deleteRow(i + 2);
      }
      return out_({ ok: true });
    }

    if (b.action === 'clear') {
      const n = s.getLastRow();
      if (n > 1) s.deleteRows(2, n - 1);
      return out_({ ok: true });
    }

    return out_({ ok: false, error: 'Aksi tidak dikenal' });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
