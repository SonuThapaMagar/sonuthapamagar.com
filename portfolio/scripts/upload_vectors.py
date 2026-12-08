
import json
import os
from pathlib import Path

from dotenv import load_dotenv
from pinecone import Pinecone

PROJECT_ROOT = Path(__file__).resolve().parent.parent

load_dotenv(PROJECT_ROOT / ".env")

INDEX_NAME = "portfolio-knowledge"
EMBEDDING_DIMENSION = 3072

EMBEDDINGS_FILE = (
    PROJECT_ROOT / "knowledge_base" / "embeddings.json"
)


def main():
    api_key = os.getenv("PINECONE_API_KEY")

    if not api_key:
        raise ValueError("PINECONE_API_KEY is missing from .env")

    # Connect to Pinecone
    pc = Pinecone(api_key=api_key)

    index = pc.Index(INDEX_NAME)

    # Read generated embeddings
    with open(EMBEDDINGS_FILE, "r", encoding="utf-8") as file:
        records = json.load(file)

    if not records:
        raise ValueError("No embeddings found!")

    vectors = []

    # Prepare records for Pinecone
    for record in records:

        embedding = record["embedding"]

        if len(embedding) != EMBEDDING_DIMENSION:
            raise ValueError(
                f"Invalid dimensions for {record['id']}"
            )

        vectors.append({
            "id": record["id"],
            "values": embedding,
            "metadata": {
                "section": record["section"],
                "text": record["text"]
            }
        })

    print(f"Prepared {len(vectors)} vectors.")

    # Upload vectors to Pinecone
    response = index.upsert(vectors=vectors)

    print("\nUpload completed!")
    print(f"Upserted count: {response.upserted_count}")

    # Verify index statistics
    stats = index.describe_index_stats()

    print(f"Total vectors in Pinecone: {stats.total_vector_count}")


if __name__ == "__main__":
    main()
