// Route Weather Planner - TomTom traffic pass-through for Vercel.
// The TomTom key lives in the Vercel environment variable TOMTOM_KEY,
// so it never appears in the page, in GitHub, or on anyone's device.
//
// Only the two traffic services the planner uses are allowed through:
//   incident details, and the flow / incident map tiles.

const ALLOWED = [
  /^traffic\/services\/5\/incidentDetails$/,
  /^traffic\/map\/4\/tile\/(flow\/relative0|incidents\/s3)\/\d{1,2}\/\d{1,7}\/\d{1,7}\.png$/
];

module.exports = async (req, res) => {
  const m = String(process.env.TOMTOM_KEY || '').match(/[A-Za-z0-9]{20,64}/);
  const key = m ? m[0] : '';
  const url = new URL(req.url, 'http://localhost');

  if (url.searchParams.get('probe')) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(key ? 200 : 503).json({ ok: !!key, length: key.length, starts: key.slice(0, 4) });
    return;
  }
  if (!key) { res.status(503).json({ error: 'TOMTOM_KEY is not set in Vercel' }); return; }

  const path = url.searchParams.get('path') || '';
  if (!ALLOWED.some(r => r.test(path))) { res.status(400).json({ error: 'Not an allowed TomTom request' }); return; }

  url.searchParams.delete('path');
  url.searchParams.set('key', key);

  try {
    const r = await fetch('https://api.tomtom.com/' + path + '?' + url.searchParams.toString());
    const body = Buffer.from(await r.arrayBuffer());
    if (r.status >= 400) console.log('TomTom said ' + r.status + ' for ' + path + ': ' + body.toString('utf8').slice(0, 200));
    res.status(r.status);
    res.setHeader('Content-Type', r.headers.get('content-type') || 'application/octet-stream');
    res.setHeader('Cache-Control', path.endsWith('.png') ? 'public, max-age=60' : 'no-store');
    res.send(body);
  } catch (e) {
    res.status(502).json({ error: 'Could not reach TomTom' });
  }
};
