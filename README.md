# Arteira — design de nicho para lanchonetes e pizzarias

Editor de artes simples, tipo Canva de nicho: poucos campos, prévia realista de cada mídia e exportação pronta.

## Mídias do protótipo
Post, story, outdoor panorâmico, folheto A5, cartaz A3, banner, spot de rádio e filme publicitário de 15, 30 e 60 segundos.

## Estrutura
- `frontend.html` — protótipo clicável exportado (abrir no navegador ou Live Server no VS Code)
- `backend/` — Node/Express: `GET /health`, `GET /api/templates`, `POST /api/designs`, `POST /api/script`

## Rodar o backend
```bash
cd backend
npm install
npm run dev   # http://localhost:3333/health
```

## Próximos passos combinados
Domínio .com.br com nome de impacto, frontend na Vercel, backend no Render, banco/auth/storage no Supabase.
