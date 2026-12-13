import { GoogleGenAI } from "@google/genai";

// Gemini embedding model and Pinecone index both use 3,072 dimensions.
const EMBEDDING_DIMENSION = 3072;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Convert a visitor's question into a vector.
export async function embedQuery(text) {
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: text,
    config: {
      taskType: "RETRIEVAL_QUERY",
      outputDimensionality: EMBEDDING_DIMENSION,
    },
  });

  const embedding = response.embeddings?.[0]?.values;

  // Ensure the embedding matches the Pinecone index dimension.
  if (!embedding || embedding.length !== EMBEDDING_DIMENSION) {
    throw new Error("Invalid Gemini embedding dimension.");
  }

  return embedding;
}

const GENERATION_MODEL = process.env.GEMINI_MODEL;

// Generate an answer using retrieved knowledge only.
export async function generateAnswer(question, matches) {
  const context = matches
    .map((match) => `Section: ${match.section}\n${match.text}`)
    .join("\n\n");

  const prompt = `
You are the portfolio assistant for Sonu Thapa Magar.

STRICT RULES:
1. Answer using ONLY the provided knowledge context.
2. Do not use outside knowledge or make assumptions.
3. If the context does not contain the answer, say:
   "I don't have that information right now.
   You can contact Sonu at sonumagar787@gmail.com
   or visit https://sonutmagar.com.np."
4. Do not invent experience, skills, achievements, or project details.
5. Keep answers friendly, clear, and concise.

KNOWLEDGE CONTEXT:
${context}

VISITOR QUESTION:
${question}
`;

  console.log("Generation model:", GENERATION_MODEL);

  const response = await ai.models.generateContent({
    model: GENERATION_MODEL,
    contents: prompt,
  });

  return response.text;
}
