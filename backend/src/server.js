import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, service: 'site-design-backend' }));

// Modelos iniciais (depois migrar para Supabase)
const templates = [
  { id: 'smash-da-casa', niche: 'lanchonete', name: 'Smash da Casa' },
  { id: 'pizza-da-noite', niche: 'pizzaria', name: 'Pizza da Noite' },
];
const formats = ['post', 'story', 'outdoor', 'folheto', 'cartaz', 'spot-radio', 'filme'];

app.get('/api/templates', (_req, res) => res.json({ templates, formats }));

// Recebe a arte preenchida e devolve o registro (persistir no Supabase depois)
app.post('/api/designs', (req, res) => {
  const { templateId, format, fields, adjustments } = req.body ?? {};
  if (!templateId || !format) return res.status(400).json({ error: 'templateId e format são obrigatórios' });
  const design = { id: crypto.randomUUID(), templateId, format, fields: fields ?? {}, adjustments: adjustments ?? {}, createdAt: new Date().toISOString() };
  return res.status(201).json(design);
});

// Roteiro de spot/filme a partir dos campos (15/30/60s)
app.post('/api/script', (req, res) => {
  const { business = 'Sua loja', headline = 'Promoção imperdível', price = '', seconds = 30 } = req.body ?? {};
  const base = `${business}. ${headline}${price ? ` por apenas ${price}` : ''}. Peça agora pelo WhatsApp e aproveite!`;
  const wordsPerSecond = 2.4;
  res.json({ seconds, estimatedWords: Math.round(seconds * wordsPerSecond), script: base });
});

const port = process.env.PORT || 3333;
app.listen(port, () => console.log(`Backend em http://localhost:${port}`));
