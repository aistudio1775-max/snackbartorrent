export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body ?? {};
  const locale = typeof body.locale === 'string' ? body.locale : 'ca';

  let contents: any[] = [];
  if (Array.isArray(body.contents) && body.contents.length) {
    contents = body.contents;
  } else if (Array.isArray(body.messages) && body.messages.length) {
    contents = body.messages
      .map((m: any) => {
        const text = m?.text ?? m?.content ?? m?.parts?.[0]?.text;
        if (typeof text !== 'string' || !text.trim()) return null;
        return {
          role: m?.role === 'assistant' || m?.role === 'model' ? 'model' : 'user',
          parts: [{ text }],
        };
      })
      .filter(Boolean);
  } else {
    const raw =
      body.message ?? body.prompt ?? body.text ?? body.question ?? body.input ?? '';
    const text = typeof raw === 'string' ? raw.trim() : '';
    if (!text) {
      return res.status(400).json({
        error: 'Missing message',
        receivedKeys: Object.keys(body),
      });
    }
    contents = [{ parts: [{ text }] }];
  }

  if (!contents.length) {
    return res.status(400).json({ error: 'Missing message' });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: `Ets l'assistent virtual de Snack Bar Torrent a Amer. Respon sempre en l'idioma corresponent a locale="${locale}" (per defecte català), de forma clara i breu.`,
              },
            ],
          },
          contents,
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: 'Gemini error', details: data });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ??
      'No s’ha pogut generar resposta.';

    return res.status(200).json({ reply, text: reply });
  } catch (err: any) {
    return res.status(500).json({ error: 'Gemini request failed', details: String(err) });
  }
}
