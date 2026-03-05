"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cachedChatCompletion = cachedChatCompletion;
exports.recommendFromEmbeddings = recommendFromEmbeddings;
const generative_ai_1 = require("@google/generative-ai");
const pinecone_1 = require("@pinecone-database/pinecone");
const ioredis_1 = __importDefault(require("ioredis"));
const logger_1 = require("../utils/logger");
const genAI = new generative_ai_1.GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const redis = process.env.REDIS_URL ? new ioredis_1.default(process.env.REDIS_URL) : null;
const pinecone = process.env.PINECONE_API_KEY && process.env.PINECONE_INDEX
    ? new pinecone_1.Pinecone({ apiKey: process.env.PINECONE_API_KEY })
    : null;
const PINECONE_INDEX_NAME = process.env.PINECONE_INDEX || '';
async function cachedChatCompletion(cacheKey, messages) {
    if (redis) {
        const cached = await redis.get(cacheKey);
        if (cached)
            return cached;
    }
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const systemParts = messages
        .filter((m) => m.role === 'system')
        .map((m) => m.content);
    const userAndAssistantParts = messages
        .filter((m) => m.role !== 'system')
        .map((m) => `${m.role.toUpperCase()}: ${m.content}`);
    const prompt = [
        systemParts.join('\n\n'),
        userAndAssistantParts.join('\n\n')
    ]
        .filter(Boolean)
        .join('\n\n');
    const result = await model.generateContent(prompt);
    const response = result.response;
    const content = response.text();
    if (redis) {
        await redis.set(cacheKey, content, 'EX', 60 * 10);
    }
    return content;
}
async function recommendFromEmbeddings(userText, topK = 5) {
    if (!pinecone || !PINECONE_INDEX_NAME) {
        logger_1.logger.warn('Pinecone not configured, returning empty recommendations');
        return [];
    }
    // TODO: If you want embeddings with Gemini, switch this to use
    // the Vertex AI / Gemini embeddings API instead of OpenAI.
    // For now, we log and return empty since Gemini client here is
    // wired only for chat-style generations.
    logger_1.logger.warn('Embeddings via OpenAI are disabled; returning empty list');
    return [];
}
