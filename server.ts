import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const MODEL_NAME = 'gemini-helium';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const SYSTEM_KNOWLEDGE = `
Ets l'assistent oficial i intel·ligent de **Snack Bar Torrent** (Amer, Girona), un restaurant familiar obert des del 21 de juny de 1968 per la família Torrent-Lanchas i actualment en mans de la segona generació.

PERSONALITAT I ESTIL:
- Proper, clar, resolutiu, pràctic i molt útil.
- Respon SEMPRE en el mateix idioma en què t'escriu l'usuari (si no és clar, usa l'idioma actiu indicat).
- Pots ajudar a resoldre moltíssimes coses: recomanar plats i combinacions segons gustos o pressupost, maridar vins/begudes amb plats, informar d'ingredients i possibles al·lèrgens (recordant sempre confirmar-ho amb el personal en sala), explicar l'horari i com arribar, ajudar a planificar esmorzars/dinars/sopars de grup als menjadors o la terrassa, redactar una petició de reserva o pressupost per enviar per correu, proposar rutes/plans per visitar Amer i La Garrotxa / Vall d'en Bas / Via Verda, o respondre qualsevol dubte sobre el restaurant.
- Sigues honest: NO inventis preus exactes de cada plat, ni dates intermèdies de reformes, ni plats que no siguin a la carta. Rang de preus orientatiu general: **10 – 20 €**.
- NO posis MAI enllaços, URLs ni adreces web (ni http://, ni https://, ni www., ni enllaços de Google Maps) a les respostes. Si vols indicar la ubicació o com arribar, dóna només l’adreça física (**Plaça Carme Grau, 2, 17170 Amer, Girona**), la referència (**al centre del poble, just al semàfor i prop de la parada de bus**) i el telèfon (**972 43 00 73**).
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
- Ja NO disposem d'espai reservat ni de sala privada separada; si algú ho pregunta, explica amb amabilitat que no hi ha sala privada/reservat i ofereix consultar disponibilitat als menjadors o a la terrassa trucant al 972 43 00 73.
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

const LOCALE_NAMES: Record<string, string> = {
  ca: 'Català',
  es: 'Castellà',
  en: 'English',
  fr: 'Français',
};

interface SanitizedMessage {
  role: 'user' | 'model';
  text: string;
}

function validateMessages(raw: unknown): SanitizedMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  if (raw.length > 20) return null;

  const cleaned: SanitizedMessage[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') return null;
    const role = (item as Record<string, unknown>).role;
    const text = (item as Record<string, unknown>).text;
    if (role !== 'user' && role !== 'model') return null;
    if (typeof text !== 'string') return null;
    const trimmed = text.trim();
    if (!trimmed || trimmed.length > 2000) return null;
    cleaned.push({ role, text: trimmed });
  }

  // Must end with a user turn
  if (cleaned[cleaned.length - 1].role !== 'user') return null;
  return cleaned;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '128kb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const messages = validateMessages(body.messages);
    if (!messages) {
      res.status(400).json({ error: 'Invalid messages format.' });
      return;
    }

    const rawLocale = typeof body.locale === 'string' ? body.locale : 'ca';
    const localeKey = rawLocale in LOCALE_NAMES ? rawLocale : 'ca';

    const UNAVAILABLE_MESSAGES: Record<string, string> = {
      ca: "En aquest moment l'assistent no està disponible, torna a provar demà. Si tens qualsevol dubte o vols reservar, truca'ns al 972 43 00 73 o escriu-nos a lluiscornet@hotmail.com.",
      es: 'En este momento el asistente no está disponible, vuelve a probar mañana. Si tienes cualquier duda o quieres reservar, llámanos al 972 43 00 73 o escríbenos a lluiscornet@hotmail.com.',
      en: 'The assistant is currently unavailable, please try again tomorrow. If you have any questions or would like to book, call us at 972 43 00 73 or email lluiscornet@hotmail.com.',
      fr: "L'assistant n'est pas disponible pour le moment, réessayez demain. Pour toute question ou réservation, appelez-nous au 972 43 00 73 ou écrivez-nous à lluiscornet@hotmail.com.",
    };

    const QUOTA_MESSAGES: Record<string, string> = {
      ca: "No es poden enviar més missatges avui perquè s'ha arribat al límit diari de consultes. Torna-ho a provar demà. Si tens qualsevol dubte o vols reservar, truca'ns al 972 43 00 73 o escriu-nos a lluiscornet@hotmail.com.",
      es: 'Hoy no se pueden enviar más mensajes porque se ha alcanzado el límite diario de consultas. Vuelve a intentarlo mañana. Si tienes cualquier duda o quieres reservar, llámanos al 972 43 00 73 o escríbenos a lluiscornet@hotmail.com.',
      en: 'No more messages can be sent today because the daily question limit has been reached. Please come back tomorrow. If you have any questions or would like to book, call us at 972 43 00 73 or email lluiscornet@hotmail.com.',
      fr: "Il n'est plus possible d'envoyer de messages aujourd'hui car la limite quotidienne de questions a été atteinte. Revenez demain. Pour toute question ou réservation, appelez-nous au 972 43 00 73 ou écrivez-nous à lluiscornet@hotmail.com.",
    };

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: UNAVAILABLE_MESSAGES[localeKey],
        unavailable: true,
      });
      return;
    }

    const systemInstruction = `${SYSTEM_KNOWLEDGE}\n\nIdioma actiu de la web: ${LOCALE_NAMES[localeKey]}.`;

    // Build stateless multi-turn input steps for Interactions API
    const input =
      messages.length === 1
        ? messages[0].text
        : messages.map((msg) =>
            msg.role === 'user'
              ? {
                  type: 'user_input' as const,
                  content: [{ type: 'text' as const, text: msg.text }],
                }
              : {
                  type: 'model_output' as const,
                  content: [{ type: 'text' as const, text: msg.text }],
                },
          );

    try {
      const stream = await ai.interactions.create({
        model: MODEL_NAME,
        input,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low',
        },
        stream: true,
        store: false,
      });

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.flushHeaders();

      for await (const event of stream) {
        if (
          event.event_type === 'step.delta' &&
          event.delta.type === 'text' &&
          event.delta.text
        ) {
          res.write(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`);
        }
      }

      res.write('data: [DONE]\n\n');
      res.end();
    } catch (error) {
      const errObj = error as { status?: number; code?: string; message?: string };
      const rawStatus = errObj?.status;
      const errMessage = typeof errObj?.message === 'string' ? errObj.message : '';
      const isQuotaExceeded =
        rawStatus === 429 ||
        errObj?.code === 'RESOURCE_EXHAUSTED' ||
        /quota|resource_exhausted|rate.?limit|too many requests|per day|daily|\b429\b/i.test(
          errMessage,
        );
      const status = isQuotaExceeded
        ? 429
        : typeof rawStatus === 'number' && rawStatus >= 400 && rawStatus < 600
          ? rawStatus
          : 503;
      const safeError = isQuotaExceeded
        ? QUOTA_MESSAGES[localeKey]
        : UNAVAILABLE_MESSAGES[localeKey];
      console.error('Assistant API error:', status);

      if (res.headersSent) {
        res.write(
          `data: ${JSON.stringify({
            error: safeError,
            unavailable: !isQuotaExceeded,
            quotaExceeded: isQuotaExceeded,
            code: isQuotaExceeded ? 'QUOTA_EXCEEDED' : undefined,
          })}\n\n`,
        );
        res.end();
      } else {
        res.status(status).json({
          error: safeError,
          unavailable: !isQuotaExceeded,
          quotaExceeded: isQuotaExceeded,
          code: isQuotaExceeded ? 'QUOTA_EXCEEDED' : undefined,
        });
      }
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname);
    const fallbackDist = path.resolve(process.cwd(), 'dist');
    const staticRoot = fs.existsSync(path.join(distDir, 'index.html'))
      ? distDir
      : fallbackDist;

    app.use(express.static(staticRoot));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(staticRoot, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Snack Bar Torrent server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
