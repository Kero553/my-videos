# Build With AI Website

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env file:
   ```bash
   cp .env.example .env.local
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```

## Deployment (Vercel)
1. Push repository to GitHub.
2. Import project in Vercel.
3. Set environment variable `GEMINI_API_KEY`.
4. Deploy.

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
