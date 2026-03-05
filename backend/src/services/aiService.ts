import { GoogleGenerativeAI } from '@google/generative-ai';
import { Pinecone } from '@pinecone-database/pinecone';
import Redis from 'ioredis';
import { logger } from '../utils/logger';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const redis = process.env.REDIS_URL ? new Redis(process.env.REDIS_URL) : null;

const pinecone =
  process.env.PINECONE_API_KEY && process.env.PINECONE_INDEX
    ? new Pinecone({ apiKey: process.env.PINECONE_API_KEY })
    : null;

const PINECONE_INDEX_NAME = process.env.PINECONE_INDEX || '';

type ChatMessage = { role: 'user' | 'assistant' | 'system'; content: string };
export async function cachedChatCompletion(
  cacheKey: string,
  messages: ChatMessage[]
) {
  if (redis) {
    const cached = await redis.get(cacheKey);
    if (cached) return cached;
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const systemParts = messages
    .filter((m) => m.role === 'system')
    .map((m) => m.content);

  const userAndAssistantParts = messages
    .filter((m) => m.role !== 'system')
    .map((m) => `${m.role.toUpperCase()}: ${m.content}`);

  const prompt = `
You are a professional AI Travel Assistant.

Always respond in clean formatted text with:
- Clear Headings (##)
- Subheadings (###)
- Bullet points where needed
- Proper spacing
- No JSON format
- No raw data structure

Conversation:

${systemParts.join('\n\n')}

${userAndAssistantParts.join('\n\n')}
`;

  const result = await model.generateContent(prompt);
  const content = result.response.text();

  if (redis) {
    await redis.set(cacheKey, content, 'EX', 60 * 10);
  }

  return content; // 🔥 Direct formatted text return hoga
}

export async function recommendFromEmbeddings(
  userText: string,
  topK = 5
): Promise<string[]> {
  if (!pinecone || !PINECONE_INDEX_NAME) {
    logger.warn('Pinecone not configured, returning empty recommendations');
    return [];
  }

  // TODO: If you want embeddings with Gemini, switch this to use
  // the Vertex AI / Gemini embeddings API instead of OpenAI.
  // For now, we log and return empty since Gemini client here is
  // wired only for chat-style generations.
  logger.warn('Embeddings via OpenAI are disabled; returning empty list');
  return [];
}
