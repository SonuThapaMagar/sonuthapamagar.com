
import os
from pathlib import Path

from dotenv import load_dotenv
from google import genai
from google.genai import types
from pinecone import Pinecone

PROJECT_ROOT = Path(__file__).resolve().parent.parent

load_dotenv(PROJECT_ROOT / ".env")

INDEX_NAME = "portfolio-knowledge"
EMBEDDING_MODEL = "gemini-embedding-001"
EMBEDDING_DIMENSION = 3072


def main():
    gemini_api_key = os.getenv("GEMINI_API_KEY")
    pinecone_api_key = os.getenv("PINECONE_API_KEY")

    if not gemini_api_key:
        raise ValueError("GEMINI_API_KEY is missing from .env")

    if not pinecone_api_key:
        raise ValueError("PINECONE_API_KEY is missing from .env")

    # Connect to Gemini and Pinecone
    gemini_client = genai.Client(api_key=gemini_api_key)
    pc = Pinecone(api_key=pinecone_api_key)
    index = pc.Index(INDEX_NAME)

    # Get visitor's question
    question = input("Ask a question about Sonu: ").strip()

    if not question:
        raise ValueError("Question cannot be empty.")

    # Convert the question into an embedding
    response = gemini_client.models.embed_content(
        model=EMBEDDING_MODEL,
        contents=question,
        config=types.EmbedContentConfig(
            task_type="RETRIEVAL_QUERY",
            output_dimensionality=EMBEDDING_DIMENSION
        )
    )

    query_embedding = response.embeddings[0].values

    if len(query_embedding) != EMBEDDING_DIMENSION:
        raise ValueError("Query embedding dimension does not match Pinecone.")

    # Search Pinecone for similar vectors
    search_results = index.query(
        vector=query_embedding,
        top_k=5,
        include_metadata=True
    )

    # Display retrieved knowledge
    print("\n--- Search Results ---")

    if not search_results.matches:
        print("No relevant information found.")
        return

    for match in search_results.matches:
        print(f"\nID: {match.id}")
        print(f"Similarity Score: {match.score:.4f}")
        print(f"Section: {match.metadata['section']}")
        print(f"Text: {match.metadata['text']}")


if __name__ == "__main__":
    main()
