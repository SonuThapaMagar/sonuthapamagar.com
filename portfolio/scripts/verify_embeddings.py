
import json
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent

EMBEDDINGS_FILE = (
    PROJECT_ROOT / "knowledge_base" / "embeddings.json"
)

EXPECTED_COUNT = 23
EXPECTED_DIMENSION = 3072


def main():
    with open(EMBEDDINGS_FILE, "r", encoding="utf-8") as file:
        records = json.load(file)

    print(f"Total records: {len(records)}")

    if len(records) != EXPECTED_COUNT:
        raise ValueError("Unexpected number of records!")

    for record in records:
        embedding = record["embedding"]

        if len(embedding) != EXPECTED_DIMENSION:
            raise ValueError(
                f"Invalid dimensions: {record['id']}"
            )

        if not all(isinstance(value, (int, float)) for value in embedding):
            raise ValueError(
                f"Invalid embedding values: {record['id']}"
            )

    print("All embedding dimensions are valid!")
    print("All embedding values are numeric!")
    print("Verification completed successfully!")


if __name__ == "__main__":
    main()
