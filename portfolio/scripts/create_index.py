
import os
from pathlib import Path

from dotenv import load_dotenv
from pinecone import Pinecone, ServerlessSpec

PROJECT_ROOT = Path(__file__).resolve().parent.parent

load_dotenv(PROJECT_ROOT / ".env")

INDEX_NAME = "portfolio-knowledge"
EMBEDDING_DIMENSION = 3072
METRIC = "cosine"


def main():
    api_key = os.getenv("PINECONE_API_KEY")

    if not api_key:
        raise ValueError("PINECONE_API_KEY is missing from .env")

    # Connect to Pinecone
    pc = Pinecone(api_key=api_key)

    # Check whether the index already exists
    existing_indexes = [
        index.name for index in pc.indexes.list()
    ]

    if INDEX_NAME in existing_indexes:
        print(f"Index '{INDEX_NAME}' already exists.")
    else:
        # Create a traditional serverless vector index
        pc.create_index(
            name=INDEX_NAME,
            dimension=EMBEDDING_DIMENSION,
            metric=METRIC,
            spec=ServerlessSpec(
                cloud="aws",
                region="us-east-1"
            )
        )

        print(f"Index '{INDEX_NAME}' created successfully!")

    # Verify index configuration
    index_info = pc.indexes.describe(INDEX_NAME)

    print("\nIndex verification:")
    print(f"Name: {INDEX_NAME}")
    print(f"Dimension: {index_info.dimension}")
    print(f"Metric: {index_info.metric}")
    print(f"Ready: {index_info.status.ready}")

    if index_info.dimension != EMBEDDING_DIMENSION:
        raise ValueError("Pinecone index dimension does not match Gemini!")

    if index_info.metric != METRIC:
        raise ValueError("Unexpected Pinecone similarity metric!")

    print("\nPinecone index is ready!")


if __name__ == "__main__":
    main()
