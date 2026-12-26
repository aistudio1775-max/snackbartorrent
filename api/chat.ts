export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body ?? {};

  let contents = Array.isArray(body.contents) ? body.contents : null;
  if (!contents && Array.isArray(body.messages)) {
    contents = body.messages
      .filter((m: any) => m && typeof m.content === 'string')
      .map((m: any) => ({
        role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));
  }

  const fallbackText = body.message ?? body.prompt ?? body.text ?? body.question;
  if (!contents?.length) {
    if (!fallbackText || typeof fallbackText !== 'string') {
      return res.status(400).json({ error: 'Missing message', receivedKeys: Object.keys(body) });
    }
    contents = [{ parts: [{ text: fallbackText }] }];
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents }),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ??
      'No se ha podido generar respuesta.';

    return res.status(200).json({ reply, text: reply });
  } catch {
    return res.status(500).json({ error: 'Gemini request failed' });
  }
}
