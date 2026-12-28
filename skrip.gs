/* Skrip Jurnal Kerja: ditempel di Google Sheet (Ekstensi > Apps Script).
   Tidak ada data pribadi atau kunci di file ini. */

const TAB = ['📋 KEGIATAN', '📌 CATATAN', '🧾 RIWAYAT', '⚙ PENGATURAN',
             '📓 HARIAN', '📁 PROYEK', '🧱 KOLOM', '👤 KONTAK'];

/* Jalankan sekali dari editor. Jalankan lagi kalau mau ganti kunci (yang lama langsung mati). */
function buatKunci() {
  const kunci = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty('KUNCI', kunci);
  SpreadsheetApp.getActiveSpreadsheet().getName();
  Logger.log('KUNCI: ' + kunci);
}

function doPost(e) {
  const balas = o => ContentService.createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
  try {
    const q = JSON.parse(e.postData.contents);
    const kunci = PropertiesService.getScriptProperties().getProperty('KUNCI');
    if (!kunci || q.k !== kunci) return balas({ err: 'kunci' });
    if (q.op === 'cek') return balas({ ok: true });

    const tab = String(q.range || '').split('!')[0].replace(/^'|'$/g, '');
    if (TAB.indexOf(tab) < 0) return balas({ err: 'tab ditolak' });

    const id = SpreadsheetApp.getActiveSpreadsheet().getId();
    const V = Sheets.Spreadsheets.Values;
    const mentah = { valueInputOption: 'RAW' };
    let data;
    if (q.op === 'get') data = V.get(id, q.range);
    else if (q.op === 'update') data = V.update({ values: q.values }, id, q.range, mentah);
    else if (q.op === 'append') data = V.append({ values: q.values }, id, q.range, mentah);
    else return balas({ err: 'perintah' });
    return balas({ ok: true, data: data });
  } catch (x) {
    return balas({ err: String((x && x.message) || x) });
  }
}
