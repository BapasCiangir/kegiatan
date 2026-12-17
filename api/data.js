export default async function handler(req, res) {
  try {
    const { APPS_SCRIPT_URL, TOKEN } = process.env;
    if (!APPS_SCRIPT_URL || !TOKEN) throw new Error('APPS_SCRIPT_URL atau TOKEN belum diisi di Vercel');
    const r = await fetch(`${APPS_SCRIPT_URL}?token=${encodeURIComponent(TOKEN)}`);
    if (!r.headers.get('content-type')?.includes('json'))
      throw new Error('Apps Script tidak mengirim data. Cek deployment dan hak aksesnya.');
    const data = await r.json();
    if (!Array.isArray(data)) throw new Error(data.error);
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
