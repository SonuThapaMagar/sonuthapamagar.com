
import os
from pathlib import Path

from dotenv import load_dotenv
from pinecone import Pinecone

PROJECT_ROOT = Path(__file__).resolve().parent.parent

load_dotenv(PROJECT_ROOT / ".env")

INDEX_NAME = "portfolio-knowledge"


def main():
    api_key = os.getenv("PINECONE_API_KEY")

    if not api_key:
        raise ValueError("PINECONE_API_KEY is missing from .env")

    pc = Pinecone(api_key=api_key)

    index = pc.Index(INDEX_NAME)

    # Get index statistics
    stats = index.describe_index_stats()

    print(f"Index: {INDEX_NAME}")
    print(f"Total vectors: {stats.total_vector_count}")
    print(f"Namespaces: {stats.namespaces}")


if __name__ == "__main__":
    main()
