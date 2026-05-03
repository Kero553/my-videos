# Build With AI Website

## تشغيل المشروع محليًا (Step-by-step)

1. نزّل الـ dependencies:
   ```bash
   npm install
   ```

2. اعمل ملف env محلي:
   ```bash
   cp .env.example .env.local
   ```

3. افتح `.env.local` واتأكد إن `GEMINI_API_KEY` موجود.

4. شغّل السيرفر:
   ```bash
   npm run dev
   ```

5. افتح المتصفح على:
   - `http://localhost:3000`

## أوامر مهمة

- Development:
  ```bash
  npm run dev
  ```
- Build production:
  ```bash
  npm run build
  ```
- Start production build:
  ```bash
  npm run start
  ```

## لو التشغيل وقف (Troubleshooting)

- لو `npm install` فشل بسبب صلاحيات/registry، جرّب VPN أو npm mirror داخل شبكتك.
- لو assistant بيرجع error 500، غالبًا `GEMINI_API_KEY` ناقص أو غلط.
- لو الصفحة فتحت بس الشات مش بيرد، راجع Network tab وتأكد إن `/api/chat` بيرجع 200.

## AI Reliability Architecture
- **Strict policy layer** in `lib/systemPrompt.ts` enforces Egyptian Arabic, answer structure, anti-hallucination, and scope restrictions.
- **Retrieval layer** in `lib/retrieval.ts` selects top-matching knowledge chunks only.
- **Grounded response route** in `app/api/chat/route.ts` injects just the retrieved official context into Gemini.
- **Reference transparency**: each API response returns used chunk IDs and the UI displays them.

## Knowledge Source & Updates
- Official campaign data is stored in `data/knowledge.ts` as chunked entries with IDs and tags.
- To update knowledge:
  1. Add/modify chunks in `KNOWLEDGE_CHUNKS`.
  2. Keep each chunk factual and short.
  3. Never include unverified external data.

## Future Enhancements
- Replace keyword retrieval with embedding-based retrieval.
- Persist conversation history to Firestore.
- Add admin panel for uploading new official PDFs and auto-chunking.
