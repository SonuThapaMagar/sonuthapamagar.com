
import json
import os
from pathlib import Path

from dotenv import load_dotenv
from google import genai
from google.genai import types

PROJECT_ROOT = Path(__file__).resolve().parent.parent

load_dotenv(PROJECT_ROOT / ".env")

MODEL_NAME = "gemini-embedding-001"
EMBEDDING_DIMENSION = 3072

CHUNKS_FILE = PROJECT_ROOT / "knowledge_base" / "chunks.json"
EMBEDDINGS_FILE = PROJECT_ROOT / "knowledge_base" / "embeddings.json"


def generate_embedding(client, text, section):
    """Generate an embedding for one knowledge-base chunk."""

    response = client.models.embed_content(
        model=MODEL_NAME,
        contents=text,
        config=types.EmbedContentConfig(
            task_type="RETRIEVAL_DOCUMENT",
            output_dimensionality=EMBEDDING_DIMENSION,
            title=section
        )
    )

    return response.embeddings[0].values


def main():
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise ValueError("GEMINI_API_KEY is missing from .env")

    # Create one reusable Gemini client
    client = genai.Client(api_key=api_key)

    # Read all chunks
    with open(CHUNKS_FILE, "r", encoding="utf-8") as file:
        chunks = json.load(file)

    if not chunks:
        raise ValueError("No chunks found in chunks.json")

    embeddings_data = []

    # Generate embeddings for every chunk
    for index, chunk in enumerate(chunks, start=1):

        print(f"Processing {index}/{len(chunks)}: {chunk['id']}")

        embedding = generate_embedding(
            client=client,
            text=chunk["text"],
            section=chunk["section"]
        )

        # Verify dimensions
        if len(embedding) != EMBEDDING_DIMENSION:
            raise ValueError(
                f"Unexpected dimensions for {chunk['id']}: {len(embedding)}"
            )

        embeddings_data.append({
            "id": chunk["id"],
            "section": chunk["section"],
            "text": chunk["text"],
            "embedding": embedding
        })

    # Save all embeddings
    with open(EMBEDDINGS_FILE, "w", encoding="utf-8") as file:
        json.dump(embeddings_data, file, ensure_ascii=False)

    print("\nEmbedding generation completed!")
    print(f"Total chunks processed: {len(embeddings_data)}")
    print(f"Embedding dimensions: {EMBEDDING_DIMENSION}")
    print(f"Saved to: {EMBEDDINGS_FILE}")


if __name__ == "__main__":
    main()
