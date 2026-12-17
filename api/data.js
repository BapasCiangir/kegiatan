const ID = process.env.SHEET_ID || '19wxDTKDfenILZIlwk50av22IB5MGerRKnUE3A3BKEeo';
const KEY = process.env.GOOGLE_API_KEY;
const BULAN = ['januari','februari','maret','april','mei','juni','juli','agustus','september','oktober','november','desember'];

// Dengan API key: teks sekaligus link di dalam sel
async function lewatApi() {
  const fields = 'sheets(properties.sheetId,data.rowData.values(formattedValue,hyperlink,chipRuns,textFormatRuns))';
  const r = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${ID}?includeGridData=true&fields=${encodeURIComponent(fields)}&key=${KEY}`);
  if (!r.ok) throw new Error('Google Sheets API menolak (' + r.status + ')');
  const json = await r.json();
  const sheet = json.sheets.find(s => !s.properties.sheetId) || json.sheets[0];
  return (sheet.data[0].rowData || []).map(row => (row.values || []).map(c => ({
    teks: c.formattedValue || '',
    link: c.hyperlink
      || c.chipRuns?.find(x => x.chip?.richLinkProperties)?.chip.richLinkProperties.uri
      || c.textFormatRuns?.find(x => x.format?.link)?.format.link.uri || ''
  })));
}

// Tanpa API key: teks saja
async function lewatCsv() {
  const r = await fetch(`https://docs.google.com/spreadsheets/d/${ID}/export?format=csv&gid=0`);
  if (!r.ok || !r.headers.get('content-type')?.includes('text/csv'))
    throw new Error('Spreadsheet tidak bisa dibaca. Cek akses berbagi.');
  const text = await r.text();
  const rows = [[]];
  let sel = '', kutip = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (kutip) {
      if (ch !== '"') sel += ch;
      else if (text[i + 1] === '"') { sel += '"'; i++; }
      else kutip = false;
    } else if (ch === '"') kutip = true;
    else if (ch === ',' || ch === '\n') {
      rows.at(-1).push({ teks: sel, link: '' });
      sel = '';
      if (ch === '\n') rows.push([]);
    } else if (ch !== '\r') sel += ch;
  }
  rows.at(-1).push({ teks: sel, link: '' });
  return rows;
}

export default async function handler(req, res) {
  try {
    const rows = KEY ? await lewatApi() : await lewatCsv();
    const data = [];
    let tanggal = null;
    for (const row of rows) {
      const teks = i => { const s = (row[i]?.teks || '').trim(); return s === '-' ? '' : s; };
      const link = i => /^https?:\/\//.test(row[i]?.link || '') ? row[i].link : '';
      const m = teks(0).match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
      if (m) tanggal = { teks: teks(0), bulan: BULAN.indexOf(m[2].toLowerCase()) + 1, tahun: +m[3] };
      if (!/^\d+$/.test(teks(1)) || !teks(2) || !tanggal) continue;
      const berkas = i => ({ ada: !!teks(i), link: link(i) });
      // Kolom G-L (Publikasi) dan P-S (Uang) sengaja tidak diambil
      data.push({
        no: +teks(1), tanggal: tanggal.teks, bulan: tanggal.bulan, tahun: tanggal.tahun,
        nama: teks(2), uraian: teks(3), foto: berkas(4), video: berkas(5),
        peserta: teks(12), penyelenggara: teks(13), hasil: teks(14), laporan: berkas(19)
      });
    }
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
