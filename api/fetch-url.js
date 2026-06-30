// Vercel serverless function: fetches an opportunity page server-side and
// returns plain text. This bypasses browser CORS so the "From URL" tab works.
// No API key, no AI here — it only retrieves page text. The verdict is computed
// client-side by the baked-in rules engine.

export default async function handler(req, res) {
  // Allow the static front end to call this.
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  const url = (req.query && req.query.url) || '';
  if (!url || !/^https?:\/\//i.test(url)) {
    res.status(400).json({ error: 'Provide a valid http(s) URL as ?url=' });
    return;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    const r = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (SIA-Opportunity-Engine)' }
    });
    clearTimeout(timeout);

    if (!r.ok) {
      res.status(502).json({ error: `Target returned ${r.status}` });
      return;
    }

    const html = await r.text();

    // Strip scripts/styles, then tags, collapse whitespace → readable text.
    const text = html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/\s+/g, ' ')
      .trim();

    res.status(200).json({ text: text.slice(0, 20000), source: url });
  } catch (e) {
    const msg = e.name === 'AbortError' ? 'Fetch timed out' : 'Could not reach that URL';
    res.status(502).json({ error: msg });
  }
}
