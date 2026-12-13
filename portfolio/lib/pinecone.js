import { Pinecone } from "@pinecone-database/pinecone";

const INDEX_NAME = "portfolio-knowledge";

// Connect to Pinecone using the server-side API key.
const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

// Connect to your existing vector index.
const index = pc.index({
  name: INDEX_NAME,
});

// Retrieve the five most relevant knowledge chunks.
export async function searchKnowledge(embedding) {
  const response = await index.query({
    vector: embedding,
    topK: 5,
    includeMetadata: true,
  });

  // Extract the text and section from each matching record.
  return response.matches
    .map((match) => ({
      text: match.metadata?.text ?? "",
      section: match.metadata?.section ?? "",
      score: match.score,
    }))
    .filter((match) => match.text);
}
