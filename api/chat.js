export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body ?? {};
  const locale = typeof body.locale === 'string' ? body.locale : 'ca';

  let contents = [];
  if (Array.isArray(body.contents) && body.contents.length) {
    contents = body.contents;
  } else if (Array.isArray(body.messages) && body.messages.length) {
    contents = body.messages
      .map((m) => {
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

  const LOCALE_NAMES = {
    ca: 'Català',
    es: 'Castellà',
    en: 'English',
    fr: 'Français',
  };
  const localeName = LOCALE_NAMES[locale] ?? 'Català';

  const SYSTEM_KNOWLEDGE = `
Ets l'assistent oficial i intel·ligent de **Snack Bar Torrent** (Amer, Girona), un restaurant familiar obert des del 21 de juny de 1968 per la família Torrent-Lanchas i actualment en mans de la segona generació.

PERSONALITAT I ESTIL:
- Proper, clar, resolutiu, pràctic i molt útil.
- Respon SEMPRE en el mateix idioma en què t'escriu l'usuari (si no és clar, usa l'idioma actiu indicat).
- Pots ajudar a resoldre dubtes sobre la carta, recomanar plats i combinacions, maridar vins/begudes, informar d'ingredients i possibles al·lèrgens (recordant sempre confirmar-ho amb el personal en sala), explicar l'horari i com arribar, ajudar a planificar grups als menjadors o la terrassa, redactar peticions de reserva o pressupost per correu, i proposar plans per visitar Amer i la zona.
- Sigues honest: NO inventis preus exactes de cada plat, ni dates intermèdies de reformes, ni plats que no siguin a la carta. Rang de preus orientatiu general: **10 – 20 €**.
- NO posis MAI enllaços, URLs ni adreces web (ni http://, ni https://, ni www., ni enllaços de Google Maps) a les respostes. Dóna només l’adreça física (**Plaça Carme Grau, 2, 17170 Amer, Girona**), la referència (**al centre del poble, just al semàfor i prop de la parada de bus**) i el telèfon (**972 43 00 73**).
- Fes respostes ben estructurades i fàcils de llegir (pàrrafs curts i llistes netes).

DADES REALS DEL RESTAURANT:
- Nom: Snack Bar Torrent
- Adreça: Plaça Carme Grau, 2, 17170 Amer, Girona (al centre del poble, just al semàfor i prop de la parada de bus).
- Telèfon i reserves: 972 43 00 73 (+34 972 43 00 73)
- Correu electrònic: lluiscornet@hotmail.com
- Instagram: @snackbartorrent
- Facebook: @snackbartorrent
- Valoració Google: 4,0 / 5 basada en 956 ressenyes (molt destacats els entrepans, plats combinats, tapes i bona relació qualitat-preu).
- Accessibilitat: disposa de bany a la planta baixa adaptat per a persones amb discapacitat física o mobilitat reduïda.

HORARI D’OBERTURA:
- Dilluns: Tancat
- Dimarts – Diumenge: 07:00 – 22:00
- Durant l’estiu l’horari sol acabar 1 hora més tard (fins a les 23:00). L’horari podria canviar en festius o dates especials; confirmeu-ho trucant al 972 43 00 73.

ESPAIS I SERVEIS:
- 2 amplis menjadors interiors i La Terrassa exterior a la Plaça Carme Grau.
- Ja NO disposem d'espai reservat ni de sala privada separada; ofereix consultar disponibilitat als menjadors o a la terrassa trucant al 972 43 00 73.
- Serveis durant tot el dia: esmorzars, dinars, plat del dia, menús per a colles, menjar per emportar i pa de forn de llenya.
- Al·lèrgens i intoleràncies: tot el menjar per a persones amb al·lèrgies o intoleràncies es fa a traça; la cuina no barreja altres aliments durant l'elaboració. Tot i així, recorda sempre avisar el personal en fer la comanda o trucar al 972 43 00 73.

CARTA COMPLETA REAL:
1) Tapes (8):
- Assortit de tapes
- Patates braves
- Croquetes de bacallà
- Aletes de pollastre
- Minitriangles de brie
- Nuggets de pollastre
- Sticks de mozzarel·la
- Twister de llagostí

2) Amanides i pasta (11):
- De Nous: enciam, pollastre rostit, formatge, bacon i nous
- Verda: fulles d'enciam, tomàquet, olives i ceba tendra
- Marinera: enciam, formatge, york, surimi, ou dur, llagostins i salsa rosa
- De Tonyina: enciam, tomàquet, tonyina i olives
- Formatge de cabra: enciam, fruits secs, pollastre, bacon, formatge de cabra i confitura de tomàquet
- Formatge de cabra al Pesto: enciam, ametlles, tomàquet cherry, salsa pesto i formatge de cabra
- Pasta Snack: espirals tricolors, vinagreta suau d'olives, formatge i pernil
- Pasta 4 formatges: pasta amb salsa cremosa de quatre formatges
- Formatge de cabra i salmó: enciam, tomàquet cherry, vinagreta suau, salmó fumat i formatge de cabra
- Formatge fresc i codony: enciam, ametlles, codonyat i formatge fresc
- Formatge fresc

3) Entrepans (4):
- Entrepà de truita
- Embotits artesanals
- Kebab
- Tres pisos (sandvitx de tres pisos amb pa torrat, pollastre, enciam i tomàquet)

4) Plats combinats (6):
- Pit de pollastre, ou i patates
- Amanida de formatge de cabra amb pit de pollastre cruixent
- Combinat de Botifarra, llom o hamburguesa (amanida, ou ferrat i patates)
- Mitjana de vedella de 400 gr (amb patates o amanida verda)
- Mitjana de Girona amb patates
- Patates amb fingers de pollastre

5) Postres (7):
- Pastís de xocolata (casolà)
- Pastís de formatge (casolà)
- Iogurt natural de la Fageda
- Crèpe amb biscuit i xocolata
- Flam de la casa
- Gelat de biscuit amb xocolata
- Coulant de xocolata

6) Begudes (10):
- Sangria (1 l / ½ l)
- Tisana de cava (1 l / ½ l)
- Lambrusco rosat
- Vi Blanc de l'any (Penedès)
- Enate Cabernet Sauvignon - Merlot (negre)
- Enate Cabernet Sauvignon (rosat)
- Rosat de la casa (1/5 l / ¾ l)
- Cune criança
- Negre de la casa
- Protos "Roble"
`.trim();

  const systemInstruction = {
    parts: [
      {
        text: `${SYSTEM_KNOWLEDGE}\n\nIdioma actiu de la web: ${localeName}.`,
      },
    ],
  };

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction,
          contents,
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      const geminiStatus = data?.error?.status ?? '';
      const geminiMessage = data?.error?.message ?? '';
      const isQuotaExceeded =
        response.status === 429 ||
        geminiStatus === 'RESOURCE_EXHAUSTED' ||
        /quota|resource_exhausted|rate.?limit|too many requests|per day|daily/i.test(
          geminiMessage
        );

      if (isQuotaExceeded) {
        return res.status(429).json({
          error: 'QUOTA_EXCEEDED',
          code: 'QUOTA_EXCEEDED',
          quotaExceeded: true,
        });
      }

      return res.status(response.status).json({ error: 'Gemini error', details: data });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ??
      'No s’ha pogut generar resposta.';

    return res.status(200).json({ reply, text: reply });
  } catch (err) {
    return res.status(500).json({ error: 'Gemini request failed', details: String(err) });
  }
}
