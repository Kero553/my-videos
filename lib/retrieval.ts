import { KNOWLEDGE_CHUNKS, type KnowledgeChunk } from "@/data/knowledge";

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function scoreChunk(queryTokens: string[], chunk: KnowledgeChunk): number {
  const haystack = `${chunk.title} ${chunk.content} ${chunk.tags.join(" ")}`.toLowerCase();
  return queryTokens.reduce((sum, token) => sum + (haystack.includes(token) ? 1 : 0), 0);
}

export function retrieveKnowledge(query: string, topK = 4): KnowledgeChunk[] {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return KNOWLEDGE_CHUNKS.slice(0, topK);

  return [...KNOWLEDGE_CHUNKS]
    .map((chunk) => ({ chunk, score: scoreChunk(queryTokens, chunk) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((entry) => entry.chunk);
}

export function formatContext(chunks: KnowledgeChunk[]): string {
  return chunks
    .map((chunk) => `[#${chunk.id}] ${chunk.title}\n${chunk.content}`)
    .join("\n\n");
}
