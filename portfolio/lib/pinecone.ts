import { Pinecone } from "@pinecone-database/pinecone";

const INDEX_NAME = "portfolio-knowledge";

// Define the structure returned to the Gemini service.
export interface RetrievedMatch {
  text: string;
  section: string;
  score?: number;
}

// Connect to Pinecone using the server-side API key.
const pineconeApiKey = process.env.PINECONE_API_KEY;

if (!pineconeApiKey) {
  throw new Error("PINECONE_API_KEY environment variable is missing.");
}

const pc = new Pinecone({
  apiKey: pineconeApiKey,
});

// Connect to your existing vector index.
const index = pc.index({
  name: INDEX_NAME,
});

// Retrieve the five most relevant knowledge chunks.
export async function searchKnowledge(
  embedding: number[],
): Promise<RetrievedMatch[]> {
  const response = await index.query({
    vector: embedding,
    topK: 5,
    includeMetadata: true,
  });

  return response.matches
    .map((match): RetrievedMatch | null => {
      const metadata = match.metadata;

      const text = metadata?.text;
      const section = metadata?.section;

      // Validate metadata before passing it to Gemini.
      if (typeof text !== "string" || typeof section !== "string") {
        return null;
      }

      return {
        text,
        section,
        score: match.score,
      };
    })
    .filter((match): match is RetrievedMatch => match !== null);
}
