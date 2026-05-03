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
3. Add `GEMINI_API_KEY` in `.env.local`.
4. Run dev server:
   ```bash
   npm run dev
   ```

## Deployment (Vercel)
1. Push repository to GitHub.
2. Import project in Vercel.
3. Set environment variable `GEMINI_API_KEY`.
4. Deploy.

## AI System Design
- API route: `app/api/chat/route.ts`.
- Strong internal system prompt enforces:
  - Egyptian Arabic.
  - strict structure.
  - no hallucinations.
  - scope control.
- Knowledge is grounded in `data/knowledge.ts` only.

## Knowledge Base Updates
- Edit `data/knowledge.ts` with new official campaign content only.
- Keep statements factual and concise.
- No external assumptions.

## Future Improvements
- Add RAG with embeddings + chunk retrieval.
- Store chat history in Firestore.
- Add answer citations from knowledge chunks.
